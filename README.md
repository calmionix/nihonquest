# NihonQuest (日本クエスト)

Website belajar bahasa Jepang dari nol hingga fondasi **JLPT N5** berbasis **Next.js (Vercel)** dan **Supabase**.

## Fitur Utama

- **Kurikulum N5 (5 Unit):** Hiragana, Katakana dan kata serapan, Kosakata Dasar N5, Pola Kalimat dan Partikel N5, serta Kanji Dasar N5.
- **Empat Mode Belajar:**
  1. Pelajaran bertahap (Pilihan Ganda, Susun Kalimat, Cocokkan Pasangan) tanpa batas nyawa sehingga soal yang salah bisa diulang hingga paham.
  2. Audio pelafalan otomatis (`ja-JP` lewat Web Speech API) dengan pilihan kecepatan normal dan pelan.
  3. Flashcard SRS (*Spaced Repetition System* SM-2).
  4. Dojo Menulis berbasis HTML5 Canvas dengan bayangan huruf dan kotak panduan 4 kuadran.
- **Gamifikasi:** XP dan Level, 6 Jenjang Rank Jepang (Minarai hingga Shogun), Streak Harian, 3 Pencapaian Harian (Daily Quests), dan 8 Stempel Lencana.
- **Penyimpanan Hybrid:** Berjalan langsung di Mode Guest (`localStorage`) jika Supabase belum dipasang, dan sinkron penuh ke cloud begitu `.env.local` diisi.

## Menjalankan di Lokal

```bash
npm install
npm run dev
```

Lalu buka `http://localhost:3000`.

## Setup Database Supabase

1. Buat project baru di `supabase.com`.
2. Buka **SQL Editor**, salin seluruh isi `supabase/schema.sql`, lalu jalankan.
3. Salin `.env.example` menjadi `.env.local`, lalu isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` dari **Project Settings > API**.

## Deploy ke Vercel

1. Push repository ke GitHub.
2. Import project di `vercel.com`.
3. Tambahkan Environment Variables `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Klik **Deploy**.
