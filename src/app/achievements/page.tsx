"use client";

import React from "react";
import { Lock, CheckCircle2 } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { BADGES, RANKS, calculateLevelFromXp, getRankForLevel } from "@/data/gamification";
import { ALL_LESSONS } from "@/data/curriculum";

export default function AchievementsPage() {
  const { state } = useProgress();
  const levelInfo = calculateLevelFromXp(state.xp);
  const currentRank = getRankForLevel(levelInfo.level);
  const completedLessons = ALL_LESSONS.filter((l) => state.lessons[l.id]?.completed).length;

  return (
    <div className="space-y-10">
      <header className="pb-6 border-b border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-jp text-sm font-medium text-[var(--brand-shu)]">
            実績と段位 (Jisseki to Dan-i)
          </p>
          <h1 className="font-serif-jp text-3xl font-bold tracking-tight mt-1">
            Pencapaian & Jenjang Rank
          </h1>
          <p className="text-sm text-[var(--ink-muted)] mt-1">
            Kumpulkan stempel lencana dari setiap tonggak belajar dan naikkan gelarmu dari Minarai hingga Shogun.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm shrink-0">
          <div>
            <div className="text-xs text-[var(--ink-muted)]">Total XP</div>
            <div className="font-extrabold text-xl tabular-nums">{state.xp}</div>
          </div>
          <div className="w-px h-8 bg-[var(--border-hairline)]" aria-hidden="true" />
          <div>
            <div className="text-xs text-[var(--ink-muted)]">Streak</div>
            <div className="font-extrabold text-xl tabular-nums text-[var(--status-amber)]">
              {state.streakCount} hari
            </div>
          </div>
          <div className="w-px h-8 bg-[var(--border-hairline)]" aria-hidden="true" />
          <div>
            <div className="text-xs text-[var(--ink-muted)]">Pelajaran</div>
            <div className="font-extrabold text-xl tabular-nums">
              {completedLessons}/{ALL_LESSONS.length}
            </div>
          </div>
        </div>
      </header>

      {/* Badges Hanko Collection */}
      <section aria-labelledby="badges-heading" className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 id="badges-heading" className="font-serif-jp text-xl font-bold">
            Koleksi Stempel Lencana
          </h2>
          <span className="text-xs font-bold text-[var(--ink-muted)] tabular-nums">
            {Object.keys(state.badges).length} dari {BADGES.length} terbuka
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BADGES.map((badge) => {
            const unlockedAt = state.badges[badge.id];
            const isUnlocked = Boolean(unlockedAt);

            return (
              <div
                key={badge.id}
                className={`rounded-xl p-5 border flex flex-col justify-between gap-4 transition-colors ${
                  isUnlocked
                    ? "bg-[var(--surface-card)] border-[var(--brand-shu)]/40"
                    : "bg-[var(--surface-subtle)]/70 border-[var(--border-hairline)] opacity-75"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      aria-hidden="true"
                      className={`w-11 h-11 rounded-md flex items-center justify-center font-serif-jp text-xl font-extrabold ${
                        isUnlocked
                          ? "hanko-seal bg-[#fdf7f7] dark:bg-[#2a181a]"
                          : "border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-muted)]"
                      }`}
                    >
                      {badge.sealChar}
                    </span>
                    {isUnlocked ? (
                      <CheckCircle2 className="w-5 h-5 text-[var(--status-matcha)]" aria-label="Terbuka" />
                    ) : (
                      <Lock className="w-4 h-4 text-[var(--ink-muted)]" aria-label="Terkunci" />
                    )}
                  </div>

                  <div className="font-bold text-sm">{badge.title}</div>
                  <div className="font-jp text-xs text-[var(--brand-shu)] font-semibold">
                    {badge.japaneseTitle}
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] mt-1.5 leading-relaxed">
                    {badge.description}
                  </p>
                </div>

                <div className="text-[11px] font-semibold text-[var(--ink-muted)] pt-2 border-t border-[var(--border-hairline)]">
                  {isUnlocked
                    ? `Terbuka ${new Date(unlockedAt).toLocaleDateString("id-ID")}`
                    : "Belum terbuka"}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Rank Ladder as Structured Editorial Table/Rows */}
      <section aria-labelledby="ranks-heading" className="space-y-4">
        <h2 id="ranks-heading" className="font-serif-jp text-xl font-bold">
          Jenjang Rank Jepang
        </h2>
        <div className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
          {RANKS.map((r) => {
            const reached = levelInfo.level >= r.minLevel;
            const isCurrent = currentRank.name === r.name;

            return (
              <div
                key={r.name}
                className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isCurrent ? "bg-[#fceaea]/50 dark:bg-[#331a1d]/40" : ""
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-md border shrink-0 ${r.badgeStyle}`}
                  >
                    {r.name} ({r.kanji})
                  </span>
                  <div>
                    <div className="font-bold text-sm">
                      {r.titleId}
                      {isCurrent && (
                        <span className="ml-2 text-xs font-bold text-[var(--brand-shu)]">
                          (Rank kamu saat ini)
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                      {r.description}
                    </p>
                  </div>
                </div>

                <div className="text-xs font-bold tabular-nums shrink-0 pl-1 sm:pl-0">
                  {reached ? (
                    <span className="text-[var(--status-matcha)]">Tercapai (Min Lv.{r.minLevel})</span>
                  ) : (
                    <span className="text-[var(--ink-muted)]">Mulai Lv.{r.minLevel}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
