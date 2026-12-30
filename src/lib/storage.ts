import { DAILY_QUEST_TEMPLATES, calculateLevelFromXp } from "@/data/gamification";
import { CURRICULUM } from "@/data/curriculum";
import { SrsCardState } from "@/lib/srs";
import { getSupabaseClient } from "@/lib/supabase/client";

export interface LessonProgressRecord {
  lessonId: string;
  completed: boolean;
  bestScore: number;
  attempts: number;
  completedAt?: string;
}

export interface DailyQuestState {
  questKey: "earn_xp" | "complete_lesson" | "practice_review";
  progress: number;
  target: number;
  claimed: boolean;
}

export interface UserProgressState {
  displayName: string;
  xp: number;
  level: number;
  streakCount: number;
  lastActiveDate: string | null; // YYYY-MM-DD
  activeDates: string[]; // YYYY-MM-DD[]
  dailyXpGoal: number;
  dailyXpToday: number;
  dailyXpDate: string; // YYYY-MM-DD
  writtenCharsCount: number;
  srsReviewsCount: number;
  theme: "light" | "dark";
  lessons: Record<string, LessonProgressRecord>;
  srsCards: Record<string, SrsCardState>;
  dailyQuestsDate: string;
  dailyQuests: Record<string, DailyQuestState>;
  badges: Record<string, string>; // badgeId -> unlockedAt ISO
}

const LOCAL_STORAGE_KEY = "nihonquest_state_v1";

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getYesterdayDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function createFreshDailyQuests(): Record<string, DailyQuestState> {
  const quests: Record<string, DailyQuestState> = {};
  for (const tpl of DAILY_QUEST_TEMPLATES) {
    quests[tpl.key] = {
      questKey: tpl.key,
      progress: 0,
      target: tpl.target,
      claimed: false,
    };
  }
  return quests;
}

export function createDefaultState(): UserProgressState {
  const today = getTodayDateString();
  return {
    displayName: "Pelajar NihonQuest",
    xp: 0,
    level: 1,
    streakCount: 0,
    lastActiveDate: null,
    activeDates: [],
    dailyXpGoal: 50,
    dailyXpToday: 0,
    dailyXpDate: today,
    writtenCharsCount: 0,
    srsReviewsCount: 0,
    theme: "light",
    lessons: {},
    srsCards: {},
    dailyQuestsDate: today,
    dailyQuests: createFreshDailyQuests(),
    badges: {},
  };
}

export function normalizeStateForToday(state: UserProgressState): UserProgressState {
  const today = getTodayDateString();
  const yesterday = getYesterdayDateString();
  const next = { ...state };

  if (next.dailyXpDate !== today) {
    next.dailyXpDate = today;
    next.dailyXpToday = 0;
  }

  if (next.dailyQuestsDate !== today) {
    next.dailyQuestsDate = today;
    next.dailyQuests = createFreshDailyQuests();
  }

  // Cek apakah streak masih aktif (hari ini atau kemarin)
  if (next.lastActiveDate && next.lastActiveDate !== today && next.lastActiveDate !== yesterday) {
    next.streakCount = 0;
  }

  next.level = calculateLevelFromXp(next.xp).level;
  return next;
}

export function loadLocalState(): UserProgressState {
  if (typeof window === "undefined") return createDefaultState();
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    return normalizeStateForToday({
      ...createDefaultState(),
      ...parsed,
    });
  } catch {
    return createDefaultState();
  }
}

export function saveLocalState(state: UserProgressState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Abaikan quota error
  }
}

/**
 * Evaluasi badge baru yang otomatis terbuka berdasarkan progres saat ini.
 */
export function evaluateNewBadges(state: UserProgressState): {
  nextBadges: Record<string, string>;
  newlyUnlocked: string[];
} {
  const nextBadges = { ...state.badges };
  const newlyUnlocked: string[] = [];
  const now = new Date().toISOString();

  const unlock = (id: string) => {
    if (!nextBadges[id]) {
      nextBadges[id] = now;
      newlyUnlocked.push(id);
    }
  };

  const completedLessons = Object.values(state.lessons).filter((l) => l.completed);
  if (completedLessons.length >= 1) unlock("first_step");

  const unit1 = CURRICULUM.find((u) => u.id === "unit-1-hiragana");
  if (unit1 && unit1.lessons.every((l) => state.lessons[l.id]?.completed)) {
    unlock("hiragana_hero");
  }

  const unit2 = CURRICULUM.find((u) => u.id === "unit-2-katakana");
  if (unit2 && unit2.lessons.every((l) => state.lessons[l.id]?.completed)) {
    unlock("katakana_knight");
  }

  if (state.streakCount >= 3) unlock("streak_3");
  if (state.streakCount >= 7) unlock("streak_7");
  if (state.writtenCharsCount >= 5) unlock("calligrapher");
  if (state.srsReviewsCount >= 10) unlock("srs_master");
  if (state.level >= 5 || state.xp >= 700) unlock("n5_challenger");

  return { nextBadges, newlyUnlocked };
}

/**
 * Membaca state lengkap dari Supabase jika user sedang login.
 */
