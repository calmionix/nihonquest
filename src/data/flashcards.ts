export interface FlashcardItem {
  id: string;
  deck: "hiragana" | "katakana" | "vocab" | "kanji";
  front: string;
  reading: string;
  meaning: string;
  example?: string;
  exampleMeaning?: string;
  note?: string;
}

export const FLASHCARDS: FlashcardItem[] = [
  // Hiragana highlights
  { id: "fc-h-a", deck: "hiragana", front: "あ", reading: "a", meaning: "Huruf Hiragana 'a'", example: "あめ (ame)", exampleMeaning: "hujan / permen" },
  { id: "fc-h-i", deck: "hiragana", front: "い", reading: "i", meaning: "Huruf Hiragana 'i'", example: "いぬ (inu)", exampleMeaning: "anjing" },
  { id: "fc-h-u", deck: "hiragana", front: "う", reading: "u", meaning: "Huruf Hiragana 'u'", example: "うみ (umi)", exampleMeaning: "laut" },
  { id: "fc-h-ka", deck: "hiragana", front: "か", reading: "ka", meaning: "Huruf Hiragana 'ka'", example: "かさ (kasa)", exampleMeaning: "payung" },
  { id: "fc-h-sa", deck: "hiragana", front: "さ", reading: "sa", meaning: "Huruf Hiragana 'sa'", example: "さくら (sakura)", exampleMeaning: "bunga sakura" },
  { id: "fc-h-shi", deck: "hiragana", front: "し", reading: "shi", meaning: "Huruf Hiragana 'shi'", example: "すし (sushi)", exampleMeaning: "sushi" },
  { id: "fc-h-ta", deck: "hiragana", front: "た", reading: "ta", meaning: "Huruf Hiragana 'ta'", example: "たべる (taberu)", exampleMeaning: "makan" },
  { id: "fc-h-ne", deck: "hiragana", front: "ね", reading: "ne", meaning: "Huruf Hiragana 'ne'", example: "ねこ (neko)", exampleMeaning: "kucing" },

  // Katakana highlights
  { id: "fc-k-a", deck: "katakana", front: "ア", reading: "a", meaning: "Huruf Katakana 'a'", example: "アイス (aisu)", exampleMeaning: "es krim" },
  { id: "fc-k-ka", deck: "katakana", front: "カ", reading: "ka", meaning: "Huruf Katakana 'ka'", example: "カメラ (kamera)", exampleMeaning: "kamera" },
  { id: "fc-k-ko", deck: "katakana", front: "コ", reading: "ko", meaning: "Huruf Katakana 'ko'", example: "コーヒー (kōhī)", exampleMeaning: "kopi" },
  { id: "fc-k-shi", deck: "katakana", front: "シ", reading: "shi", meaning: "Huruf Katakana 'shi'", example: "シャツ (shatsu)", exampleMeaning: "kemeja", note: "Bedakan dengan ツ (tsu): titik シ tersusun vertikal." },
  { id: "fc-k-tsu", deck: "katakana", front: "ツ", reading: "tsu", meaning: "Huruf Katakana 'tsu'", example: "ツアー (tsuā)", exampleMeaning: "tur wisata", note: "Titik ツ sejajar horizontal di atas." },
  { id: "fc-k-te", deck: "katakana", front: "テ", reading: "te", meaning: "Huruf Katakana 'te'", example: "テレビ (terebi)", exampleMeaning: "televisi" },
  { id: "fc-k-ra", deck: "katakana", front: "ラ", reading: "ra", meaning: "Huruf Katakana 'ra'", example: "ラーメン (rāmen)", exampleMeaning: "ramen" },

  // Kosakata Dasar N5
  { id: "fc-v-ohayou", deck: "vocab", front: "おはようございます", reading: "ohayō gozaimasu", meaning: "Selamat pagi (sopan)", example: "せんせい、おはようございます。", exampleMeaning: "Selamat pagi, Guru." },
  { id: "fc-v-arigatou", deck: "vocab", front: "ありがとうございます", reading: "arigatō gozaimasu", meaning: "Terima kasih (sopan)", example: "ほんとうにありがとうございます。", exampleMeaning: "Terima kasih banyak." },
  { id: "fc-v-sumimasen", deck: "vocab", front: "すみません", reading: "sumimasen", meaning: "Permisi / Maaf", example: "すみません、えきはどこですか。", exampleMeaning: "Permisi, stasiun di mana?" },
  { id: "fc-v-mizu", deck: "vocab", front: "みず", reading: "mizu", meaning: "Air", example: "みずをください。", exampleMeaning: "Tolong berikan saya air." },
  { id: "fc-v-taberu", deck: "vocab", front: "たべる", reading: "taberu", meaning: "Makan", example: "すしをたべます。", exampleMeaning: "Saya makan sushi." },
  { id: "fc-v-nomu", deck: "vocab", front: "のむ", reading: "nomu", meaning: "Minum", example: "おちゃをのみます。", exampleMeaning: "Saya minum teh hijau." },
  { id: "fc-v-tomodachi", deck: "vocab", front: "ともだち", reading: "tomodachi", meaning: "Teman", example: "ともだちとはなします。", exampleMeaning: "Berbicara dengan teman." },
  { id: "fc-v-oishii", deck: "vocab", front: "おいしい", reading: "oishii", meaning: "Enak / Lezat", example: "このラーメンはおいしいです。", exampleMeaning: "Ramen ini enak." },
  { id: "fc-v-kyou", deck: "vocab", front: "きょう", reading: "kyō", meaning: "Hari ini", example: "きょうはあついです。", exampleMeaning: "Hari ini panas." },
  { id: "fc-v-ashita", deck: "vocab", front: "あした", reading: "ashita", meaning: "Besok", example: "あしたべんきょうします。", exampleMeaning: "Besok saya akan belajar." },

  // Kanji Dasar N5
  { id: "fc-kj-ichi", deck: "kanji", front: "一", reading: "イチ (ichi) / ひと(つ)", meaning: "Satu (1)", example: "一月 (いちがつ)", exampleMeaning: "Januari" },
  { id: "fc-kj-ni", deck: "kanji", front: "二", reading: "ニ (ni) / ふた(つ)", meaning: "Dua (2)", example: "二人 (ふたり)", exampleMeaning: "Dua orang" },
  { id: "fc-kj-san", deck: "kanji", front: "三", reading: "サン (san) / みっ(つ)", meaning: "Tiga (3)", example: "三日 (みっか)", exampleMeaning: "Tanggal 3 / 3 hari" },
  { id: "fc-kj-hi", deck: "kanji", front: "日", reading: "ニチ (nichi) / ひ (hi)", meaning: "Matahari / Hari", example: "日本 (にほん)", exampleMeaning: "Jepang (Negeri Matahari Terbit)" },
  { id: "fc-kj-tsuki", deck: "kanji", front: "月", reading: "ゲツ (getsu) / つき (tsuki)", meaning: "Bulan", example: "月曜日 (げつようび)", exampleMeaning: "Hari Senin" },
  { id: "fc-kj-yama", deck: "kanji", front: "山", reading: "サン (san) / やま (yama)", meaning: "Gunung", example: "富士山 (ふじさん)", exampleMeaning: "Gunung Fuji" },
  { id: "fc-kj-kawa", deck: "kanji", front: "川", reading: "セン (sen) / かわ (kawa)", meaning: "Sungai", example: "山川 (やまかわ)", exampleMeaning: "Gunung dan sungai" },
  { id: "fc-kj-hito", deck: "kanji", front: "人", reading: "ジン (jin) / ひと (hito)", meaning: "Orang / Manusia", example: "日本人 (にほんじん)", exampleMeaning: "Orang Jepang" },
  { id: "fc-kj-ookii", deck: "kanji", front: "大", reading: "ダイ (dai) / おお(きい)", meaning: "Besar", example: "大学 (だいがく)", exampleMeaning: "Universitas" },
  { id: "fc-kj-chiisai", deck: "kanji", front: "小", reading: "ショウ (shō) / ちい(さい)", meaning: "Kecil", example: "小学校 (しょうがっこう)", exampleMeaning: "Sekolah Dasar" },
];

export const WRITING_KANJI_PRACTICE = FLASHCARDS.filter((c) => c.deck === "kanji").map((c) => ({
  char: c.front,
  romaji: c.reading,
  hint: `Arti: ${c.meaning}`,
  exampleWord: c.example ?? c.front,
  exampleReading: c.reading,
  exampleMeaning: c.exampleMeaning ?? c.meaning,
}));
