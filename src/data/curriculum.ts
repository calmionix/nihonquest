export type QuestionType = "mcq" | "build" | "match";

export interface McqQuestion {
  id: string;
  type: "mcq";
  prompt: string;
  japanese?: string;
  audioText?: string;
  hint?: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface BuildQuestion {
  id: string;
  type: "build";
  prompt: string;
  meaning: string;
  audioText: string;
  tokens: string[]; // shuffled or bank
  correctTokens: string[];
  explanation: string;
}

export interface MatchQuestion {
  id: string;
  type: "match";
  prompt: string;
  pairs: { left: string; right: string; audioText?: string }[];
  explanation: string;
}

export type LessonQuestion = McqQuestion | BuildQuestion | MatchQuestion;

export interface Lesson {
  id: string;
  unitId: string;
  title: string;
  japaneseTitle: string;
  description: string;
  xpReward: number;
  estimatedMinutes: number;
  introNote: string;
  questions: LessonQuestion[];
}

export interface Unit {
  id: string;
  order: number;
  title: string;
  japaneseTitle: string;
  subtitle: string;
  accentColor: string;
  badgeIcon: string;
  lessons: Lesson[];
}

export const CURRICULUM: Unit[] = [
  {
    id: "unit-1-hiragana",
    order: 1,
    title: "Unit 1: Hiragana Dasar",
    japaneseTitle: "ひらがな",
    subtitle: "Fondasi wajib membaca bahasa Jepang dari nol.",
    accentColor: "from-rose-500 to-red-600",
    badgeIcon: "あ",
    lessons: [
      {
        id: "hira-1-vowels",
        unitId: "unit-1-hiragana",
        title: "5 Huruf Vokal",
        japaneseTitle: "あ・い・う・え・お",
        description: "Kenali 5 bunyi vokal utama dalam bahasa Jepang.",
        xpReward: 30,
        estimatedMinutes: 3,
        introNote: "Semua bunyi di bahasa Jepang berbasis 5 vokal ini: あ (a), い (i), う (u), え (e), お (o). Pelafalannya pendek dan jelas seperti bahasa Indonesia!",
        questions: [
          {
            id: "h1-q1",
            type: "mcq",
            prompt: "Bagaimana cara membaca huruf Hiragana ini?",
            japanese: "あ",
            audioText: "あ",
            options: ["a", "i", "u", "o"],
            answer: "a",
            explanation: "あ dibaca 'a', seperti pada kata あめ (ame = hujan/permen).",
          },
          {
            id: "h1-q2",
            type: "mcq",
            prompt: "Dengarkan audio lalu pilih huruf yang tepat!",
            audioText: "い",
            hint: "Dua garis lengkung sejajar",
            options: ["あ", "い", "う", "え"],
            answer: "い",
            explanation: "い dibaca 'i', seperti pada kata いぬ (inu = anjing).",
          },
          {
            id: "h1-q3",
            type: "match",
            prompt: "Cocokkan huruf Hiragana dengan cara bacanya!",
            pairs: [
              { left: "あ", right: "a", audioText: "あ" },
              { left: "い", right: "i", audioText: "い" },
              { left: "う", right: "u", audioText: "う" },
              { left: "え", right: "e", audioText: "え" },
              { left: "お", right: "o", audioText: "お" },
            ],
            explanation: "Hebat! Kelima vokal Hiragana (a, i, u, e, o) adalah kunci semua suku kata berikutnya.",
          },
          {
            id: "h1-q4",
            type: "mcq",
            prompt: "Kata あお (ao) berarti 'biru'. Huruf manakah yang dibaca 'o'?",
            japanese: "あお",
            audioText: "あお",
            options: ["あ", "お", "う", "え"],
            answer: "お",
            explanation: "あ = a, お = o. Jadi あお dibaca 'ao' (biru).",
          },
          {
            id: "h1-q5",
            type: "build",
            prompt: "Susun huruf Hiragana untuk kata 'いえ' (ie = rumah)",
            meaning: "rumah (ie)",
            audioText: "いえ",
            tokens: ["あ", "い", "え", "お"],
            correctTokens: ["い", "え"],
            explanation: "い (i) + え (e) = いえ (ie), yang berarti rumah!",
          },
        ],
      },
      {
        id: "hira-2-k-s",
        unitId: "unit-1-hiragana",
        title: "Baris K & S",
        japaneseTitle: "か行・さ行",
        description: "Belajar か き く け こ dan さ し す せ そ.",
        xpReward: 35,
        estimatedMinutes: 4,
        introNote: "Perhatikan huruf し: dalam bahasa Jepang, baris S+i dibaca 'shi' (bukan 'si').",
        questions: [
          {
            id: "h2-q1",
            type: "mcq",
            prompt: "Huruf manakah yang dibaca 'ka'?",
            audioText: "か",
            options: ["か", "き", "さ", "く"],
            answer: "か",
            explanation: "か dibaca 'ka', seperti pada kata かさ (kasa = payung).",
          },
          {
            id: "h2-q2",
            type: "mcq",
            prompt: "Bagaimana cara membaca kata ini?",
            japanese: "すし",
            audioText: "すし",
            options: ["sushi", "saka", "kasa", "kushi"],
            answer: "sushi",
            explanation: "す (su) + し (shi) = すし (sushi)!",
          },
          {
            id: "h2-q3",
            type: "match",
            prompt: "Cocokkan huruf baris K & S dengan romajinya!",
            pairs: [
              { left: "き", right: "ki", audioText: "き" },
              { left: "く", right: "ku", audioText: "く" },
              { left: "さ", right: "sa", audioText: "さ" },
              { left: "し", right: "shi", audioText: "し" },
              { left: "そ", right: "so", audioText: "そ" },
            ],
            explanation: "Mantap! Ingat bedanya き (dua garis melintang) dan さ (satu garis melintang).",
          },
          {
            id: "h2-q4",
            type: "build",
            prompt: "Susun kata 'かさ' (kasa = payung)",
            meaning: "payung (kasa)",
            audioText: "かさ",
            tokens: ["か", "き", "さ", "す"],
            correctTokens: ["か", "さ"],
            explanation: "か (ka) + さ (sa) = かさ (kasa = payung).",
          },
        ],
      },
      {
        id: "hira-3-t-n",
        unitId: "unit-1-hiragana",
        title: "Baris T, N & Dakuten",
        japaneseTitle: "た行・な行・濁点",
        description: "Kenali baris T, N, dan tanda petik dua (゛) yang mengubah bunyi.",
        xpReward: 40,
        estimatedMinutes: 4,
        introNote: "Tanda dakuten (゛) mengubah bunyi: か (ka) → が (ga), さ (sa) → ざ (za), た (ta) → だ (da).",
        questions: [
          {
            id: "h3-q1",
            type: "mcq",
            prompt: "Bagaimana cara membaca huruf ini?",
            japanese: "ち",
            audioText: "ち",
            options: ["ti", "chi", "tsu", "ta"],
            answer: "chi",
            explanation: "Baris T+i dibaca 'chi' (ち), dan T+u dibaca 'tsu' (つ).",
          },
          {
            id: "h3-q2",
            type: "mcq",
            prompt: "Jika か (ka) diberi tanda dakuten (゛) menjadi が, bunyinya adalah...",
            japanese: "が",
            audioText: "が",
            options: ["ga", "za", "da", "ba"],
            answer: "ga",
            explanation: "Dakuten pada baris K mengubah bunyi K menjadi G: が (ga), ぎ (gi), ぐ (gu), げ (ge), ご (go).",
          },
          {
            id: "h3-q3",
            type: "match",
            prompt: "Cocokkan kata Hiragana dasar ini dengan artinya!",
            pairs: [
              { left: "ねこ", right: "kucing (neko)", audioText: "ねこ" },
              { left: "いぬ", right: "anjing (inu)", audioText: "いぬ" },
              { left: "つき", right: "bulan (tsuki)", audioText: "つき" },
              { left: "なつ", right: "musim panas (natsu)", audioText: "なつ" },
            ],
            explanation: "Keren! Kamu sudah bisa membaca kata-kata asli bahasa Jepang!",
          },
          {
            id: "h3-q4",
            type: "build",
            prompt: "Susun kata 'ねこ' (neko = kucing)",
            meaning: "kucing (neko)",
            audioText: "ねこ",
            tokens: ["な", "ね", "こ", "の"],
            correctTokens: ["ね", "こ"],
            explanation: "ね (ne) + こ (ko) = ねこ (neko = kucing).",
          },
        ],
      },
    ],
  },
  {
    id: "unit-2-katakana",
    order: 2,
    title: "Unit 2: Katakana & Kata Serapan",
    japaneseTitle: "カタカナ",
    subtitle: "Digunakan untuk kata serapan asing, nama negara, dan menu kafe.",
    accentColor: "from-amber-500 to-orange-600",
    badgeIcon: "ア",
    lessons: [
      {
        id: "kata-1-vowels-k",
        unitId: "unit-2-katakana",
        title: "Vokal & Baris K Katakana",
        japaneseTitle: "ア行・カ行",
        description: "Bentuk tegas & bersudut untuk membaca kata serapan modern.",
        xpReward: 35,
        estimatedMinutes: 4,
        introNote: "Katakana punya bunyi persis sama dengan Hiragana, hanya bentuknya lebih bersudut. Tanda 'ー' berarti vokal dipanjangkan!",
        questions: [
          {
            id: "k1-q1",
            type: "mcq",
            prompt: "Apa arti dari kata Katakana ini?",
            japanese: "コーヒー",
            audioText: "コーヒー",
            options: ["Kopi (coffee)", "Kue (cake)", "Kamera", "Es krim"],
            answer: "Kopi (coffee)",
            explanation: "コ (ko) + ー + ヒ (hi) + ー = kōhī (kopi)!",
          },
          {
            id: "k1-q2",
            type: "match",
            prompt: "Cocokkan huruf Katakana dengan bunyinya!",
            pairs: [
              { left: "ア", right: "a", audioText: "ア" },
              { left: "イ", right: "i", audioText: "イ" },
              { left: "カ", right: "ka", audioText: "カ" },
              { left: "ケ", right: "ke", audioText: "ケ" },
              { left: "コ", right: "ko", audioText: "コ" },
            ],
            explanation: "Bagus sekali! Katakana sangat sering muncul di menu makanan dan papan jalan di Jepang.",
          },
          {
            id: "k1-q3",
            type: "mcq",
            prompt: "Bagaimana cara membaca kata 'ケーキ'?",
            japanese: "ケーキ",
            audioText: "ケーキ",
            options: ["kēki (kue)", "kōhī (kopi)", "kī (kunci)", "kaku"],
            answer: "kēki (kue)",
            explanation: "ケ (ke) + ー (panjang) + キ (ki) = kēki (cake / kue).",
          },
          {
            id: "k1-q4",
            type: "build",
            prompt: "Susun kata 'アイス' (aisu = es krim)",
            meaning: "es krim (ice)",
            audioText: "アイス",
            tokens: ["ア", "イ", "ウ", "ス"],
            correctTokens: ["ア", "イ", "ス"],
            explanation: "ア (a) + イ (i) + ス (su) = アイス (aisu = es krim).",
          },
        ],
      },
      {
        id: "kata-2-loanwords",
        unitId: "unit-2-katakana",
        title: "Menu & Benda Sehari-hari",
        japaneseTitle: "カタカナ語",
        description: "Baca kata serapan populer: ramen, kamera, televisi, hotel.",
        xpReward: 40,
        estimatedMinutes: 4,
        introNote: "Hati-hati dengan pasangan mirip: シ (shi) titiknya vertikal, sedangkan ツ (tsu) titiknya horizontal!",
        questions: [
          {
            id: "k2-q1",
            type: "mcq",
            prompt: "Manakah huruf Katakana yang dibaca 'shi'?",
            audioText: "シ",
            options: ["シ", "ツ", "ソ", "ン"],
            answer: "シ",
            explanation: "シ (shi) punya dua goresan pendek yang tersusun ke bawah (vertikal), seperti wajah tersenyum melihat ke atas.",
          },
          {
            id: "k2-q2",
            type: "match",
            prompt: "Cocokkan kata Katakana dengan artinya!",
            pairs: [
              { left: "ラーメン", right: "Ramen", audioText: "ラーメン" },
              { left: "カメラ", right: "Kamera", audioText: "カメラ" },
              { left: "テレビ", right: "Televisi", audioText: "テレビ" },
              { left: "ホテル", right: "Hotel", audioText: "ホテル" },
            ],
            explanation: "Luar biasa! Kamu sudah bisa membaca berbagai kata serapan di Jepang.",
          },
          {
            id: "k2-q3",
            type: "build",
            prompt: "Susun kata 'カメラ' (kamera)",
            meaning: "kamera",
            audioText: "カメラ",
            tokens: ["カ", "メ", "ラ", "ロ"],
            correctTokens: ["カ", "メ", "ラ"],
            explanation: "カ (ka) + メ (me) + ラ (ra) = カメラ (kamera).",
          },
        ],
      },
    ],
  },
  {
    id: "unit-3-vocab-n5",
    order: 3,
    title: "Unit 3: Kosakata Dasar N5",
    japaneseTitle: "基本語彙",
    subtitle: "Salam harian, angka, makanan, dan kata kerja paling sering dipakai.",
    accentColor: "from-emerald-500 to-teal-600",
    badgeIcon: "語",
    lessons: [
      {
        id: "vocab-1-greetings",
        unitId: "unit-3-vocab-n5",
        title: "Salam & Ungkapan Sopan",
        japaneseTitle: "あいさつ",
        description: "Sapaan pagi, siang, terima kasih, dan permisi.",
        xpReward: 40,
        estimatedMinutes: 4,
        introNote: "Budaya Jepang sangat menghargai sopan santun. Akhiran 'ございます' (gozaimasu) membuat salam menjadi sopan.",
        questions: [
          {
            id: "v1-q1",
            type: "mcq",
            prompt: "Apa arti dari 'おはようございます'?",
            japanese: "おはようございます",
            audioText: "おはようございます",
            options: ["Selamat pagi (sopan)", "Selamat malam", "Sampai jumpa", "Terima kasih"],
            answer: "Selamat pagi (sopan)",
            explanation: "おはようございます (ohayō gozaimasu) dipakai untuk menyapa di pagi hari secara sopan.",
          },
          {
            id: "v1-q2",
            type: "mcq",
            prompt: "Saat ingin bertanya jalan atau memanggil pelayan, kamu bilang...",
            audioText: "すみません",
            options: ["すみません (sumimasen)", "おやすみ (oyasumi)", "さようなら (sayōnara)", "ただいま (tadaima)"],
            answer: "すみません (sumimasen)",
            explanation: "すみません (sumimasen) berarti 'permisi' atau 'maaf', kata paling berguna saat ke Jepang.",
          },
          {
            id: "v1-q3",
            type: "match",
            prompt: "Cocokkan salam Jepang dengan artinya!",
            pairs: [
              { left: "こんにちは", right: "Halo / Selamat siang", audioText: "こんにちは" },
              { left: "こんばんは", right: "Selamat malam", audioText: "こんばんは" },
              { left: "ありがとう", right: "Terima kasih", audioText: "ありがとう" },
              { left: "はじめまして", right: "Salam kenal", audioText: "はじめまして" },
            ],
            explanation: "Keren! Sekarang kamu siap menyapa orang Jepang kapan saja.",
          },
        ],
      },
      {
        id: "vocab-2-daily",
        unitId: "unit-3-vocab-n5",
        title: "Makanan, Minuman & Aktivitas",
        japaneseTitle: "まいにちのことば",
        description: "Kata benda & kata kerja esensial untuk percakapan sehari-hari.",
        xpReward: 45,
        estimatedMinutes: 4,
        introNote: "Kata kerja dasar sering berakhiran '-u' (bentuk kamus) seperti たべる (makan) dan のむ (minum).",
        questions: [
          {
            id: "v2-q1",
            type: "mcq",
            prompt: "Dengarkan audio! Apa arti kata ini?",
            japanese: "みず",
            audioText: "みず",
            options: ["Air", "Teh hijau", "Nasi", "Susu"],
            answer: "Air",
            explanation: "みず (mizu) = air. Kalau teh hijau adalah おちゃ (ocha).",
          },
          {
            id: "v2-q2",
            type: "match",
            prompt: "Cocokkan kosakata N5 dengan artinya!",
            pairs: [
              { left: "たべる", right: "Makan (taberu)", audioText: "たべる" },
              { left: "のむ", right: "Minum (nomu)", audioText: "のむ" },
              { left: "おいしい", right: "Enak (oishii)", audioText: "おいしい" },
              { left: "ともだち", right: "Teman (tomodachi)", audioText: "ともだち" },
            ],
            explanation: "Mantap! Keempat kata ini akan langsung kita pakai untuk membuat kalimat di Unit 4.",
          },
          {
            id: "v2-q3",
            type: "mcq",
            prompt: "Bagaimana cara bilang 'Enak!' saat mencoba ramen?",
            audioText: "おいしいです",
            options: ["おいしいです (oishii desu)", "あついです (atsui desu)", "たかいです (takai desu)", "おおきいです (ōkii desu)"],
            answer: "おいしいです (oishii desu)",
            explanation: "おいしいです (oishii desu) = Enak! Menambahkan です membuatnya sopan.",
          },
        ],
      },
    ],
  },
  {
    id: "unit-4-grammar-n5",
    order: 4,
    title: "Unit 4: Pola Kalimat & Partikel N5",
    japaneseTitle: "N5 文法",
    subtitle: "Susun kalimat alami dengan partikel は, を, の, dan bentuk sopan です/ます.",
    accentColor: "from-indigo-500 to-violet-600",
    badgeIcon: "文",
    lessons: [
      {
        id: "gram-1-wa-desu",
        unitId: "unit-4-grammar-n5",
        title: "Pola A は B です & Pertanyaan か",
        japaneseTitle: "AはBです・か",
        description: "Perkenalan diri dan membuat kalimat tanya sederhana.",
        xpReward: 50,
        estimatedMinutes: 5,
        introNote: "Huruf は saat menjadi partikel topik dibaca 'wa' (bukan 'ha')! Tambahkan か di akhir kalimat untuk menjadikannya pertanyaan.",
        questions: [
          {
            id: "g1-q1",
            type: "mcq",
            prompt: "Dalam kalimat 'わたし は がくせい です', partikel は dibaca...",
            japanese: "わたしはがくせいです。",
            audioText: "わたしはがくせいです。",
            options: ["wa", "ha", "wo", "ga"],
            answer: "wa",
            explanation: "Sebagai partikel penanda topik, は selalu dibaca 'wa'. Artinya: 'Saya adalah pelajar.'",
          },
          {
            id: "g1-q2",
            type: "build",
            prompt: "Susun kalimat: 'Saya adalah pelajar.'",
            meaning: "Watashi wa gakusei desu.",
            audioText: "わたしはがくせいです",
            tokens: ["わたし", "は", "がくせい", "です", "か"],
            correctTokens: ["わたし", "は", "がくせい", "です"],
            explanation: "Struktur dasar bahasa Jepang: [Topik] は [Keterangan] です.",
          },
          {
            id: "g1-q3",
            type: "mcq",
            prompt: "Partikel apa yang ditaruh di akhir kalimat untuk membuatnya menjadi pertanyaan?",
            japanese: "これはなんですか。",
            audioText: "これはなんですか。",
            options: ["か (ka)", "の (no)", "を (o)", "に (ni)"],
            answer: "か (ka)",
            explanation: "Cukup tambahkan か di akhir kalimat です! これはなんですか = 'Ini apa?'",
          },
        ],
      },
      {
        id: "gram-2-particles",
        unitId: "unit-4-grammar-n5",
        title: "Partikel Objek を & Bentuk ます",
        japaneseTitle: "を・〜ます",
        description: "Mengungkapkan aktivitas: makan sushi, minum air, belajar bahasa Jepang.",
        xpReward: 55,
        estimatedMinutes: 5,
        introNote: "Dalam bahasa Jepang, kata kerja selalu berada di AKHIR kalimat! Contoh: [Objek] を [Kata Kerja-ます].",
        questions: [
          {
            id: "g2-q1",
            type: "mcq",
            prompt: "Pilih partikel yang tepat: すし (___) たべます。(Saya makan sushi.)",
            japanese: "すし ___ たべます。",
            audioText: "すしをたべます。",
            options: ["を", "は", "の", "か"],
            answer: "を",
            explanation: "Partikel を (dibaca 'o') menandai objek langsung dari kata kerja たべます (makan).",
          },
          {
            id: "g2-q2",
            type: "build",
            prompt: "Susun kalimat: 'Saya minum air.'",
            meaning: "Mizu o nomimasu.",
            audioText: "みずをのみます",
            tokens: ["みず", "を", "のみます", "は", "たべます"],
            correctTokens: ["みず", "を", "のみます"],
            explanation: "みず (air) + を (objek) + のみます (minum, bentuk sopan dari のむ).",
          },
          {
            id: "g2-q3",
            type: "build",
            prompt: "Susun kalimat: 'Buku saya' (watashi no hon)",
            meaning: "Buku milik saya",
            audioText: "わたしのほん",
            tokens: ["わたし", "の", "ほん", "を"],
            correctTokens: ["わたし", "の", "ほん"],
            explanation: "Partikel の menghubungkan kepemilikan: わたしのほん = buku milik saya.",
          },
        ],
      },
    ],
  },
  {
    id: "unit-5-kanji-n5",
    order: 5,
    title: "Unit 5: Kanji Dasar N5",
    japaneseTitle: "基本漢字",
    subtitle: "Kenali Kanji paling fundamental: angka, alam, waktu, dan manusia.",
    accentColor: "from-red-600 to-rose-700",
    badgeIcon: "漢",
    lessons: [
      {
        id: "kanji-1-numbers-nature",
        unitId: "unit-5-kanji-n5",
        title: "Kanji Angka & Alam",
        japaneseTitle: "一・二・三・日・月・山・川",
        description: "Kanji piktograf yang bentuknya mirip benda aslinya!",
        xpReward: 55,
        estimatedMinutes: 5,
        introNote: "Banyak Kanji dasar berasal dari gambar nyata: 山 terlihat seperti 3 puncak gunung, 川 seperti 3 aliran sungai!",
        questions: [
          {
            id: "kj1-q1",
            type: "mcq",
            prompt: "Apa arti dari Kanji ini?",
            japanese: "山",
            audioText: "やま",
            options: ["Gunung (yama)", "Sungai (kawa)", "Bulan (tsuki)", "Matahari (hi)"],
            answer: "Gunung (yama)",
            explanation: "山 dibaca やま (yama) atau サン (san), seperti pada 富士山 (Fujisan = Gunung Fuji).",
          },
          {
            id: "kj1-q2",
            type: "match",
            prompt: "Cocokkan Kanji alam ini dengan artinya!",
            pairs: [
              { left: "日", right: "Matahari / Hari", audioText: "ひ" },
              { left: "月", right: "Bulan", audioText: "つき" },
              { left: "山", right: "Gunung", audioText: "やま" },
              { left: "川", right: "Sungai", audioText: "かわ" },
            ],
            explanation: "Hebat! Kanji 日 + 本 = 日本 (Nihon = Jepang, Negeri Matahari Terbit).",
          },
          {
            id: "kj1-q3",
            type: "mcq",
            prompt: "Gabungan Kanji '日本人' (にほんじん) berarti...",
            japanese: "日本人",
            audioText: "にほんじん",
            options: ["Orang Jepang", "Bahasa Jepang", "Gunung di Jepang", "Sekolah Jepang"],
            answer: "Orang Jepang",
            explanation: "日本 (Jepang) + 人 (orang, dibaca 'jin') = 日本人 (Orang Jepang)!",
          },
          {
            id: "kj1-q4",
            type: "build",
            prompt: "Susun Kanji untuk 'Universitas' (大学 = besar + belajar)",
            meaning: "Daigaku (Universitas)",
            audioText: "だいがく",
            tokens: ["大", "小", "学", "山"],
            correctTokens: ["大", "学"],
            explanation: "大 (besar) + 学 (belajar) = 大学 (daigaku = universitas)!",
          },
        ],
      },
    ],
  },
];

export const ALL_LESSONS: Lesson[] = CURRICULUM.flatMap((u) => u.lessons);

export function getLessonById(lessonId: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === lessonId);
}

export function getUnitById(unitId: string): Unit | undefined {
  return CURRICULUM.find((u) => u.id === unitId);
}