export async function fetchSupabaseState(userId: string): Promise<UserProgressState | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  try {
    const today = getTodayDateString();
    const [profileRes, lessonsRes, srsRes, questsRes, badgesRes] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
      supabase.from("lesson_progress").select("*").eq("user_id", userId),
      supabase.from("srs_cards").select("*").eq("user_id", userId),
      supabase.from("daily_quests").select("*").eq("user_id", userId).eq("quest_date", today),
      supabase.from("user_badges").select("*").eq("user_id", userId),
    ]);

    if (profileRes.error) return null;

    const base = createDefaultState();
    const p = profileRes.data;
    if (p) {
      base.displayName = p.display_name ?? base.displayName;
      base.xp = p.xp ?? 0;
      base.level = p.level ?? 1;
      base.streakCount = p.streak_count ?? 0;
      base.lastActiveDate = p.last_active_date ?? null;
      base.activeDates = Array.isArray(p.active_dates) ? p.active_dates : [];
      base.dailyXpGoal = p.daily_xp_goal ?? 50;
      base.dailyXpToday = p.daily_xp_date === today ? p.daily_xp_today ?? 0 : 0;
      base.dailyXpDate = today;
      base.writtenCharsCount = p.written_chars_count ?? 0;
      base.srsReviewsCount = p.srs_reviews_count ?? 0;
      base.theme = p.theme === "dark" ? "dark" : "light";
    }

    if (lessonsRes.data) {
      for (const row of lessonsRes.data) {
        base.lessons[row.lesson_id] = {
          lessonId: row.lesson_id,
          completed: Boolean(row.completed),
          bestScore: row.best_score ?? 0,
          attempts: row.attempts ?? 0,
          completedAt: row.completed_at ?? undefined,
        };
      }
    }

    if (srsRes.data) {
      for (const row of srsRes.data) {
        base.srsCards[row.card_id] = {
          cardId: row.card_id,
          easeFactor: row.ease_factor ?? 2.5,
          intervalDays: row.interval_days ?? 0,
          repetitions: row.repetitions ?? 0,
          nextReviewAt: row.next_review_at,
        };
      }
    }

    if (questsRes.data && questsRes.data.length > 0) {
      for (const row of questsRes.data) {
        const key = row.quest_key as DailyQuestState["questKey"];
        if (base.dailyQuests[key]) {
          base.dailyQuests[key] = {
            questKey: key,
            progress: row.progress ?? 0,
            target: row.target ?? base.dailyQuests[key].target,
            claimed: Boolean(row.claimed),
          };
        }
      }
    }

    if (badgesRes.data) {
      for (const row of badgesRes.data) {
        base.badges[row.badge_id] = row.unlocked_at;
      }
    }

    return normalizeStateForToday(base);
  } catch {
    return null;
  }
}

/**
 * Menyinkronkan state ke Supabase (upsert profil, lesson, srs, daily quests, badges).
 */
export async function syncStateToSupabase(
  userId: string,
  state: UserProgressState
): Promise<boolean> {
  const supabase = getSupabaseClient();
  if (!supabase) return false;

  try {
    const today = getTodayDateString();
    const { error: profileError } = await supabase.from("profiles").upsert({
      id: userId,
      display_name: state.displayName,
      xp: state.xp,
      level: state.level,
      streak_count: state.streakCount,
      last_active_date: state.lastActiveDate,
      active_dates: state.activeDates,
      daily_xp_goal: state.dailyXpGoal,
      daily_xp_today: state.dailyXpToday,
      daily_xp_date: state.dailyXpDate,
      written_chars_count: state.writtenCharsCount,
      srs_reviews_count: state.srsReviewsCount,
      theme: state.theme,
      updated_at: new Date().toISOString(),
    });

    if (profileError) return false;

    const lessonRows = Object.values(state.lessons).map((l) => ({
      user_id: userId,
      lesson_id: l.lessonId,
      completed: l.completed,
      best_score: l.bestScore,
      attempts: l.attempts,
      completed_at: l.completedAt ?? null,
    }));
    if (lessonRows.length > 0) {
      await supabase
        .from("lesson_progress")
        .upsert(lessonRows, { onConflict: "user_id,lesson_id" });
    }

    const srsRows = Object.values(state.srsCards).map((c) => ({
      user_id: userId,
      card_id: c.cardId,
      ease_factor: c.easeFactor,
      interval_days: c.intervalDays,
      repetitions: c.repetitions,
      next_review_at: c.nextReviewAt,
    }));
    if (srsRows.length > 0) {
      await supabase.from("srs_cards").upsert(srsRows, { onConflict: "user_id,card_id" });
    }

    const questRows = Object.values(state.dailyQuests).map((q) => ({
      user_id: userId,
      quest_date: today,
      quest_key: q.questKey,
      progress: q.progress,
      target: q.target,
      claimed: q.claimed,
    }));
    if (questRows.length > 0) {
      await supabase
        .from("daily_quests")
        .upsert(questRows, { onConflict: "user_id,quest_date,quest_key" });
    }

    const badgeRows = Object.entries(state.badges).map(([badgeId, unlockedAt]) => ({
      user_id: userId,
      badge_id: badgeId,
      unlocked_at: unlockedAt,
    }));
    if (badgeRows.length > 0) {
      await supabase
        .from("user_badges")
        .upsert(badgeRows, { onConflict: "user_id,badge_id" });
    }

    return true;
  } catch {
    return false;
  }
}
