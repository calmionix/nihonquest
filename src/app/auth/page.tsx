"use client";

import React, { useState, useEffect } from "react";
import { Cloud, CloudOff, LogOut, Save, Trash2, CheckCircle2, AlertCircle } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";

export default function AuthAndProfilePage() {
  const {
    state,
    user,
    cloudReady,
    syncStatus,
    updateProfileSettings,
    resetLocalProgress,
    refreshAuth,
  } = useProgress();

  const [displayName, setDisplayName] = useState(state.displayName);
  const [dailyXpGoal, setDailyXpGoal] = useState(state.dailyXpGoal);

  const [authMode, setAuthMode] = useState<"login" | "register">("register");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    setDisplayName(state.displayName);
    setDailyXpGoal(state.dailyXpGoal);
  }, [state.displayName, state.dailyXpGoal]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileSettings(displayName, dailyXpGoal);
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthMessage(null);

    try {
      const endpoint =
        authMode === "register" ? "/api/auth/register" : "/api/auth/login";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          displayName: displayName || undefined,
        }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Terjadi kesalahan autentikasi.");
      }

      await refreshAuth();
      setEmail("");
      setPassword("");
      setAuthMessage({
        type: "success",
        text:
          authMode === "register"
            ? "Akun berhasil dibuat dan langsung terhubung ke MongoDB Atlas."
            : "Berhasil masuk. Progres belajarmu sekarang otomatis tersinkron ke MongoDB Atlas.",
      });
    } catch (err) {
      setAuthMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Terjadi kesalahan autentikasi.",
      });
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    await refreshAuth();
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <header className="pb-6 border-b border-[var(--border-hairline)] space-y-1.5">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink-muted)]">
          {syncStatus === "synced" ? (
            <>
              <Cloud className="w-4 h-4 text-[var(--status-matcha)]" aria-hidden="true" />
              <span className="text-[var(--status-matcha)]">Tersinkron ke MongoDB Atlas</span>
            </>
          ) : (
            <>
              <CloudOff className="w-4 h-4 text-[var(--status-amber)]" aria-hidden="true" />
              <span>Mode Guest (Penyimpanan Lokal)</span>
            </>
          )}
        </div>
        <h1 className="font-serif-jp text-3xl font-bold tracking-tight">
          Profil & Sinkronisasi MongoDB Atlas
        </h1>
        <p className="text-sm text-[var(--ink-muted)]">
          Atur nama panggilan, target XP harian, dan masuk ke akunmu supaya seluruh progres tersimpan di MongoDB Atlas lintas perangkat.
        </p>
      </header>

      {/* Pengaturan Profil */}
      <section className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-6">
        <h2 className="font-serif-jp text-xl font-bold mb-4">Pengaturan Belajar</h2>
        <form onSubmit={handleSaveProfile} className="space-y-5">
          <div>
            <label
              htmlFor="display-name-input"
              className="block text-xs font-bold text-[var(--ink-muted)] mb-1.5"
            >
              Nama Panggilan
            </label>
            <input
              id="display-name-input"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Contoh: Akira"
              className="w-full min-h-[44px] px-4 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-sm font-semibold"
            />
          </div>

          <div>
            <span className="block text-xs font-bold text-[var(--ink-muted)] mb-2">
              Target XP Harian ({dailyXpGoal} XP per hari)
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih target XP harian">
              {[30, 50, 100, 150].map((goal) => (
                <button
                  key={goal}
                  type="button"
                  aria-pressed={dailyXpGoal === goal}
                  onClick={() => setDailyXpGoal(goal)}
                  className={`min-h-[44px] px-4 rounded-lg text-xs font-bold border transition-colors ${
                    dailyXpGoal === goal
                      ? "bg-[var(--brand-shu)] text-white border-[var(--brand-shu)]"
                      : "bg-[var(--surface-subtle)] border-[var(--border-hairline)] hover:border-[var(--brand-shu)]"
                  }`}
                >
                  {goal} XP {goal === 50 ? "(Santai)" : goal === 100 ? "(Serius)" : ""}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-lg bg-[var(--brand-shu)] hover:bg-[var(--brand-shu-hover)] text-white text-sm font-bold transition-colors"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            Simpan Pengaturan
          </button>
        </form>
      </section>

      {/* MongoDB Atlas Cloud Sync */}
      <section className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-6 space-y-4">
        <h2 className="font-serif-jp text-xl font-bold">Akun Cloud (MongoDB Atlas)</h2>

        {!cloudReady ? (
          <div className="p-4 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-2.5 text-sm">
            <div className="font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[var(--status-amber)] shrink-0" aria-hidden="true" />
              <span>MONGODB_URI belum terpasang di server ini (Mode Guest aktif)</span>
            </div>
            <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
              Seluruh fitur belajar, XP, streak, daily quests, dan flashcard SRS tetap berjalan normal dan tersimpan di browser ini. Untuk menyalakan sync cloud, pasang variabel <code className="px-1 py-0.5 rounded bg-[var(--surface-card)]">MONGODB_URI</code> di Vercel atau file <code className="px-1 py-0.5 rounded bg-[var(--surface-card)]">.env.local</code>.
            </p>
          </div>
        ) : user ? (
          <div className="p-4 rounded-lg bg-[#ebf4ef] dark:bg-[#173026] border border-[#b7dcc8] dark:border-[#245340] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--status-matcha)] shrink-0" aria-hidden="true" />
              <div>
                <div className="font-bold text-sm">Masuk sebagai {user.email}</div>
                <div className="text-xs text-[var(--ink-muted)]">
                  Progres belajarmu otomatis tersimpan di cluster MongoDB Atlas.
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-lg bg-[var(--surface-card)] border border-[var(--border-hairline)] text-xs font-bold hover:bg-[var(--surface-subtle)]"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              Keluar
            </button>
          </div>
        ) : (
          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div role="tablist" aria-label="Mode autentikasi" className="inline-flex p-1 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
              <button
                type="button"
                role="tab"
                aria-selected={authMode === "register"}
                onClick={() => setAuthMode("register")}
                className={`min-h-[36px] px-4 rounded-md text-xs font-bold ${
                  authMode === "register"
                    ? "bg-[var(--surface-card)] text-[var(--brand-shu)]"
                    : "text-[var(--ink-muted)]"
                }`}
              >
                Daftar Baru
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={authMode === "login"}
                onClick={() => setAuthMode("login")}
                className={`min-h-[36px] px-4 rounded-md text-xs font-bold ${
                  authMode === "login"
                    ? "bg-[var(--surface-card)] text-[var(--brand-shu)]"
                    : "text-[var(--ink-muted)]"
                }`}
              >
                Masuk
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="auth-email" className="block text-xs font-bold text-[var(--ink-muted)] mb-1">
                  Email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full min-h-[44px] px-4 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-sm"
                />
              </div>
              <div>
                <label htmlFor="auth-password" className="block text-xs font-bold text-[var(--ink-muted)] mb-1">
                  Password (minimal 6 karakter)
                </label>
                <input
                  id="auth-password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full min-h-[44px] px-4 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-sm"
                />
              </div>
            </div>

            {authMessage && (
              <div
                role="status"
                className={`p-3 rounded-lg text-xs font-semibold border ${
                  authMessage.type === "success"
                    ? "bg-[#ebf4ef] dark:bg-[#173026] border-[#b7dcc8] dark:border-[#245340] text-[var(--status-matcha)]"
                    : "bg-[#fceaea] dark:bg-[#381a1d] border-[#f2c2c2] dark:border-[#632b30] text-[var(--brand-shu)]"
                }`}
              >
                {authMessage.text}
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="min-h-[44px] px-5 rounded-lg bg-[var(--brand-shu)] hover:bg-[var(--brand-shu-hover)] text-white text-sm font-bold transition-colors disabled:opacity-50"
            >
              {authLoading
                ? "Memproses..."
                : authMode === "register"
                  ? "Buat Akun & Sinkronkan"
                  : "Masuk & Sinkronkan"}
            </button>
          </form>
        )}
      </section>

      {/* Tentang Aplikasi */}
      <section className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span
            aria-hidden="true"
            className="w-10 h-10 rounded-md hanko-seal flex items-center justify-center font-serif-jp text-lg font-extrabold shrink-0"
          >
            日
          </span>
          <div>
            <div className="font-serif-jp font-bold text-sm">
              NihonQuest · Made by Calmionix
            </div>
            <div className="text-xs text-[var(--ink-muted)] mt-0.5">
              Aplikasi pribadi belajar bahasa Jepang dari nol hingga N5 (Web, Android, & Windows).
            </div>
          </div>
        </div>
      </section>

      {/* Reset Progress */}
      <section className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-hairline)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-sm">Reset Progres Belajar</h3>
          <p className="text-xs text-[var(--ink-muted)] mt-0.5">
            Mulai ulang catatan belajar dari Level 1 (0 XP).
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Yakin ingin mereset seluruh progres belajar?")) {
              resetLocalProgress();
            }
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-lg bg-[#fceaea] dark:bg-[#381a1d] text-[var(--brand-shu)] border border-[#f2c2c2] dark:border-[#632b30] text-xs font-bold hover:opacity-90 shrink-0"
        >
          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
          Reset Progres
        </button>
      </section>
    </div>
  );
}
