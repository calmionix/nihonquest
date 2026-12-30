# NihonQuest (日本クエスト)

Website belajar bahasa Jepang dari nol hingga fondasi **JLPT N5** berbasis **Next.js (Vercel)** dan **MongoDB Atlas**.

## Fitur Utama

- **Kurikulum N5 (5 Unit):** Hiragana, Katakana dan kata serapan, Kosakata Dasar N5, Pola Kalimat dan Partikel N5, serta Kanji Dasar N5.
- **Empat Mode Belajar:**
  1. Pelajaran bertahap (Pilihan Ganda, Susun Kalimat, Cocokkan Pasangan) tanpa batas nyawa sehingga soal yang salah bisa diulang hingga paham.
  2. Audio pelafalan otomatis (`ja-JP` lewat Web Speech API) dengan pilihan kecepatan normal dan pelan.
  3. Flashcard SRS (*Spaced Repetition System* SM-2).
  4. Dojo Menulis berbasis HTML5 Canvas dengan bayangan huruf dan kotak panduan 4 kuadran.
- **Gamifikasi:** XP dan Level, 6 Jenjang Rank Jepang (Minarai hingga Shogun), Streak Harian, 3 Pencapaian Harian (Daily Quests), dan 8 Stempel Lencana.
- **Penyimpanan Hybrid:** Berjalan langsung di Mode Guest (`localStorage`) jika `MONGODB_URI` belum dipasang, dan otomatis tersinkron penuh ke cluster **MongoDB Atlas** (koleksi `users`, `sessions`, dan `progress`) begitu login.

## Menjalankan di Lokal

```bash
npm install
npm run dev
```

Lalu buka `http://localhost:3000`.

## Setup Database MongoDB Atlas

1. Hubungkan MongoDB Atlas lewat **Vercel Dashboard > Storage > Create Database > MongoDB Atlas** (otomatis mengisi `MONGODB_URI`).
2. Koleksi `users`, `sessions`, dan `progress` di database `nihonquest` akan dibuat otomatis saat kamu mendaftar akun pertama kali di halaman `/auth`.
