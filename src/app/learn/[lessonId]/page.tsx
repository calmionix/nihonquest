"use client";

import React, { useState, useMemo, use } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  RotateCcw,
  BookOpen,
} from "lucide-react";
import { getLessonById, LessonQuestion } from "@/data/curriculum";
import { useProgress } from "@/components/ProgressProvider";
import { AudioButton } from "@/components/AudioButton";
import { speakJapanese } from "@/lib/speech";

export default function LessonRunnerPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = use(params);
  const lesson = getLessonById(lessonId);
  const { completeLesson } = useProgress();

  const [started, setStarted] = useState(false);
  const [queue, setQueue] = useState<LessonQuestion[]>(() =>
    lesson ? [...lesson.questions] : []
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [seenIds, setSeenIds] = useState<Set<string>>(new Set());

  const [selectedMcq, setSelectedMcq] = useState<string | null>(null);
  const [builtTokens, setBuiltTokens] = useState<number[]>([]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedLefts, setMatchedLefts] = useState<Set<string>>(new Set());
  const [wrongMatchFlash, setWrongMatchFlash] = useState<string | null>(null);

  const [feedback, setFeedback] = useState<"idle" | "correct" | "wrong">("idle");
  const [finished, setFinished] = useState(false);
  const [resultSummary, setResultSummary] = useState<{
    scorePercent: number;
    xpEarned: number;
    leveledUp: boolean;
    newLevel: number;
  } | null>(null);

  const currentQuestion = queue[currentIndex];

  const shuffledRightMatch = useMemo(() => {
    if (!currentQuestion || currentQuestion.type !== "match") return [];
    return [...currentQuestion.pairs]
      .map((p) => p.right)
      .sort((a, b) => a.localeCompare(b));
  }, [currentQuestion]);

  if (!lesson) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <span
          aria-hidden="true"
          className="w-14 h-14 mx-auto rounded-md hanko-seal flex items-center justify-center font-serif-jp text-2xl font-bold"
        >
          無
        </span>
        <h1 className="font-serif-jp text-2xl font-bold">Pelajaran tidak ditemukan</h1>
        <p className="text-sm text-[var(--ink-muted)]">
          Tautan pelajaran ini tidak tersedia di kurikulum N5 saat ini.
        </p>
        <Link
          href="/learn"
          className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-lg bg-[var(--brand-shu)] text-white font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Kembali ke Peta Belajar
        </Link>
      </div>
    );
  }

  const resetQuestionUi = () => {
    setSelectedMcq(null);
    setBuiltTokens([]);
    setSelectedLeft(null);
    setMatchedLefts(new Set());
    setWrongMatchFlash(null);
    setFeedback("idle");
  };

  const handleCheckAnswer = () => {
    if (!currentQuestion || feedback !== "idle") return;

    let isCorrect = false;
    if (currentQuestion.type === "mcq") {
      isCorrect = selectedMcq === currentQuestion.answer;
    } else if (currentQuestion.type === "build") {
      const answerWords = builtTokens.map((i) => currentQuestion.tokens[i]);
      isCorrect =
        answerWords.length === currentQuestion.correctTokens.length &&
        answerWords.every((t, idx) => t === currentQuestion.correctTokens[idx]);
    } else if (currentQuestion.type === "match") {
      isCorrect = matchedLefts.size === currentQuestion.pairs.length;
    }

    const isFirstAttempt = !seenIds.has(currentQuestion.id);
    if (isFirstAttempt) {
      setSeenIds((prev) => new Set(prev).add(currentQuestion.id));
      if (isCorrect) {
        setFirstTryCorrect((c) => c + 1);
      }
    }

    if (isCorrect) {
      setFeedback("correct");
      if ("audioText" in currentQuestion && currentQuestion.audioText) {
        speakJapanese(currentQuestion.audioText, false);
      }
    } else {
      setFeedback("wrong");
      setQueue((prev) => [...prev, currentQuestion]);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= queue.length) {
      const scorePercent = Math.round(
        (firstTryCorrect / lesson.questions.length) * 100
      );
      const outcome = completeLesson(lesson.id, scorePercent, lesson.xpReward);
      setResultSummary({
        scorePercent,
        xpEarned: lesson.xpReward,
        leveledUp: outcome.leveledUp,
        newLevel: outcome.newLevel,
      });
      setFinished(true);
      return;
    }

    setCurrentIndex((i) => i + 1);
    resetQuestionUi();
  };

  const handleMatchRightClick = (rightVal: string) => {
    if (!currentQuestion || currentQuestion.type !== "match" || !selectedLeft) return;
    const pair = currentQuestion.pairs.find((p) => p.left === selectedLeft);
    if (!pair) return;

    if (pair.right === rightVal) {
      const nextMatched = new Set(matchedLefts);
      nextMatched.add(selectedLeft);
      setMatchedLefts(nextMatched);
      setSelectedLeft(null);
      if (pair.audioText) speakJapanese(pair.audioText, false);

      if (nextMatched.size === currentQuestion.pairs.length) {
        const isFirstAttempt = !seenIds.has(currentQuestion.id);
        if (isFirstAttempt) {
          setSeenIds((prev) => new Set(prev).add(currentQuestion.id));
          setFirstTryCorrect((c) => c + 1);
        }
        setFeedback("correct");
      }
    } else {
      setWrongMatchFlash(rightVal);
      setTimeout(() => setWrongMatchFlash(null), 500);
    }
  };

  if (!started) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-10 sm:py-16">
        <Link
          href="/learn"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-muted)] hover:text-[var(--brand-shu)] mb-6 min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Kembali ke Peta Belajar
        </Link>

        <div className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <div className="text-xs font-bold text-[var(--status-amber)] tabular-nums">
              +{lesson.xpReward} XP · {lesson.questions.length} Soal · Estimasi {lesson.estimatedMinutes} menit
            </div>
            <h1 className="font-serif-jp text-2xl sm:text-3xl font-bold">{lesson.title}</h1>
            <div className="font-jp text-base font-bold text-[var(--brand-shu)]">
              {lesson.japaneseTitle}
            </div>
            <p className="text-sm text-[var(--ink-muted)] pt-1">{lesson.description}</p>
          </div>

          <div className="p-4 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-[var(--brand-shu)] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm leading-relaxed">
              <strong className="block mb-1">Catatan Sensei:</strong>
              <span className="text-[var(--ink-muted)]">{lesson.introNote}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setStarted(true)}
            className="w-full min-h-[48px] rounded-lg bg-[var(--brand-shu)] hover:bg-[var(--brand-shu-hover)] text-white font-bold text-base transition-colors"
          >
            Mulai Pelajaran Sekarang
          </button>
        </div>
      </div>
    );
  }

  if (finished && resultSummary) {
    return (
      <div className="max-w-xl mx-auto px-4 py-12 sm:py-20">
        <div className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-8 text-center space-y-6">
          <span
            aria-hidden="true"
            className="animate-stamp w-16 h-16 mx-auto rounded-md hanko-seal flex items-center justify-center font-serif-jp text-3xl font-extrabold"
          >
            完
          </span>
          <div>
            <div className="font-jp text-sm font-bold text-[var(--brand-shu)]">
              よくできました (Yoku dekimashita)
            </div>
            <h1 className="font-serif-jp text-2xl sm:text-3xl font-bold mt-1">
              Pelajaran Tuntas
            </h1>
            <p className="text-sm text-[var(--ink-muted)] mt-1">
              {lesson.title} selesai dikerjakan.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
              <div className="text-xs font-bold text-[var(--ink-muted)]">XP Diraih</div>
              <div className="text-3xl font-extrabold text-[var(--status-amber)] mt-1 tabular-nums">
                +{resultSummary.xpEarned}
              </div>
            </div>
            <div className="p-4 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
              <div className="text-xs font-bold text-[var(--ink-muted)]">Akurasi</div>
              <div className="text-3xl font-extrabold text-[var(--status-matcha)] mt-1 tabular-nums">
                {resultSummary.scorePercent}%
              </div>
            </div>
          </div>

          {resultSummary.leveledUp && (
            <div className="p-3.5 rounded-lg bg-[#fceaea] dark:bg-[#381a1d] border border-[#f2c2c2] dark:border-[#632b30] text-[var(--brand-shu)] text-sm font-bold">
              Selamat, kamu naik ke Level {resultSummary.newLevel}!
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/learn"
              className="flex-1 min-h-[48px] rounded-lg bg-[var(--brand-shu)] hover:bg-[var(--brand-shu-hover)] text-white font-bold text-sm transition-colors inline-flex items-center justify-center"
            >
              Lanjut ke Peta Belajar
            </Link>
            <button
              type="button"
              onClick={() => {
                setQueue([...lesson.questions]);
                setCurrentIndex(0);
                setFirstTryCorrect(0);
                setSeenIds(new Set());
                setFinished(false);
                resetQuestionUi();
              }}
              className="px-5 min-h-[48px] rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] hover:bg-[var(--border-hairline)] font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Ulangi
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progressPct = Math.round(
    ((currentIndex + (feedback === "correct" ? 1 : 0)) / queue.length) * 100
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10 min-h-screen flex flex-col">
      {/* Progress Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/learn"
          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-[var(--surface-card)] border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--brand-shu)] transition-colors"
          aria-label="Keluar dari pelajaran"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </Link>
        <div
          className="flex-1 h-2.5 rounded-full bg-[var(--surface-subtle)] overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progres soal pelajaran"
        >
          <div
            className="h-full bg-[var(--brand-shu)] rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <span className="text-xs font-bold text-[var(--ink-muted)] tabular-nums">
          {currentIndex + 1}/{queue.length}
        </span>
      </div>

      {currentQuestion && (
        <div className="flex-1 flex flex-col justify-between gap-6">
          <div className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-[var(--brand-shu)]">
                {currentQuestion.type === "mcq"
                  ? "Pilihan Ganda"
                  : currentQuestion.type === "build"
                    ? "Susun Kata atau Kalimat"
                    : "Cocokkan Pasangan"}
              </div>
              <h1 className="font-serif-jp text-xl sm:text-2xl font-bold leading-snug">
                {currentQuestion.prompt}
              </h1>
            </div>

            {currentQuestion.type === "mcq" && (
              <div className="space-y-5">
                {(currentQuestion.japanese || currentQuestion.audioText) && (
                  <div className="p-6 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex flex-col items-center justify-center gap-3 text-center">
                    {currentQuestion.japanese && (
                      <div className="font-serif-jp text-4xl sm:text-5xl font-bold tracking-wide">
                        {currentQuestion.japanese}
                      </div>
                    )}
                    {currentQuestion.audioText && (
                      <AudioButton text={currentQuestion.audioText} showSlow />
                    )}
                    {currentQuestion.hint && (
                      <div className="text-xs text-[var(--ink-muted)]">
                        Petunjuk: {currentQuestion.hint}
                      </div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQuestion.options.map((opt) => {
                    const isSelected = selectedMcq === opt;
                    const isRightAnswer =
                      feedback !== "idle" && opt === currentQuestion.answer;
                    const isWrongSelected =
                      feedback === "wrong" && isSelected && opt !== currentQuestion.answer;

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={feedback !== "idle"}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedMcq(opt)}
                        className={`min-h-[56px] p-4 rounded-lg border-2 text-left font-bold text-base transition-colors font-jp ${
                          isRightAnswer
                            ? "border-[var(--status-matcha)] bg-[#ebf4ef] dark:bg-[#173026] text-[var(--status-matcha)]"
                            : isWrongSelected
                              ? "border-[var(--brand-shu)] bg-[#fceaea] dark:bg-[#381a1d] text-[var(--brand-shu)]"
                              : isSelected
                                ? "border-[var(--brand-shu)] bg-[#fceaea]/70 dark:bg-[#381a1d]/70"
                                : "border-[var(--border-hairline)] hover:border-[var(--brand-shu)] bg-[var(--surface-card)]"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {currentQuestion.type === "build" && (
              <div className="space-y-5">
                <div className="p-4 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs text-[var(--ink-muted)] font-semibold">
                      Target Arti
                    </div>
                    <div className="font-bold text-base">{currentQuestion.meaning}</div>
                  </div>
                  <AudioButton text={currentQuestion.audioText} showSlow />
                </div>

                <div className="min-h-[68px] p-3.5 rounded-xl border-2 border-dashed border-[var(--border-hairline)] bg-[var(--surface-subtle)]/50 flex flex-wrap items-center gap-2">
                  {builtTokens.length === 0 ? (
                    <span className="text-xs text-[var(--ink-muted)]">
                      Pilih potongan kata di bawah untuk menyusun jawaban.
                    </span>
                  ) : (
                    builtTokens.map((tokenIdx, pos) => (
                      <button
                        key={`${tokenIdx}-${pos}`}
                        type="button"
                        disabled={feedback !== "idle"}
                        onClick={() =>
                          setBuiltTokens((prev) => prev.filter((_, i) => i !== pos))
                        }
                        className="min-h-[44px] px-4 rounded-lg bg-[var(--brand-shu)] text-white font-jp font-bold text-lg hover:bg-[var(--brand-shu-hover)] transition-colors"
                      >
                        {currentQuestion.tokens[tokenIdx]}
                      </button>
                    ))
                  )}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {currentQuestion.tokens.map((tok, idx) => {
                    const used = builtTokens.includes(idx);
                    return (
                      <button
                        key={`${tok}-${idx}`}
                        type="button"
                        disabled={used || feedback !== "idle"}
                        onClick={() => setBuiltTokens((prev) => [...prev, idx])}
                        className={`min-h-[44px] px-4 rounded-lg border-2 font-jp font-bold text-lg transition-colors ${
                          used
                            ? "opacity-35 border-[var(--border-hairline)]"
                            : "bg-[var(--surface-card)] border-[var(--border-hairline)] hover:border-[var(--brand-shu)]"
                        }`}
                      >
                        {tok}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {currentQuestion.type === "match" && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2.5">
                  {currentQuestion.pairs.map((p) => {
                    const isMatched = matchedLefts.has(p.left);
                    const isSelected = selectedLeft === p.left;
                    return (
                      <button
                        key={p.left}
                        type="button"
                        disabled={isMatched}
                        aria-pressed={isSelected}
                        onClick={() => {
                          setSelectedLeft(p.left);
                          if (p.audioText) speakJapanese(p.audioText, false);
                        }}
                        className={`w-full min-h-[52px] px-4 rounded-lg border-2 font-jp font-bold text-xl transition-colors ${
                          isMatched
                            ? "border-[var(--status-matcha)] bg-[#ebf4ef] dark:bg-[#173026] text-[var(--status-matcha)] opacity-65"
                            : isSelected
                              ? "border-[var(--brand-shu)] bg-[#fceaea] dark:bg-[#381a1d] text-[var(--brand-shu)]"
                              : "border-[var(--border-hairline)] bg-[var(--surface-card)] hover:border-[var(--brand-shu)]"
                        }`}
                      >
                        {p.left}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2.5">
                  {shuffledRightMatch.map((rightVal) => {
                    const pairForRight = currentQuestion.pairs.find(
                      (p) => p.right === rightVal
                    );
                    const isMatched = pairForRight
                      ? matchedLefts.has(pairForRight.left)
                      : false;
                    const isWrong = wrongMatchFlash === rightVal;

                    return (
                      <button
                        key={rightVal}
                        type="button"
                        disabled={isMatched || !selectedLeft}
                        onClick={() => handleMatchRightClick(rightVal)}
                        className={`w-full min-h-[52px] px-4 rounded-lg border-2 font-bold text-sm sm:text-base transition-colors ${
                          isMatched
                            ? "border-[var(--status-matcha)] bg-[#ebf4ef] dark:bg-[#173026] text-[var(--status-matcha)] opacity-65"
                            : isWrong
                              ? "border-[var(--brand-shu)] bg-[#fceaea] dark:bg-[#381a1d] text-[var(--brand-shu)]"
                              : selectedLeft
                                ? "border-[var(--border-hairline)] bg-[var(--surface-card)] hover:border-[var(--brand-shu)]"
                                : "border-[var(--border-hairline)] bg-[var(--surface-subtle)] opacity-75"
                        }`}
                      >
                        {rightVal}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            {feedback !== "idle" && (
              <div
                role="status"
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  feedback === "correct"
                    ? "bg-[#ebf4ef] dark:bg-[#173026] border-[#b7dcc8] dark:border-[#245340]"
                    : "bg-[#fceaea] dark:bg-[#381a1d] border-[#f2c2c2] dark:border-[#632b30]"
                }`}
              >
                {feedback === "correct" ? (
                  <CheckCircle2 className="w-5 h-5 text-[var(--status-matcha)] shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <XCircle className="w-5 h-5 text-[var(--brand-shu)] shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div className="text-sm leading-relaxed">
                  <div className="font-bold mb-0.5">
                    {feedback === "correct"
                      ? "Tepat sekali (せいかい)"
                      : "Belum tepat. Tenang, soal ini akan muncul lagi di akhir sesi."}
                  </div>
                  <p className="text-[var(--ink-muted)]">{currentQuestion.explanation}</p>
                </div>
              </div>
            )}

            {feedback === "idle" ? (
              currentQuestion.type !== "match" && (
                <button
                  type="button"
                  onClick={handleCheckAnswer}
                  disabled={
                    (currentQuestion.type === "mcq" && !selectedMcq) ||
                    (currentQuestion.type === "build" && builtTokens.length === 0)
                  }
                  className="w-full min-h-[48px] rounded-lg bg-[var(--brand-shu)] hover:bg-[var(--brand-shu-hover)] disabled:bg-[var(--surface-subtle)] disabled:text-[var(--ink-muted)] text-white font-bold text-base transition-colors"
                >
                  Periksa Jawaban
                </button>
              )
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className={`w-full min-h-[48px] rounded-lg font-bold text-base text-white transition-colors ${
                  feedback === "correct"
                    ? "bg-[var(--status-matcha)] hover:opacity-90"
                    : "bg-[var(--brand-shu)] hover:bg-[var(--brand-shu-hover)]"
                }`}
              >
                {currentIndex + 1 >= queue.length
                  ? "Lihat Hasil Pelajaran"
                  : "Lanjut ke Soal Berikutnya"}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
