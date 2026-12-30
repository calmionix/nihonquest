"use client";

import React, { useState, useMemo } from "react";
import { RotateCw, CheckCircle2 } from "lucide-react";
import { FLASHCARDS, FlashcardItem } from "@/data/flashcards";
import { useProgress } from "@/components/ProgressProvider";
import { SrsRating, formatNextIntervalLabel, isCardDue } from "@/lib/srs";
import { AudioButton } from "@/components/AudioButton";
import { speakJapanese } from "@/lib/speech";

type DeckFilter = "all" | "hiragana" | "katakana" | "vocab" | "kanji";

const DECK_TABS: { key: DeckFilter; label: string }[] = [
  { key: "all", label: "Semua Deck" },
  { key: "hiragana", label: "Hiragana" },
  { key: "katakana", label: "Katakana" },
  { key: "vocab", label: "Kosakata N5" },
  { key: "kanji", label: "Kanji N5" },
];

export default function FlashcardsPage() {
  const { state, recordSrsReview } = useProgress();
  const [deck, setDeck] = useState<DeckFilter>("all");
  const [flipped, setFlipped] = useState(false);
  const [practiceAllMode, setPracticeAllMode] = useState(false);
  const [sessionIndex, setSessionIndex] = useState(0);

  const filteredCards = useMemo(() => {
    return deck === "all"
      ? FLASHCARDS
      : FLASHCARDS.filter((c) => c.deck === deck);
  }, [deck]);

  const dueCards = useMemo(() => {
    return filteredCards.filter((c) => isCardDue(state.srsCards[c.id]));
  }, [filteredCards, state.srsCards]);

  const activeDeck: FlashcardItem[] = practiceAllMode ? filteredCards : dueCards;
  const currentCard = activeDeck[sessionIndex % Math.max(1, activeDeck.length)];

  const handleRate = (rating: SrsRating) => {
    if (!currentCard) return;
    recordSrsReview(currentCard.id, rating);
    setFlipped(false);
    if (practiceAllMode) {
      setSessionIndex((i) => (i + 1) % activeDeck.length);
    }
  };

  const handleFlip = () => {
    setFlipped((f) => {
      const next = !f;
      if (next && currentCard) {
        speakJapanese(currentCard.front, false);
      }
      return next;
    });
  };

  const currentSrsState = currentCard ? state.srsCards[currentCard.id] : undefined;

  return (
    <div className="space-y-8">
      <header className="pb-6 border-b border-[var(--border-hairline)] space-y-1.5">
        <p className="font-jp text-sm font-medium text-[var(--brand-shu)]">
          間隔反復 (Spaced Repetition SM-2)
        </p>
        <h1 className="font-serif-jp text-3xl font-bold tracking-tight">
          Flashcard Review Pintar
        </h1>
        <p className="text-sm text-[var(--ink-muted)]">
          Kartu yang sering lupa otomatis muncul lebih cepat. Setiap review memberi +10 XP dan mengisi Pencapaian Harian.
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Filter deck flashcard" className="flex flex-wrap gap-2">
          {DECK_TABS.map((t) => {
            const count = (
              t.key === "all"
                ? FLASHCARDS
                : FLASHCARDS.filter((c) => c.deck === t.key)
            ).filter((c) => isCardDue(state.srsCards[c.id])).length;

            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={deck === t.key}
                onClick={() => {
                  setDeck(t.key);
                  setFlipped(false);
                  setSessionIndex(0);
                  setPracticeAllMode(false);
                }}
                className={`min-h-[40px] px-3.5 rounded-lg text-xs font-bold border transition-colors ${
                  deck === t.key
                    ? "bg-[var(--brand-shu)] text-white border-[var(--brand-shu)]"
                    : "bg-[var(--surface-card)] text-[var(--ink-muted)] border-[var(--border-hairline)] hover:border-[var(--brand-shu)]"
                }`}
              >
                {t.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="text-xs font-semibold text-[var(--ink-muted)] tabular-nums">
          Total review: <strong className="text-[var(--ink-primary)]">{state.srsReviewsCount}x</strong>
        </div>
      </div>

      {activeDeck.length === 0 || !currentCard ? (
        <div className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-10 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-md bg-[#ebf4ef] dark:bg-[#173026] text-[var(--status-matcha)] flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>
          <h2 className="font-serif-jp text-xl font-bold">Semua Kartu Jatuh Tempo Selesai</h2>
          <p className="text-sm text-[var(--ink-muted)] max-w-md mx-auto">
            Semua jadwal review di deck ini sudah tuntas. Kamu bisa kembali besok atau tetap latihan bebas sekarang.
          </p>
          <button
            type="button"
            onClick={() => {
              setPracticeAllMode(true);
              setSessionIndex(0);
              setFlipped(false);
            }}
            className="min-h-[48px] px-5 rounded-lg bg-[var(--brand-shu)] hover:bg-[var(--brand-shu-hover)] text-white font-bold text-sm transition-colors"
          >
            Latihan Bebas Semua Kartu ({filteredCards.length})
          </button>
        </div>
      ) : (
        <div className="max-w-xl mx-auto space-y-5">
          <div className="flex items-center justify-between text-xs font-bold text-[var(--ink-muted)]">
            <span className="tabular-nums">
              {practiceAllMode
                ? `Mode latihan bebas (${(sessionIndex % activeDeck.length) + 1}/${activeDeck.length})`
                : `Sisa jatuh tempo: ${activeDeck.length} kartu`}
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
              Deck: {currentCard.deck}
            </span>
          </div>

          <div
            onClick={handleFlip}
            role="button"
            tabIndex={0}
            aria-label={flipped ? "Sembunyikan jawaban flashcard" : "Tampilkan jawaban flashcard"}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "Enter") {
                e.preventDefault();
                handleFlip();
              }
            }}
            className="min-h-[300px] rounded-xl bg-[var(--surface-card)] border-2 border-[var(--border-hairline)] hover:border-[var(--brand-shu)] p-8 flex flex-col items-center justify-center text-center transition-colors select-none relative"
          >
            <div className="absolute top-4 right-4">
              <AudioButton text={currentCard.front} size="sm" />
            </div>

            {!flipped ? (
              <div className="space-y-4">
                <div className="font-serif-jp text-5xl sm:text-6xl font-bold tracking-wide leading-tight">
                  {currentCard.front}
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-muted)] pt-2">
                  <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Klik kartu atau tekan Spasi untuk melihat jawaban</span>
                </div>
              </div>
            ) : (
              <div className="space-y-3.5 w-full">
                <div className="font-serif-jp text-4xl font-bold text-[var(--brand-shu)]">
                  {currentCard.front}
                </div>
                <div className="text-lg font-extrabold">{currentCard.reading}</div>
                <div className="text-base font-bold">{currentCard.meaning}</div>

                {currentCard.example && (
                  <div className="mt-4 p-3.5 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-sm">
                    <div className="font-jp font-bold">{currentCard.example}</div>
                    {currentCard.exampleMeaning && (
                      <div className="text-xs text-[var(--ink-muted)] mt-0.5">
                        {currentCard.exampleMeaning}
                      </div>
                    )}
                  </div>
                )}

                {currentCard.note && (
                  <div className="text-xs text-[var(--ink-muted)] bg-[var(--surface-subtle)] px-3 py-2 rounded-lg border border-[var(--border-hairline)]">
                    Catatan: {currentCard.note}
                  </div>
                )}
              </div>
            )}
          </div>

          {!flipped ? (
            <button
              type="button"
              onClick={handleFlip}
              className="w-full min-h-[48px] rounded-lg bg-[var(--brand-shu)] hover:bg-[var(--brand-shu-hover)] text-white font-bold text-sm transition-colors"
            >
              Tampilkan Jawaban
            </button>
          ) : (
            <div className="grid grid-cols-4 gap-2.5">
              {(
                [
                  {
                    key: "again",
                    label: "Lupa",
                    cls: "bg-[#fceaea] dark:bg-[#381a1d] border-[#f2c2c2] dark:border-[#632b30] text-[var(--brand-shu)]",
                  },
                  {
                    key: "hard",
                    label: "Sulit",
                    cls: "bg-[#fef5e7] dark:bg-[#332412] border-[#f3d49b] dark:border-[#5c3e1b] text-[var(--status-amber)]",
                  },
                  {
                    key: "good",
                    label: "Bagus",
                    cls: "bg-[#ebf4ef] dark:bg-[#173026] border-[#b7dcc8] dark:border-[#245340] text-[var(--status-matcha)]",
                  },
                  {
                    key: "easy",
                    label: "Mudah",
                    cls: "bg-[var(--surface-subtle)] border-[var(--border-hairline)] text-[var(--ink-primary)]",
                  },
                ] as { key: SrsRating; label: string; cls: string }[]
              ).map((btn) => (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => handleRate(btn.key)}
                  className={`min-h-[56px] px-2 rounded-lg border-2 font-bold text-sm transition-opacity hover:opacity-90 flex flex-col items-center justify-center ${btn.cls}`}
                >
                  <span>{btn.label}</span>
                  <span className="text-[11px] opacity-80 font-medium mt-0.5 tabular-nums">
                    {formatNextIntervalLabel(btn.key, currentSrsState)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
