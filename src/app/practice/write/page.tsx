"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HIRAGANA_BASIC, KATAKANA_BASIC } from "@/data/kana";
import { WRITING_KANJI_PRACTICE } from "@/data/flashcards";
import { DrawingCanvas } from "@/components/DrawingCanvas";
import { AudioButton } from "@/components/AudioButton";
import { useProgress } from "@/components/ProgressProvider";

type WriteTab = "hiragana" | "katakana" | "kanji";

function WritingDojoContent() {
  const searchParams = useSearchParams();
  const initialTabParam = searchParams.get("tab") as WriteTab | null;
  const initialCharParam = searchParams.get("char");

  const [tab, setTab] = useState<WriteTab>(
    initialTabParam && ["hiragana", "katakana", "kanji"].includes(initialTabParam)
      ? initialTabParam
      : "hiragana"
  );

  const items =
    tab === "hiragana"
      ? HIRAGANA_BASIC
      : tab === "katakana"
        ? KATAKANA_BASIC
        : WRITING_KANJI_PRACTICE;

  const initialIdx = initialCharParam
    ? Math.max(
        0,
        items.findIndex((i) => i.char === initialCharParam)
      )
    : 0;

  const [index, setIndex] = useState(initialIdx);
  const { state, recordWrittenChar } = useProgress();

  const safeIndex = index % items.length;
  const current = items[safeIndex];

  const handleSwitchTab = (nextTab: WriteTab) => {
    setTab(nextTab);
    setIndex(0);
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border-hairline)]">
        <div>
          <p className="font-jp text-sm font-medium text-[var(--brand-shu)]">
            書道道場 (Shodō Dōjō)
          </p>
          <h1 className="font-serif-jp text-3xl font-bold tracking-tight mt-1">
            Dojo Menulis Kana & Kanji
          </h1>
          <p className="text-sm text-[var(--ink-muted)] mt-1">
            Ikuti bayangan huruf di atas kertas latihan, lalu matikan bayangan untuk menguji ingatan. Total ditulis:{" "}
            <strong className="text-[var(--ink-primary)] tabular-nums">
              {state.writtenCharsCount}
            </strong>
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Pilih jenis huruf untuk ditulis"
          className="inline-flex p-1 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] self-start"
        >
          {(
            [
              { key: "hiragana", label: "Hiragana" },
              { key: "katakana", label: "Katakana" },
              { key: "kanji", label: "Kanji N5" },
            ] as { key: WriteTab; label: string }[]
          ).map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              onClick={() => handleSwitchTab(t.key)}
              className={`min-h-[40px] px-3.5 rounded-md text-xs sm:text-sm font-bold transition-colors ${
                tab === t.key
                  ? "bg-[var(--surface-card)] text-[var(--brand-shu)]"
                  : "text-[var(--ink-muted)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        <section className="lg:col-span-3 rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-6 flex flex-col items-center gap-5">
          <div className="w-full flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
              className="min-h-[44px] inline-flex items-center gap-1 px-3.5 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] hover:bg-[var(--border-hairline)] text-xs font-bold transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            <div className="text-center">
              <div className="text-xs font-bold text-[var(--ink-muted)] tabular-nums">
                {safeIndex + 1} / {items.length}
              </div>
              <div className="font-bold text-base">{current.romaji}</div>
            </div>

            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % items.length)}
              className="min-h-[44px] inline-flex items-center gap-1 px-3.5 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] hover:bg-[var(--border-hairline)] text-xs font-bold transition-colors"
            >
              <span>Berikutnya</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <DrawingCanvas
            character={current.char}
            onCompleteStrokePractice={() => recordWrittenChar(current.char)}
          />
        </section>

        <aside className="lg:col-span-2 space-y-5">
          <div className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-[var(--ink-muted)]">Karakter Aktif</div>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="font-serif-jp text-4xl font-bold text-[var(--brand-shu)]">
                    {current.char}
                  </span>
                  <span className="text-lg font-extrabold">{current.romaji}</span>
                </div>
              </div>
              <AudioButton text={current.char} showSlow />
            </div>

            <div className="p-3.5 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-sm">
              <div className="text-xs font-bold text-[var(--ink-muted)] mb-0.5">
                Catatan & Tips
              </div>
              <p>{current.hint}</p>
            </div>

            <div className="text-xs text-[var(--ink-muted)]">
              Contoh:{" "}
              <strong className="font-jp text-sm text-[var(--ink-primary)]">
                {current.exampleWord}
              </strong>{" "}
              ({current.exampleMeaning})
            </div>
          </div>

          <div className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-5">
            <div className="text-xs font-bold text-[var(--ink-muted)] mb-3">
              Pilih Cepat
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-6 gap-1.5 max-h-64 overflow-y-auto pr-1">
              {items.map((item, idx) => (
                <button
                  key={`${item.char}-${idx}`}
                  type="button"
                  aria-pressed={idx === safeIndex}
                  onClick={() => setIndex(idx)}
                  className={`min-h-[44px] rounded-lg font-serif-jp font-bold text-lg border-2 transition-colors ${
                    idx === safeIndex
                      ? "border-[var(--brand-shu)] bg-[#fceaea] dark:bg-[#381a1d] text-[var(--brand-shu)]"
                      : "border-[var(--border-hairline)] bg-[var(--surface-subtle)]/60 hover:border-[var(--brand-shu)]"
                  }`}
                >
                  {item.char}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function WritingDojoPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-sm text-[var(--ink-muted)]">
          Memuat Dojo Menulis...
        </div>
      }
    >
      <WritingDojoContent />
    </Suspense>
  );
}
