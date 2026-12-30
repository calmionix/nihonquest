"use client";

import React from "react";
import Link from "next/link";
import {
  Flame,
  CheckCircle2,
  Gift,
  BookOpen,
  Layers,
  PenTool,
  Trophy,
  Target,
  BookMarked,
} from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import {
  DAILY_QUEST_TEMPLATES,
  calculateLevelFromXp,
  getRankForLevel,
  BADGES,
} from "@/data/gamification";
import { ALL_LESSONS, CURRICULUM } from "@/data/curriculum";
import { FLASHCARDS } from "@/data/flashcards";
import { isCardDue } from "@/lib/srs";
import { getTodayDateString } from "@/lib/storage";

function getJapaneseGreeting(): { jp: string; romaji: string; id: string } {
  const hour = new Date().getHours();
  if (hour >= 4 && hour < 11) {
    return { jp: "おはようございます", romaji: "Ohayō gozaimasu", id: "Selamat pagi" };
  }
  if (hour >= 11 && hour < 18) {
    return { jp: "こんにちは", romaji: "Konnichiwa", id: "Selamat siang" };
  }
  return { jp: "こんばんは", romaji: "Konbanwa", id: "Selamat malam" };
}

function getLast7Days(): { dateStr: string; label: string }[] {
  const days = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
  const result: { dateStr: string; label: string }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    result.push({ dateStr: `${y}-${m}-${day}`, label: days[d.getDay()] });
  }
  return result;
}

function QuestIcon({ iconKey }: { iconKey: "xp" | "lesson" | "practice" }) {
  if (iconKey === "xp") return <Target className="w-4 h-4 text-[var(--status-amber)]" aria-hidden="true" />;
  if (iconKey === "lesson") return <BookMarked className="w-4 h-4 text-[var(--brand-shu)]" aria-hidden="true" />;
  return <PenTool className="w-4 h-4 text-[var(--status-matcha)]" aria-hidden="true" />;
}

