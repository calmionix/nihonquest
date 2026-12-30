"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { User } from "@supabase/supabase-js";
import {
  UserProgressState,
  createDefaultState,
  evaluateNewBadges,
  fetchSupabaseState,
  getTodayDateString,
  getYesterdayDateString,
  loadLocalState,
  saveLocalState,
  syncStateToSupabase,
} from "@/lib/storage";
import { BADGES, DAILY_QUEST_TEMPLATES, calculateLevelFromXp } from "@/data/gamification";
import { SrsRating, calculateNextSrsState, createInitialSrsState } from "@/lib/srs";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";

export interface ToastNotice {
  id: string;
  title: string;
  subtitle?: string;
  seal?: string;
}

interface ProgressContextValue {
  state: UserProgressState;
  hydrated: boolean;
  user: User | null;
  supabaseReady: boolean;
  syncStatus: "guest" | "synced" | "syncing" | "error";
  syncError: string | null;
  toasts: ToastNotice[];
  dismissToast: (id: string) => void;
  toggleTheme: () => void;
  updateProfileSettings: (displayName: string, dailyXpGoal: number) => void;
  completeLesson: (lessonId: string, scorePercent: number, xpEarned: number) => {
    newlyUnlockedBadges: string[];
    leveledUp: boolean;
    newLevel: number;
  };
  recordSrsReview: (cardId: string, rating: SrsRating) => void;
  recordWrittenChar: (char: string) => void;
  claimDailyQuest: (questKey: "earn_xp" | "complete_lesson" | "practice_review") => void;
  resetLocalProgress: () => void;
  refreshAuth: () => Promise<void>;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<UserProgressState>(createDefaultState);
  const [hydrated, setHydrated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [syncStatus, setSyncStatus] = useState<"guest" | "synced" | "syncing" | "error">("guest");
  const [syncError, setSyncError] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastNotice[]>([]);

  const supabaseReady = isSupabaseConfigured();

  const pushToast = useCallback((notice: Omit<ToastNotice, "id">) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { ...notice, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const applyThemeClass = useCallback((theme: "light" | "dark") => {
    if (typeof document === "undefined") return;
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const persistState = useCallback(
    (next: UserProgressState, activeUser: User | null) => {
      saveLocalState(next);
      if (activeUser && supabaseReady) {
        setSyncStatus("syncing");
        setSyncError(null);
        syncStateToSupabase(activeUser.id, next).then((ok) => {
          if (ok) {
            setSyncStatus("synced");
          } else {
            setSyncStatus("error");
            setSyncError("Gagal menyinkronkan ke Supabase. Progres tetap aman tersimpan di browser.");
          }
        });
      }
    },
    [supabaseReady]
  );

  const refreshAuth = useCallback(async () => {
    const local = loadLocalState();
    setState(local);
    applyThemeClass(local.theme);

    const supabase = getSupabaseClient();
    if (!supabase) {
      setUser(null);
      setSyncStatus("guest");
      setHydrated(true);
      return;
    }

    try {
      const { data, error } = await supabase.auth.getUser();
      if (error) {
        setUser(null);
        setSyncStatus("guest");
        setHydrated(true);
        return;
      }

      const currentUser = data.user ?? null;
      setUser(currentUser);

      if (currentUser) {
        setSyncStatus("syncing");
        const remote = await fetchSupabaseState(currentUser.id);
        if (remote) {
          const chosen =
            remote.xp >= local.xp
              ? remote
              : { ...local, displayName: remote.displayName || local.displayName };
          setState(chosen);
          saveLocalState(chosen);
          applyThemeClass(chosen.theme);
          if (chosen === local && local.xp > remote.xp) {
            await syncStateToSupabase(currentUser.id, chosen);
          }
          setSyncStatus("synced");
        } else {
          const ok = await syncStateToSupabase(currentUser.id, local);
          setSyncStatus(ok ? "synced" : "error");
        }
      } else {
        setSyncStatus("guest");
      }
    } catch {
      setSyncStatus("error");
      setSyncError("Tidak dapat terhubung ke server Supabase. Menggunakan data lokal.");
    }

    setHydrated(true);
  }, [applyThemeClass]);

  useEffect(() => {
    refreshAuth();
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { data: sub } = supabase.auth.onAuthStateChange(() => {
      refreshAuth();
    });
    return () => {
      sub.subscription.unsubscribe();
    };
  }, [refreshAuth]);

  const mutateState = useCallback(
    (updater: (prev: UserProgressState) => UserProgressState) => {
      setState((prev) => {
        const updated = updater(prev);
        const { nextBadges, newlyUnlocked } = evaluateNewBadges(updated);
        const finalState: UserProgressState = {
          ...updated,
          level: calculateLevelFromXp(updated.xp).level,
          badges: nextBadges,
        };

        for (const badgeId of newlyUnlocked) {
          const def = BADGES.find((b) => b.id === badgeId);
          if (def) {
            pushToast({
              title: `Badge Terbuka: ${def.title}`,
              subtitle: def.description,
              seal: def.sealChar,
            });
          }
        }

        persistState(finalState, user);
        return finalState;
      });
    },
    [persistState, pushToast, user]
  );

  const applyActivityAndXp = (
    prev: UserProgressState,
    xpDelta: number
  ): UserProgressState => {
    const today = getTodayDateString();
    const yesterday = getYesterdayDateString();
    const alreadyActiveToday = prev.lastActiveDate === today;
    const nextStreak = alreadyActiveToday
      ? prev.streakCount
      : prev.lastActiveDate === yesterday
        ? prev.streakCount + 1
        : 1;

    const nextActiveDates = prev.activeDates.includes(today)
      ? prev.activeDates
      : [...prev.activeDates.slice(-29), today];

    const nextDailyXp = (prev.dailyXpDate === today ? prev.dailyXpToday : 0) + xpDelta;
    const nextQuests = { ...prev.dailyQuests };
    if (nextQuests.earn_xp) {
      nextQuests.earn_xp = {
        ...nextQuests.earn_xp,
        progress: Math.min(nextQuests.earn_xp.target, nextDailyXp),
      };
    }

    return {
      ...prev,
      xp: prev.xp + xpDelta,
      level: calculateLevelFromXp(prev.xp + xpDelta).level,
      streakCount: nextStreak,
      lastActiveDate: today,
      activeDates: nextActiveDates,
      dailyXpDate: today,
      dailyXpToday: nextDailyXp,
      dailyQuests: nextQuests,
    };
  };

  const toggleTheme = useCallback(() => {
    mutateState((prev) => {
      const nextTheme = prev.theme === "dark" ? "light" : "dark";
      applyThemeClass(nextTheme);
      return { ...prev, theme: nextTheme };
    });
  }, [applyThemeClass, mutateState]);

  const updateProfileSettings = useCallback(
    (displayName: string, dailyXpGoal: number) => {
      mutateState((prev) => ({
        ...prev,
        displayName: displayName.trim() || "Pelajar NihonQuest",
        dailyXpGoal: Math.max(20, Math.min(300, dailyXpGoal)),
      }));
      pushToast({ title: "Profil disimpan.", seal: "完" });
    },
    [mutateState, pushToast]
  );

  const completeLesson = useCallback(
    (lessonId: string, scorePercent: number, xpEarned: number) => {
      const prevLevel = calculateLevelFromXp(state.xp).level;
      let newlyUnlockedBadges: string[] = [];
      const newLevel = calculateLevelFromXp(state.xp + xpEarned).level;

      setState((prev) => {
        const withXp = applyActivityAndXp(prev, xpEarned);
        const existing = withXp.lessons[lessonId];
        const nextLessons = {
          ...withXp.lessons,
          [lessonId]: {
            lessonId,
            completed: true,
            bestScore: Math.max(existing?.bestScore ?? 0, scorePercent),
            attempts: (existing?.attempts ?? 0) + 1,
            completedAt: new Date().toISOString(),
          },
        };

        const nextQuests = { ...withXp.dailyQuests };
        if (nextQuests.complete_lesson) {
          nextQuests.complete_lesson = {
            ...nextQuests.complete_lesson,
            progress: Math.min(
              nextQuests.complete_lesson.target,
              nextQuests.complete_lesson.progress + 1
            ),
          };
        }

        const candidate: UserProgressState = {
          ...withXp,
          lessons: nextLessons,
          dailyQuests: nextQuests,
        };
        const { nextBadges, newlyUnlocked } = evaluateNewBadges(candidate);
        newlyUnlockedBadges = newlyUnlocked;

        const finalState: UserProgressState = {
          ...candidate,
          badges: nextBadges,
        };
        persistState(finalState, user);
        return finalState;
      });

      if (newLevel > prevLevel) {
        pushToast({
          title: `Naik ke Level ${newLevel}`,
          subtitle: "Konsistensimu membuahkan hasil.",
          seal: "昇",
        });
      }

      return {
        newlyUnlockedBadges,
        leveledUp: newLevel > prevLevel,
        newLevel,
      };
    },
    [persistState, pushToast, state.xp, user]
  );

  const recordSrsReview = useCallback(
    (cardId: string, rating: SrsRating) => {
      mutateState((prev) => {
        const xpGain = rating === "again" ? 5 : 10;
        const withXp = applyActivityAndXp(prev, xpGain);
        const currentCard = withXp.srsCards[cardId] ?? createInitialSrsState(cardId);
        const nextCard = calculateNextSrsState(currentCard, rating);

        const nextQuests = { ...withXp.dailyQuests };
        if (nextQuests.practice_review) {
          nextQuests.practice_review = {
            ...nextQuests.practice_review,
            progress: Math.min(
              nextQuests.practice_review.target,
              nextQuests.practice_review.progress + 1
            ),
          };
        }

        return {
          ...withXp,
          srsReviewsCount: withXp.srsReviewsCount + 1,
          srsCards: {
            ...withXp.srsCards,
            [cardId]: nextCard,
          },
          dailyQuests: nextQuests,
        };
      });
    },
    [mutateState]
  );

  const recordWrittenChar = useCallback(
    (char: string) => {
      mutateState((prev) => {
        const withXp = applyActivityAndXp(prev, 10);
        const nextQuests = { ...withXp.dailyQuests };
        if (nextQuests.practice_review) {
          nextQuests.practice_review = {
            ...nextQuests.practice_review,
            progress: Math.min(
              nextQuests.practice_review.target,
              nextQuests.practice_review.progress + 1
            ),
          };
        }

        return {
          ...withXp,
          writtenCharsCount: withXp.writtenCharsCount + 1,
          dailyQuests: nextQuests,
        };
      });
      pushToast({
        title: `+10 XP: Latihan Tulis "${char}"`,
        subtitle: "Goresanmu tercatat di Dojo Menulis.",
        seal: char,
      });
    },
    [mutateState, pushToast]
  );

  const claimDailyQuest = useCallback(
    (questKey: "earn_xp" | "complete_lesson" | "practice_review") => {
      const tpl = DAILY_QUEST_TEMPLATES.find((q) => q.key === questKey);
      if (!tpl) return;

      mutateState((prev) => {
        const q = prev.dailyQuests[questKey];
        if (!q || q.claimed || q.progress < q.target) return prev;
        const withBonus = applyActivityAndXp(prev, tpl.rewardXp);
        return {
          ...withBonus,
          dailyQuests: {
            ...withBonus.dailyQuests,
            [questKey]: {
              ...q,
              claimed: true,
            },
          },
        };
      });

      pushToast({
        title: `Quest Diklaim (+${tpl.rewardXp} XP)`,
        subtitle: tpl.title,
        seal: "賞",
      });
    },
    [mutateState, pushToast]
  );

  const resetLocalProgress = useCallback(() => {
    const fresh = createDefaultState();
    setState(fresh);
    saveLocalState(fresh);
    applyThemeClass(fresh.theme);
    pushToast({ title: "Progres lokal direset ke Level 1.", seal: "初" });
  }, [applyThemeClass, pushToast]);

  return (
    <ProgressContext.Provider
      value={{
        state,
        hydrated,
        user,
        supabaseReady,
        syncStatus,
        syncError,
        toasts,
        dismissToast,
        toggleTheme,
        updateProfileSettings,
        completeLesson,
        recordSrsReview,
        recordWrittenChar,
        claimDailyQuest,
        resetLocalProgress,
        refreshAuth,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used inside ProgressProvider");
  }
  return ctx;
}
