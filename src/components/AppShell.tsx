"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Map,
  Languages,
  Layers,
  PenTool,
  Trophy,
  User,
  Flame,
  Sun,
  Moon,
  Cloud,
  CloudOff,
  X,
  AlertTriangle,
} from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { calculateLevelFromXp, getRankForLevel } from "@/data/gamification";

const DESKTOP_NAV = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/learn", label: "Belajar N5", icon: Map },
  { href: "/kana", label: "Tabel Kana", icon: Languages },
  { href: "/flashcards", label: "Flashcard SRS", icon: Layers },
  { href: "/practice/write", label: "Dojo Menulis", icon: PenTool },
  { href: "/achievements", label: "Pencapaian", icon: Trophy },
  { href: "/auth", label: "Akun & Sync", icon: User },
];

// Mobile bottom nav strictly capped at 5 items (ui-ux-pro-max Priority 9)
const MOBILE_NAV = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/learn", label: "Belajar", icon: Map },
  { href: "/kana", label: "Kana", icon: Languages },
  { href: "/flashcards", label: "SRS", icon: Layers },
  { href: "/practice/write", label: "Dojo", icon: PenTool },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { state, hydrated, toggleTheme, syncStatus, syncError, toasts, dismissToast } =
    useProgress();
  const levelInfo = calculateLevelFromXp(state.xp);
  const rank = getRankForLevel(levelInfo.level);

  const isLessonRunner = pathname?.startsWith("/learn/") && pathname !== "/learn";

  if (isLessonRunner) {
    return (
      <div
        className="min-h-screen bg-[var(--surface-bg)] text-[var(--ink-primary)]"
        style={{
          paddingTop: "env(safe-area-inset-top, 0px)",
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
        }}
      >
        <main>{children}</main>
        <ToastStack toasts={toasts} onDismiss={dismissToast} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--surface-bg)] text-[var(--ink-primary)] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside
        aria-label="Navigasi utama"
        className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-[var(--surface-card)] border-r border-[var(--border-hairline)] px-4 py-6 z-30"
      >
        <Link href="/" className="flex items-center gap-3 px-2 mb-6 group">
          <span
            aria-hidden="true"
            className="w-10 h-10 rounded-md hanko-seal flex items-center justify-center font-serif-jp text-xl font-extrabold bg-[#fdf7f7] dark:bg-[#2a181a] transition-transform duration-200 group-hover:scale-105"
          >
            日
          </span>
          <div>
            <div className="font-serif-jp font-extrabold text-lg tracking-tight leading-none">
              Nihon<span className="text-[var(--brand-shu)]">Quest</span>
            </div>
            <div className="text-xs text-[var(--ink-muted)] mt-1">
              Jalur JLPT N5
            </div>
          </div>
        </Link>

        {/* Compact Rank Ledger */}
        <div className="mb-6 p-3.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span
              className={`text-xs font-bold px-2 py-0.5 rounded-md border ${rank.badgeStyle}`}
            >
              {rank.name} ({rank.kanji})
            </span>
            <span className="text-xs font-bold tabular-nums">
              Lv.{levelInfo.level}
            </span>
          </div>
          <div
            className="w-full h-1.5 rounded-full bg-[var(--border-hairline)] overflow-hidden mb-2.5"
            role="progressbar"
            aria-valuenow={levelInfo.progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres level saat ini"
          >
            <div
              className="h-full bg-[var(--brand-shu)] rounded-full transition-all duration-300"
              style={{ width: `${levelInfo.progressPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="inline-flex items-center gap-1 text-[var(--status-amber)]">
              <Flame className="w-3.5 h-3.5" aria-hidden="true" />
              {state.streakCount} hari
            </span>
            <span className="text-[var(--ink-muted)] tabular-nums">
              {state.xp} XP
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1">
          {DESKTOP_NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 px-3 min-h-[44px] rounded-lg text-sm font-semibold transition-colors duration-150 ${
                  active
                    ? "bg-[#fceaea] dark:bg-[#331a1d] text-[var(--brand-shu)]"
                    : "text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Sync Status + Theme Toggle */}
        <div className="pt-4 mt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
          <Link
            href="/auth"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
          >
            {syncStatus === "synced" ? (
              <>
                <Cloud className="w-3.5 h-3.5 text-[var(--status-matcha)]" aria-hidden="true" />
                <span>MongoDB Aktif</span>
              </>
            ) : syncStatus === "error" ? (
              <>
                <AlertTriangle className="w-3.5 h-3.5 text-[var(--brand-shu)]" aria-hidden="true" />
                <span>Sync Tertunda</span>
              </>
            ) : (
              <>
                <CloudOff className="w-3.5 h-3.5 text-[var(--status-amber)]" aria-hidden="true" />
                <span>Mode Guest</span>
              </>
            )}
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-[var(--surface-subtle)] hover:bg-[var(--border-hairline)] text-[var(--ink-primary)] transition-colors"
            aria-label={state.theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
          >
            {state.theme === "dark" ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="mt-3 px-1 text-[11px] text-[var(--ink-muted)] font-medium">
          NihonQuest · Made by <span className="font-bold text-[var(--ink-primary)]">Calmionix</span>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header
        className="lg:hidden sticky top-0 z-30 bg-[var(--surface-card)] border-b border-[var(--border-hairline)]"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-md hanko-seal flex items-center justify-center font-serif-jp text-base font-extrabold"
          >
            日
          </span>
          <span className="font-serif-jp font-extrabold text-base">
            Nihon<span className="text-[var(--brand-shu)]">Quest</span>
          </span>
        </Link>

        <div className="flex items-center gap-1.5">
          <Link
            href="/achievements"
            className="min-h-[44px] px-2.5 inline-flex items-center gap-1 text-xs font-bold text-[var(--status-amber)]"
            aria-label={`Streak ${state.streakCount} hari, buka halaman pencapaian`}
          >
            <Flame className="w-4 h-4" aria-hidden="true" />
            <span>{state.streakCount}</span>
          </Link>
          <Link
            href="/auth"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
            aria-label="Profil dan sinkronisasi akun"
          >
            <User className="w-4 h-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-[var(--surface-subtle)] text-[var(--ink-primary)]"
            aria-label={state.theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
          >
            {state.theme === "dark" ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 lg:pl-64 pb-24 lg:pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-10">
          {syncError && (
            <div
              role="alert"
              className="mb-6 p-3.5 rounded-lg bg-[#fceaea] dark:bg-[#381a1d] border border-[#f2c2c2] dark:border-[#632b30] text-sm text-[#a82525] dark:text-[#fca5a5] flex items-center gap-2.5"
            >
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{syncError}</span>
            </div>
          )}

          {!hydrated ? (
            <div
              aria-busy="true"
              aria-label="Memuat progres belajar"
              className="space-y-4 animate-pulse"
            >
              <div className="h-32 rounded-xl bg-[var(--surface-subtle)]" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="h-48 rounded-xl bg-[var(--surface-subtle)]" />
                <div className="h-48 rounded-xl bg-[var(--surface-subtle)]" />
              </div>
            </div>
          ) : (
            <>
              {children}
              <footer className="mt-12 pt-5 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span>NihonQuest (JLPT N5)</span>
                <span>
                  Made by <strong className="text-[var(--ink-primary)]">Calmionix</strong>
                </span>
              </footer>
            </>
          )}
        </div>
      </main>

      {/* Mobile Bottom Nav (5 items max) */}
      <nav
        aria-label="Navigasi cepat mobile"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[var(--surface-card)] border-t border-[var(--border-hairline)] px-2 pt-1.5 flex items-center justify-around"
        style={{ paddingBottom: "max(0.375rem, env(safe-area-inset-bottom, 0px))" }}
      >
        {MOBILE_NAV.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`min-w-[56px] min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-lg text-[11px] font-semibold transition-colors ${
                active
                  ? "text-[var(--brand-shu)]"
                  : "text-[var(--ink-muted)]"
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

function ToastStack({
  toasts,
  onDismiss,
}: {
  toasts: { id: string; title: string; subtitle?: string; seal?: string }[];
  onDismiss: (id: string) => void;
}) {
  if (toasts.length === 0) return null;
  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-6 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)]"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="flex items-start gap-3 p-3.5 rounded-xl bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-hairline)] shadow-lg"
        >
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-md hanko-seal flex items-center justify-center font-serif-jp font-bold text-sm shrink-0"
          >
            {t.seal ?? "日"}
          </span>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold leading-snug">{t.title}</div>
            {t.subtitle && (
              <div className="text-xs text-[var(--ink-muted)] mt-0.5 leading-snug">
                {t.subtitle}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => onDismiss(t.id)}
            aria-label="Tutup notifikasi"
            className="p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
