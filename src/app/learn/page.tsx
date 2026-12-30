"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, Play, RotateCcw, Clock } from "lucide-react";
import { CURRICULUM } from "@/data/curriculum";
import { useProgress } from "@/components/ProgressProvider";

export default function LearnPathPage() {
  const { state } = useProgress();

  return (
    <div className="space-y-8">
      <header className="pb-6 border-b border-[var(--border-hairline)] space-y-1.5">
        <p className="font-jp text-sm font-medium text-[var(--brand-shu)]">
          N5 学習ロードマップ
        </p>
        <h1 className="font-serif-jp text-3xl font-bold tracking-tight">
          Peta Kurikulum dari Nol ke N5
        </h1>
        <p className="text-sm text-[var(--ink-muted)] max-w-2xl">
          Ikuti unit secara berurutan atau pilih topik yang ingin kamu perkuat. Semua pelajaran bebas sistem nyawa sehingga kamu bisa mengulang dengan tenang.
        </p>
      </header>

      <div className="space-y-8">
        {CURRICULUM.map((unit) => {
          const doneInUnit = unit.lessons.filter(
            (l) => state.lessons[l.id]?.completed
          ).length;
          const pct = Math.round((doneInUnit / unit.lessons.length) * 100);

          return (
            <section
              key={unit.id}
              aria-labelledby={`unit-${unit.id}`}
              className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] overflow-hidden"
            >
              {/* Unit Editorial Header */}
              <div className="p-5 sm:p-6 border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="w-12 h-12 rounded-md hanko-seal bg-[var(--surface-card)] flex items-center justify-center font-serif-jp text-2xl font-extrabold shrink-0"
                  >
                    {unit.badgeIcon}
                  </span>
                  <div>
                    <div className="font-jp text-xs font-bold text-[var(--brand-shu)]">
                      {unit.japaneseTitle}
                    </div>
                    <h2 id={`unit-${unit.id}`} className="font-serif-jp text-xl font-bold">
                      {unit.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-0.5">
                      {unit.subtitle}
                    </p>
                  </div>
                </div>

                <div className="sm:text-right shrink-0">
                  <div className="text-xs font-bold text-[var(--ink-muted)] tabular-nums">
                    {doneInUnit} dari {unit.lessons.length} selesai ({pct}%)
                  </div>
                  <div
                    className="w-40 h-1.5 rounded-full bg-[var(--border-hairline)] overflow-hidden mt-2"
                    role="progressbar"
                    aria-valuenow={pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`Progres ${unit.title}`}
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        pct === 100 ? "bg-[var(--status-matcha)]" : "bg-[var(--brand-shu)]"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Lessons List (clean ruled rows on mobile, structured grid on desktop) */}
              <div className="divide-y divide-[var(--border-hairline)]">
                {unit.lessons.map((lesson, idx) => {
                  const prog = state.lessons[lesson.id];
                  const isDone = Boolean(prog?.completed);

                  return (
                    <Link
                      key={lesson.id}
                      href={`/learn/${lesson.id}`}
                      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 hover:bg-[var(--surface-subtle)] transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <span className="w-8 h-8 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-xs font-bold text-[var(--ink-muted)] shrink-0 mt-0.5 tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-bold text-base group-hover:text-[var(--brand-shu)] transition-colors">
                              {lesson.title}
                            </h3>
                            <span className="font-jp text-xs font-semibold text-[var(--ink-muted)]">
                              {lesson.japaneseTitle}
                            </span>
                          </div>
                          <p className="text-xs text-[var(--ink-muted)] mt-1 leading-relaxed">
                            {lesson.description}
                          </p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-[var(--ink-muted)]">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                              {lesson.estimatedMinutes} mnt · {lesson.questions.length} soal
                            </span>
                            <span className="font-bold text-[var(--status-amber)] tabular-nums">
                              +{lesson.xpReward} XP
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 sm:shrink-0 pl-12 sm:pl-0">
                        {isDone ? (
                          <>
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--status-matcha)] bg-[#ebf4ef] dark:bg-[#173026] px-2.5 py-1 rounded-md tabular-nums">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              Skor {prog.bestScore}%
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-lg border border-[var(--border-hairline)] text-xs font-bold">
                              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                              Ulangi
                            </span>
                          </>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-lg bg-[var(--brand-shu)] text-white text-xs font-bold group-hover:bg-[var(--brand-shu-hover)] transition-colors">
                            <Play className="w-3.5 h-3.5" aria-hidden="true" />
                            Mulai
                          </span>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
