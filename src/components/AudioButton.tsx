"use client";

import React from "react";
import { Volume2, Snail } from "lucide-react";
import { speakJapanese } from "@/lib/speech";

interface AudioButtonProps {
  text: string;
  size?: "sm" | "md";
  showSlow?: boolean;
  label?: string;
}

export function AudioButton({
  text,
  size = "md",
  showSlow = false,
  label,
}: AudioButtonProps) {
  const sizeClass = size === "sm" ? "min-h-[36px] px-2.5 text-xs" : "min-h-[44px] px-3.5 text-xs";

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          speakJapanese(text, false);
        }}
        className={`inline-flex items-center gap-1.5 rounded-lg bg-[#fceaea] dark:bg-[#331a1d] text-[var(--brand-shu)] border border-[#f2c2c2] dark:border-[#632b30] hover:bg-[#f8d7d7] dark:hover:bg-[#472327] transition-colors font-semibold ${sizeClass}`}
        aria-label={`Putar pelafalan ${text}`}
      >
        <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{label ?? "Dengar"}</span>
      </button>

      {showSlow && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            speakJapanese(text, true);
          }}
          className={`inline-flex items-center gap-1.5 rounded-lg bg-[var(--surface-subtle)] text-[var(--ink-primary)] border border-[var(--border-hairline)] hover:bg-[var(--border-hairline)] transition-colors font-medium ${sizeClass}`}
          aria-label={`Putar pelafalan pelan untuk ${text}`}
        >
          <Snail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Pelan</span>
        </button>
      )}
    </div>
  );
}
