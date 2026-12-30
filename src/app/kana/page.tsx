"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Volume2, PenTool } from "lucide-react";
import { HIRAGANA_BASIC, KATAKANA_BASIC, KANA_ROW_LABELS, KanaChar } from "@/data/kana";
import { speakJapanese } from "@/lib/speech";
import { AudioButton } from "@/components/AudioButton";

export default function KanaTablePage() {
  const [tab, setTab] = useState<"hiragana" | "katakana">("hiragana");
  const list = tab === "hiragana" ? HIRAGANA_BASIC : KATAKANA_BASIC;
  const [selected, setSelected] = useState<KanaChar>(HIRAGANA_BASIC[0]);

  const handleTabChange = (nextTab: "hiragana" | "katakana") => {
    setTab(nextTab);
    setSelected(nextTab === "hiragana" ? HIRAGANA_BASIC[0] : KATAKANA_BASIC[0]);
  };

  const handlePickChar = (k: KanaChar) => {
    setSelected(k);
    speakJapanese(k.char, false);
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border-hairline)]">
        <div>
          <p className="font-jp text-sm font-medium text-[var(--brand-shu)]">
            五十音図 (Gojūonzu)
          </p>
          <h1 className="font-serif-jp text-3xl font-bold tracking-tight mt-1">
            Tabel Hiragana & Katakana
          </h1>
          <p className="text-sm text-[var(--ink-muted)] mt-1">
            Pilih huruf untuk mendengar pelafalan, melihat trik hafalan, dan contoh katanya.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Pilih aksara Kana"
          className="inline-flex p-1 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "hiragana"}
            onClick={() => handleTabChange("hiragana")}
            className={`min-h-[40px] px-4 rounded-md text-sm font-bold transition-colors ${
              tab === "hiragana"
                ? "bg-[var(--surface-card)] text-[var(--brand-shu)]"
                : "text-[var(--ink-muted)]"
            }`}
          >
            Hiragana (ひらがな)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "katakana"}
            onClick={() => handleTabChange("katakana")}
            className={`min-h-[40px] px-4 rounded-md text-sm font-bold transition-colors ${
              tab === "katakana"
                ? "bg-[var(--surface-card)] text-[var(--brand-shu)]"
                : "text-[var(--ink-muted)]"
            }`}
          >
            Katakana (カタカナ)
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Detail Inspector */}
        <aside className="lg:sticky lg:top-8 rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-6 space-y-5 order-1 lg:order-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--ink-muted)]">Detail Huruf</span>
            <AudioButton text={selected.char} showSlow />
          </div>

          <div className="py-6 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-center">
            <div className="font-serif-jp text-7xl font-bold text-[var(--brand-shu)] leading-none">
              {selected.char}
            </div>
            <div className="text-2xl font-extrabold mt-3 tracking-wide">
              {selected.romaji}
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-1">
            <div className="text-xs font-bold text-[var(--brand-shu)]">
              Trik Mengingat
            </div>
            <p className="text-sm leading-relaxed">{selected.hint}</p>
          </div>

          <div className="p-4 rounded-lg bg-[var(--surface-card)] border border-[var(--border-hairline)] flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-[var(--ink-muted)]">Contoh Kata</div>
              <div className="font-jp text-lg font-bold mt-0.5">{selected.exampleWord}</div>
              <div className="text-xs text-[var(--ink-muted)]">
                {selected.exampleReading}: <strong className="text-[var(--ink-primary)]">{selected.exampleMeaning}</strong>
              </div>
            </div>
            <button
              type="button"
              onClick={() => speakJapanese(selected.exampleWord, false)}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-[#fceaea] dark:bg-[#331a1d] text-[var(--brand-shu)] hover:bg-[#f8d7d7] transition-colors shrink-0"
              aria-label={`Dengar contoh kata ${selected.exampleWord}`}
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <Link
            href={`/practice/write?tab=${tab}&char=${encodeURIComponent(selected.char)}`}
            className="w-full min-h-[48px] rounded-lg bg-[var(--brand-shu)] hover:bg-[var(--brand-shu-hover)] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <PenTool className="w-4 h-4" aria-hidden="true" />
            Latih Tulis "{selected.char}" di Dojo
          </Link>
        </aside>

        {/* 5-Column Kana Grid */}
        <section
          aria-label={`Daftar huruf ${tab}`}
          className="lg:col-span-2 rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-4 sm:p-6 order-2 lg:order-1"
        >
          <div className="grid grid-cols-6 gap-2 mb-2 text-center text-xs font-bold text-[var(--ink-muted)]">
            <div aria-hidden="true" />
            <div>A</div>
            <div>I</div>
            <div>U</div>
            <div>E</div>
            <div>O</div>
          </div>

          <div className="space-y-2">
            {KANA_ROW_LABELS.map((rowMeta) => {
              const rowChars = list.filter((c) => c.row === rowMeta.key);
              return (
                <div key={rowMeta.key} className="grid grid-cols-6 gap-2 items-center">
                  <div className="text-center text-xs font-bold text-[var(--ink-muted)]">
                    {rowMeta.label}
                  </div>
                  {[0, 1, 2, 3, 4].map((colIdx) => {
                    const item = rowChars.find((c) => c.col === colIdx);
                    if (!item) {
                      return (
                        <div
                          key={colIdx}
                          aria-hidden="true"
                          className="h-14 sm:h-16 rounded-lg bg-[var(--surface-subtle)]/40"
                        />
                      );
                    }
                    const isSelected = selected.char === item.char;
                    return (
                      <button
                        key={item.char}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handlePickChar(item)}
                        className={`pressable hover-lift h-14 sm:h-16 rounded-lg border-2 flex flex-col items-center justify-center ${
                          isSelected
                            ? "border-[var(--brand-shu)] bg-[#fceaea] dark:bg-[#381a1d] text-[var(--brand-shu)]"
                            : "border-[var(--border-hairline)] bg-[var(--surface-subtle)]/60 hover:border-[var(--brand-shu)]"
                        }`}
                      >
                        <span className="font-serif-jp text-xl sm:text-2xl font-bold leading-none">
                          {item.char}
                        </span>
                        <span className="text-[11px] font-semibold text-[var(--ink-muted)] mt-1">
                          {item.romaji}
                        </span>
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
