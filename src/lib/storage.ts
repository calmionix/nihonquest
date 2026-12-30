import { DAILY_QUEST_TEMPLATES, calculateLevelFromXp } from "@/data/gamification";
import { CURRICULUM } from "@/data/curriculum";
import { SrsCardState } from "@/lib/srs";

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
 * Mengambil progres user dari MongoDB Atlas lewat API route `/api/progress`.
 */
export async function fetchCloudState(): Promise<UserProgressState | null> {
  try {
    const res = await fetch("/api/progress", { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as { state?: Partial<UserProgressState> | null };
    if (!data.state) return null;
    return normalizeStateForToday({
      ...createDefaultState(),
      ...data.state,
    });
  } catch {
    return null;
  }
}

/**
 * Menyimpan progres user ke MongoDB Atlas lewat API route `/api/progress`.
 */
export async function syncStateToCloud(state: UserProgressState): Promise<boolean> {
  try {
    const res = await fetch("/api/progress", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ state }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
