"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { Eraser, Undo2, Eye, EyeOff, CheckCircle2 } from "lucide-react";

interface DrawingCanvasProps {
  character: string;
  onCompleteStrokePractice?: () => void;
}

interface Stroke {
  points: { x: number; y: number }[];
  color: string;
}

const INK_COLORS = [
  { label: "Tinta Sumi", value: "#1a1d24" },
  { label: "Merah Shu-iro", value: "#c83232" },
  { label: "Hijau Matcha", value: "#276749" },
];

export function DrawingCanvas({
  character,
  onCompleteStrokePractice,
}: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showGuide, setShowGuide] = useState(true);
  const [inkColor, setInkColor] = useState(INK_COLORS[0].value);
  const [practicedCurrent, setPracticedCurrent] = useState(false);

  useEffect(() => {
    setStrokes([]);
    setPracticedCurrent(false);
  }, [character]);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = "#fffdf9";
    ctx.fillRect(0, 0, width, height);

    // Garis bantu 4 kuadran buku latihan Genkouyoushi
    ctx.save();
    ctx.strokeStyle = "rgba(200, 50, 50, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();
    ctx.restore();

    if (showGuide) {
      ctx.save();
      ctx.fillStyle = "rgba(26, 29, 36, 0.13)";
      ctx.font = `700 ${Math.round(width * 0.66)}px "Shippori Mincho", "Noto Sans JP", serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(character, width / 2, height / 2 + 6);
      ctx.restore();
    }

    for (const stroke of strokes) {
      if (stroke.points.length < 2) continue;
      ctx.save();
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = 10;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length; i++) {
        ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
      }
      ctx.stroke();
      ctx.restore();
    }
  }, [character, showGuide, strokes]);

  useEffect(() => {
    redraw();
  }, [redraw]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getPoint(e);
    setIsDrawing(true);
    setStrokes((prev) => [...prev, { points: [pt], color: inkColor }]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const pt = getPoint(e);
    setStrokes((prev) => {
      if (prev.length === 0) return prev;
      const updated = [...prev];
      const last = updated[updated.length - 1];
      updated[updated.length - 1] = {
        ...last,
        points: [...last.points, pt],
      };
      return updated;
    });
  };

  const handlePointerUp = () => {
    setIsDrawing(false);
  };

  const handleClaimPractice = () => {
    if (strokes.length === 0) return;
    setPracticedCurrent(true);
    onCompleteStrokePractice?.();
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="rounded-xl overflow-hidden border-2 border-[var(--border-hairline)] bg-[#fffdf9] touch-none">
        <canvas
          ref={canvasRef}
          width={320}
          height={320}
          aria-label={`Area kanvas latihan menulis huruf ${character}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] cursor-crosshair block"
        />
      </div>

      {/* Toolbar Canvas */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div
          role="group"
          aria-label="Pilih warna tinta"
          className="flex items-center gap-2 bg-[var(--surface-subtle)] px-3 min-h-[44px] rounded-lg border border-[var(--border-hairline)]"
        >
          {INK_COLORS.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => setInkColor(c.value)}
              aria-label={`Pilih ${c.label}`}
              aria-pressed={inkColor === c.value}
              className={`w-6 h-6 rounded-full border-2 transition-transform ${
                inkColor === c.value
                  ? "border-[var(--brand-shu)] scale-110"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
              style={{ backgroundColor: c.value }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowGuide((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-lg text-xs font-semibold bg-[var(--surface-card)] border border-[var(--border-hairline)] hover:bg-[var(--surface-subtle)] transition-colors"
        >
          {showGuide ? (
            <EyeOff className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Eye className="w-4 h-4" aria-hidden="true" />
          )}
          <span>{showGuide ? "Sembunyikan Bayangan" : "Tampilkan Bayangan"}</span>
        </button>

        <button
          type="button"
          onClick={() => setStrokes((prev) => prev.slice(0, -1))}
          disabled={strokes.length === 0}
          className="inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-lg text-xs font-semibold bg-[var(--surface-card)] border border-[var(--border-hairline)] hover:bg-[var(--surface-subtle)] disabled:opacity-40 transition-colors"
        >
          <Undo2 className="w-4 h-4" aria-hidden="true" />
          <span>Undo</span>
        </button>

        <button
          type="button"
          onClick={() => setStrokes([])}
          disabled={strokes.length === 0}
          className="inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-lg text-xs font-semibold bg-[var(--surface-card)] border border-[var(--border-hairline)] hover:bg-[var(--surface-subtle)] disabled:opacity-40 transition-colors"
        >
          <Eraser className="w-4 h-4" aria-hidden="true" />
          <span>Hapus</span>
        </button>
      </div>

      <button
        type="button"
        onClick={handleClaimPractice}
        disabled={strokes.length === 0 || practicedCurrent}
        className={`w-full max-w-[320px] min-h-[48px] inline-flex items-center justify-center gap-2 px-5 rounded-lg text-sm font-bold transition-colors ${
          practicedCurrent
            ? "bg-[#ebf4ef] dark:bg-[#173026] text-[var(--status-matcha)] border border-[#b7dcc8] dark:border-[#245340]"
            : strokes.length === 0
              ? "bg-[var(--surface-subtle)] text-[var(--ink-muted)] border border-[var(--border-hairline)]"
              : "bg-[var(--brand-shu)] hover:bg-[var(--brand-shu-hover)] text-white"
        }`}
      >
        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
        <span>
          {practicedCurrent
            ? "Tercatat (+10 XP). Lanjut huruf berikutnya."
            : "Selesai Menulis (+10 XP)"}
        </span>
      </button>
    </div>
  );
}
