export type SrsRating = "again" | "hard" | "good" | "easy";

export interface SrsCardState {
  cardId: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReviewAt: string; // ISO string
}

export function createInitialSrsState(cardId: string): SrsCardState {
  return {
    cardId,
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    nextReviewAt: new Date().toISOString(),
  };
}

/**
 * Algoritma SM-2 ringan untuk jadwal review Flashcard SRS.
 */
export function calculateNextSrsState(
  current: SrsCardState,
  rating: SrsRating
): SrsCardState {
  const qualityMap: Record<SrsRating, number> = {
    again: 1,
    hard: 3,
    good: 4,
    easy: 5,
  };

  const q = qualityMap[rating];
  let { easeFactor, intervalDays, repetitions } = current;

  if (q < 3) {
    repetitions = 0;
    intervalDays = 0;
  } else {
    if (repetitions === 0) {
      intervalDays = rating === "easy" ? 3 : 1;
    } else if (repetitions === 1) {
      intervalDays = rating === "hard" ? 3 : rating === "easy" ? 7 : 5;
    } else {
      const multiplier = rating === "hard" ? 1.2 : rating === "easy" ? easeFactor * 1.3 : easeFactor;
      intervalDays = Math.max(1, Math.round(intervalDays * multiplier));
    }
    repetitions += 1;
  }

  easeFactor = Math.max(
    1.3,
    Number((easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))).toFixed(2))
  );

  const nextDate = new Date();
  if (intervalDays === 0) {
    // Jika lupa, muncul lagi dalam 10 menit
    nextDate.setMinutes(nextDate.getMinutes() + 10);
  } else {
    nextDate.setDate(nextDate.getDate() + intervalDays);
  }

  return {
    cardId: current.cardId,
    easeFactor,
    intervalDays,
    repetitions,
    nextReviewAt: nextDate.toISOString(),
  };
}

export function isCardDue(state?: SrsCardState): boolean {
  if (!state) return true;
  return new Date(state.nextReviewAt).getTime() <= Date.now();
}

export function formatNextIntervalLabel(rating: SrsRating, current?: SrsCardState): string {
  const base = current ?? createInitialSrsState("preview");
  const next = calculateNextSrsState(base, rating);
  if (next.intervalDays === 0) return "10 mnt";
  if (next.intervalDays === 1) return "1 hari";
  return `${next.intervalDays} hari`;
}