export default function DashboardPage() {
  const { state, claimDailyQuest } = useProgress();
  const levelInfo = calculateLevelFromXp(state.xp);
  const rank = getRankForLevel(levelInfo.level);
  const greeting = getJapaneseGreeting();
  const last7 = getLast7Days();
  const today = getTodayDateString();

  const completedCount = ALL_LESSONS.filter((l) => state.lessons[l.id]?.completed).length;
  const nextLesson =
    ALL_LESSONS.find((l) => !state.lessons[l.id]?.completed) ?? ALL_LESSONS[0];
  const nextUnit = CURRICULUM.find((u) => u.id === nextLesson.unitId);

  const dueFlashcardsCount = FLASHCARDS.filter((c) =>
    isCardDue(state.srsCards[c.id])
  ).length;
  const dailyXpPercent = Math.min(
    100,
    Math.round((state.dailyXpToday / state.dailyXpGoal) * 100)
  );
  const unlockedBadgesCount = Object.keys(state.badges).length;

  return (
    <div className="space-y-10">
      {/* Editorial Greeting Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border-hairline)]">
        <div>
          <p className="font-jp text-sm font-medium text-[var(--ink-muted)]">
            {greeting.jp} ({greeting.romaji})
          </p>
          <h1 className="font-serif-jp text-3xl sm:text-4xl font-bold tracking-tight mt-1">
            {greeting.id}, {state.displayName}
          </h1>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <div className="text-right">
            <div className="font-bold tabular-nums">
              Level {levelInfo.level} · {rank.name}
            </div>
            <div className="text-xs text-[var(--ink-muted)] tabular-nums">
              {levelInfo.currentLevelXp}/{levelInfo.nextLevelXp} XP ke level berikutnya
            </div>
          </div>
          <span
            aria-hidden="true"
            className="w-11 h-11 rounded-md hanko-seal flex items-center justify-center font-serif-jp text-lg font-extrabold shrink-0"
          >
            {rank.kanji.charAt(0)}
          </span>
        </div>
      </header>

      {/* Primary Focal Point: Next Lesson Strip */}
      <section
        aria-labelledby="next-lesson-heading"
        className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2.5 text-xs font-bold text-[var(--brand-shu)]">
            <span>{nextUnit?.title}</span>
            <span aria-hidden="true">·</span>
            <span className="font-jp">{nextLesson.japaneseTitle}</span>
          </div>
          <h2 id="next-lesson-heading" className="font-serif-jp text-2xl font-bold">
            {nextLesson.title}
          </h2>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            {nextLesson.description} Tanpa batas nyawa, kamu bisa mengulang soal yang salah hingga benar-benar paham.
          </p>
          <div className="pt-1 text-xs font-semibold text-[var(--ink-muted)] tabular-nums">
            Hadiah +{nextLesson.xpReward} XP · Estimasi {nextLesson.estimatedMinutes} menit · {nextLesson.questions.length} soal
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Link
            href={`/learn/${nextLesson.id}`}
            className="min-h-[48px] px-6 rounded-lg bg-[var(--brand-shu)] hover:bg-[var(--brand-shu-hover)] text-white font-bold text-sm inline-flex items-center justify-center transition-colors"
          >
            Mulai Pelajaran Ini
          </Link>
          <Link
            href="/learn"
            className="min-h-[48px] px-5 rounded-lg bg-[var(--surface-subtle)] hover:bg-[var(--border-hairline)] text-[var(--ink-primary)] border border-[var(--border-hairline)] font-semibold text-sm inline-flex items-center justify-center transition-colors"
          >
            Lihat Semua Unit
          </Link>
        </div>
      </section>

      {/* Asymmetric Split: Ruled Daily Quests (Left 7 cols) + Streak & Study Tools (Right 5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Daily Quests Ledger */}
        <section
          aria-labelledby="quests-heading"
          className="lg:col-span-7 space-y-4"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="quests-heading" className="font-serif-jp text-xl font-bold">
              Pencapaian Harian
            </h2>
            <span className="text-xs font-semibold text-[var(--ink-muted)] tabular-nums">
              Target hari ini: {state.dailyXpToday}/{state.dailyXpGoal} XP ({dailyXpPercent}%)
            </span>
          </div>

          <div className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
            {DAILY_QUEST_TEMPLATES.map((tpl) => {
              const q = state.dailyQuests[tpl.key] ?? {
                questKey: tpl.key,
                progress: 0,
                target: tpl.target,
                claimed: false,
              };
              const pct = Math.min(100, Math.round((q.progress / q.target) * 100));
              const canClaim = q.progress >= q.target && !q.claimed;

              return (
                <div key={tpl.key} className="p-4 sm:p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center shrink-0 mt-0.5">
                        <QuestIcon iconKey={tpl.iconKey} />
                      </div>
                      <div>
                        <div className="font-bold text-sm">{tpl.title}</div>
                        <div className="text-xs text-[var(--ink-muted)] mt-0.5">
                          {tpl.description}
                        </div>
                      </div>
                    </div>

                    {q.claimed ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#ebf4ef] dark:bg-[#173026] text-[var(--status-matcha)] text-xs font-bold shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Diklaim
                      </span>
                    ) : canClaim ? (
                      <button
                        type="button"
                        onClick={() => claimDailyQuest(tpl.key)}
                        className="min-h-[36px] inline-flex items-center gap-1.5 px-3 rounded-lg bg-[var(--brand-shu)] hover:bg-[var(--brand-shu-hover)] text-white text-xs font-bold transition-colors shrink-0"
                      >
                        <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                        Klaim +{tpl.rewardXp} XP
                      </button>
                    ) : (
                      <span className="text-xs font-bold text-[var(--status-amber)] shrink-0 tabular-nums">
                        +{tpl.rewardXp} XP
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <div
                      className="flex-1 h-1.5 rounded-full bg-[var(--surface-subtle)] overflow-hidden"
                      role="progressbar"
                      aria-valuenow={q.progress}
                      aria-valuemin={0}
                      aria-valuemax={q.target}
                      aria-label={`Progres ${tpl.title}`}
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          q.progress >= q.target
                            ? "bg-[var(--status-matcha)]"
                            : "bg-[var(--brand-shu)]"
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-[var(--ink-muted)] tabular-nums">
                      {q.progress}/{q.target}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right Column: Streak Calendar + Practice Tools */}
        <aside className="lg:col-span-5 space-y-6">
          {/* Streak 7-day Calendar */}
          <div className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif-jp text-lg font-bold">Catatan Streak</h2>
                <p className="text-xs text-[var(--ink-muted)]">
                  {state.streakCount === 0
                    ? "Selesaikan 1 aktivitas hari ini untuk menyalakan streak."
                    : `${state.streakCount} hari belajar berturut-turut.`}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#fef5e7] dark:bg-[#332412] text-[var(--status-amber)] font-extrabold text-sm tabular-nums">
                <Flame className="w-4 h-4" aria-hidden="true" />
                <span>{state.streakCount}</span>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1.5 pt-1">
              {last7.map((d) => {
                const active = state.activeDates.includes(d.dateStr);
                const isToday = d.dateStr === today;
                return (
                  <div key={d.dateStr} className="flex flex-col items-center gap-1.5">
                    <div
                      aria-label={`${d.label}: ${active ? "Aktif" : "Belum aktif"}`}
                      className={`w-8 h-8 rounded-md flex items-center justify-center text-xs font-bold transition-colors ${
                        active
                          ? "bg-[var(--status-amber)] text-white"
                          : isToday
                            ? "border-2 border-dashed border-[var(--status-amber)] text-[var(--status-amber)]"
                            : "bg-[var(--surface-subtle)] text-[var(--ink-muted)]"
                      }`}
                    >
                      {active ? "✓" : ""}
                    </div>
                    <span className="text-[11px] text-[var(--ink-muted)] font-medium">
                      {d.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Structured Practice Index */}
          <div className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
            <Link
              href="/flashcards"
              className="flex items-center justify-between gap-3 p-4 hover:bg-[var(--surface-subtle)] transition-colors"
            >
              <div className="flex items-center gap-3">
                <Layers className="w-4 h-4 text-[var(--brand-shu)] shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-bold">Review Flashcard SRS</div>
                  <div className="text-xs text-[var(--ink-muted)]">
                    {dueFlashcardsCount} kartu menunggu jadwal ulang
                  </div>
                </div>
              </div>
              <span className="text-xs font-bold text-[var(--brand-shu)]">Buka</span>
            </Link>

            <Link
              href="/kana"
              className="flex items-center justify-between gap-3 p-4 hover:bg-[var(--surface-subtle)] transition-colors"
            >
              <div className="flex items-center gap-3">
                <BookOpen className="w-4 h-4 text-[var(--brand-shu)] shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-bold">Tabel Hiragana & Katakana</div>
                  <div className="text-xs text-[var(--ink-muted)]">
                    Referensi 46 huruf lengkap dengan audio
                  </div>
                </div>
              </div>
              <span className="text-xs font-bold text-[var(--brand-shu)]">Buka</span>
            </Link>

            <Link
              href="/practice/write"
              className="flex items-center justify-between gap-3 p-4 hover:bg-[var(--surface-subtle)] transition-colors"
            >
              <div className="flex items-center gap-3">
                <PenTool className="w-4 h-4 text-[var(--brand-shu)] shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-bold">Dojo Menulis</div>
                  <div className="text-xs text-[var(--ink-muted)]">
                    {state.writtenCharsCount} huruf sudah dilatih di kanvas
                  </div>
                </div>
              </div>
              <span className="text-xs font-bold text-[var(--brand-shu)]">Latih</span>
            </Link>

            <Link
              href="/achievements"
              className="flex items-center justify-between gap-3 p-4 hover:bg-[var(--surface-subtle)] transition-colors"
            >
              <div className="flex items-center gap-3">
                <Trophy className="w-4 h-4 text-[var(--status-amber)] shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-bold">Galeri Pencapaian</div>
                  <div className="text-xs text-[var(--ink-muted)]">
                    {completedCount}/{ALL_LESSONS.length} pelajaran · {unlockedBadgesCount}/{BADGES.length} badge
                  </div>
                </div>
              </div>
              <span className="text-xs font-bold text-[var(--brand-shu)]">Lihat</span>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
