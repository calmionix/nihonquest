export interface KanaChar {
  char: string;
  romaji: string;
  row: string;
  col: number; // 0=a, 1=i, 2=u, 3=e, 4=o
  hint: string;
  exampleWord: string;
  exampleReading: string;
  exampleMeaning: string;
}

export const HIRAGANA_BASIC: KanaChar[] = [
  // Vokal (A-row)
  { char: "あ", romaji: "a", row: "a", col: 0, hint: "Seperti huruf 'a' dengan lengkungan di tengah", exampleWord: "あめ", exampleReading: "ame", exampleMeaning: "hujan / permen" },
  { char: "い", romaji: "i", row: "a", col: 1, hint: "Dua garis lengkung sejajar seperti dua ikan koi", exampleWord: "いぬ", exampleReading: "inu", exampleMeaning: "anjing" },
  { char: "う", romaji: "u", row: "a", col: 2, hint: "Seperti telinga yang melengkung ke bawah", exampleWord: "うみ", exampleReading: "umi", exampleMeaning: "laut" },
  { char: "え", romaji: "e", row: "a", col: 3, hint: "Seperti burung eksotis dengan jambul di atas", exampleWord: "えき", exampleReading: "eki", exampleMeaning: "stasiun" },
  { char: "お", romaji: "o", row: "a", col: 4, hint: "Seperti pemain golf memukul bola ('o' di kanan)", exampleWord: "おちゃ", exampleReading: "ocha", exampleMeaning: "teh hijau" },
  // K-row
  { char: "か", romaji: "ka", row: "k", col: 0, hint: "Seperti pisau memotong kue (ka-t)", exampleWord: "かさ", exampleReading: "kasa", exampleMeaning: "payung" },
  { char: "き", romaji: "ki", row: "k", col: 1, hint: "Seperti bentuk kunci (key)", exampleWord: "き", exampleReading: "ki", exampleMeaning: "pohon" },
  { char: "く", romaji: "ku", row: "k", col: 2, hint: "Seperti paruh burung kukuk yang terbuka", exampleWord: "くつ", exampleReading: "kutsu", exampleMeaning: "sepatu" },
  { char: "け", romaji: "ke", row: "k", col: 3, hint: "Seperti tong kayu (keg)", exampleWord: "けさ", exampleReading: "kesa", exampleMeaning: "pagi ini" },
  { char: "こ", romaji: "ko", row: "k", col: 4, hint: "Dua garis sejajar seperti dua koin", exampleWord: "こども", exampleReading: "kodomo", exampleMeaning: "anak-anak" },
  // S-row
  { char: "さ", romaji: "sa", row: "s", col: 0, hint: "Mirip き tapi hanya satu garis melintang", exampleWord: "さくら", exampleReading: "sakura", exampleMeaning: "bunga sakura" },
  { char: "し", romaji: "shi", row: "s", col: 1, hint: "Seperti kail pancing (fi-shi-ng)", exampleWord: "しろ", exampleReading: "shiro", exampleMeaning: "putih / kastil" },
  { char: "す", romaji: "su", row: "s", col: 2, hint: "Seperti ayunan (swing) yang melingkar", exampleWord: "すし", exampleReading: "sushi", exampleMeaning: "sushi" },
  { char: "せ", romaji: "se", row: "s", col: 3, hint: "Seperti kursi tempat duduk (se-at)", exampleWord: "せんせい", exampleReading: "sensei", exampleMeaning: "guru" },
  { char: "そ", romaji: "so", row: "s", col: 4, hint: "Garis zig-zag seperti jahitan (so-w)", exampleWord: "そら", exampleReading: "sora", exampleMeaning: "langit" },
  // T-row
  { char: "た", romaji: "ta", row: "t", col: 0, hint: "Terlihat seperti huruf 't' dan 'a' berdampingan", exampleWord: "たべる", exampleReading: "taberu", exampleMeaning: "makan" },
  { char: "ち", romaji: "chi", row: "t", col: 1, hint: "Mirip angka 5 (cheers!)", exampleWord: "ちず", exampleReading: "chizu", exampleMeaning: "peta" },
  { char: "つ", romaji: "tsu", row: "t", col: 2, hint: "Seperti ombak besar (tsu-nami)", exampleWord: "つき", exampleReading: "tsuki", exampleMeaning: "bulan" },
  { char: "て", romaji: "te", row: "t", col: 3, hint: "Seperti telapak tangan (te = tangan)", exampleWord: "てがみ", exampleReading: "tegami", exampleMeaning: "surat" },
  { char: "と", romaji: "to", row: "t", col: 4, hint: "Seperti jari kaki dengan duri (to-e)", exampleWord: "ともだち", exampleReading: "tomodachi", exampleMeaning: "teman" },
  // N-row
  { char: "な", romaji: "na", row: "n", col: 0, hint: "Tanda silang + simpul pita (knot)", exampleWord: "なつ", exampleReading: "natsu", exampleMeaning: "musim panas" },
  { char: "に", romaji: "ni", row: "n", col: 1, hint: "Seperti lutut (knee) dengan dua garis", exampleWord: "にほん", exampleReading: "nihon", exampleMeaning: "Jepang" },
  { char: "ぬ", romaji: "nu", row: "n", col: 2, hint: "Berbelit seperti mie (nu-dles)", exampleWord: "ぬの", exampleReading: "nuno", exampleMeaning: "kain" },
  { char: "ね", romaji: "ne", row: "n", col: 3, hint: "Ekor kucing melingkar (ne-ko)", exampleWord: "ねこ", exampleReading: "neko", exampleMeaning: "kucing" },
  { char: "の", romaji: "no", row: "n", col: 4, hint: "Seperti tanda larangan 'NO'", exampleWord: "のむ", exampleReading: "nomu", exampleMeaning: "minum" },
  // H-row
  { char: "は", romaji: "ha", row: "h", col: 0, hint: "Garis tegak + huruf H melingkar", exampleWord: "はな", exampleReading: "hana", exampleMeaning: "bunga / hidung" },
  { char: "ひ", romaji: "hi", row: "h", col: 1, hint: "Seperti senyum lebar 'hihi'", exampleWord: "ひと", exampleReading: "hito", exampleMeaning: "orang" },
  { char: "ふ", romaji: "fu", row: "h", col: 2, hint: "Seperti siluet Gunung Fuji", exampleWord: "ふゆ", exampleReading: "fuyu", exampleMeaning: "musim dingin" },
  { char: "へ", romaji: "he", row: "h", col: 3, hint: "Seperti puncak bukit / atap", exampleWord: "へや", exampleReading: "heya", exampleMeaning: "kamar" },
  { char: "ほ", romaji: "ho", row: "h", col: 4, hint: "Mirip は tapi punya dua garis atap", exampleWord: "ほん", exampleReading: "hon", exampleMeaning: "buku" },
  // M-row
  { char: "ま", romaji: "ma", row: "m", col: 0, hint: "Dua garis horizontal + simpul di bawah", exampleWord: "まち", exampleReading: "machi", exampleMeaning: "kota" },
  { char: "み", romaji: "mi", row: "m", col: 1, hint: "Seperti angka 21", exampleWord: "みず", exampleReading: "mizu", exampleMeaning: "air" },
  { char: "む", romaji: "mu", row: "m", col: 2, hint: "Seperti wajah sapi bersuara 'muu'", exampleWord: "むし", exampleReading: "mushi", exampleMeaning: "serangga" },
  { char: "め", romaji: "me", row: "m", col: 3, hint: "Mirip ぬ tanpa simpul akhir (me = mata)", exampleWord: "め", exampleReading: "me", exampleMeaning: "mata" },
  { char: "も", romaji: "mo", row: "m", col: 4, hint: "Kail pancing menangkap lebih banyak (mo-re)", exampleWord: "もり", exampleReading: "mori", exampleMeaning: "hutan" },
  // Y-row
  { char: "や", romaji: "ya", row: "y", col: 0, hint: "Seperti kepala yak bertanduk", exampleWord: "やま", exampleReading: "yama", exampleMeaning: "gunung" },
  { char: "ゆ", romaji: "yu", row: "y", col: 2, hint: "Seperti ikan berenang di air panas (yu)", exampleWord: "ゆき", exampleReading: "yuki", exampleMeaning: "salju" },
  { char: "よ", romaji: "yo", row: "y", col: 4, hint: "Seperti mainan yoyo menggantung", exampleWord: "よる", exampleReading: "yoru", exampleMeaning: "malam" },
  // R-row
  { char: "ら", romaji: "ra", row: "r", col: 0, hint: "Seperti kelinci (ra-bbit) duduk", exampleWord: "らいねん", exampleReading: "rainen", exampleMeaning: "tahun depan" },
  { char: "り", romaji: "ri", row: "r", col: 1, hint: "Dua batang alang-alang (re-eds)", exampleWord: "りんご", exampleReading: "ringo", exampleMeaning: "apel" },
  { char: "る", romaji: "ru", row: "r", col: 2, hint: "Seperti angka 3 dengan simpul (ru-by)", exampleWord: "るす", exampleReading: "rusu", exampleMeaning: "tidak di rumah" },
  { char: "れ", romaji: "re", row: "r", col: 3, hint: "Mirip ね tapi ekornya terangkat bebas", exampleWord: "れきし", exampleReading: "rekishi", exampleMeaning: "sejarah" },
  { char: "ろ", romaji: "ro", row: "r", col: 4, hint: "Seperti angka 3 tanpa simpul (ro-ad)", exampleWord: "ろく", exampleReading: "roku", exampleMeaning: "enam (6)" },
  // W-row & N
  { char: "わ", romaji: "wa", row: "w", col: 0, hint: "Seperti angsa putih di air (wa-ter)", exampleWord: "わたし", exampleReading: "watashi", exampleMeaning: "saya" },
  { char: "を", romaji: "wo", row: "w", col: 4, hint: "Partikel objek 'o', seperti orang melompat", exampleWord: "みずをのむ", exampleReading: "mizu o nomu", exampleMeaning: "minum air" },
  { char: "ん", romaji: "n", row: "n2", col: 0, hint: "Persis seperti huruf 'n' miring", exampleWord: "にほん", exampleReading: "nihon", exampleMeaning: "Jepang" },
];

export const KATAKANA_BASIC: KanaChar[] = [
  // A-row
  { char: "ア", romaji: "a", row: "a", col: 0, hint: "Seperti kapak (a-xe)", exampleWord: "アイス", exampleReading: "aisu", exampleMeaning: "es krim" },
  { char: "イ", romaji: "i", row: "a", col: 1, hint: "Seperti elang (ea-gle) bertengger", exampleWord: "インドネシア", exampleReading: "indoneshia", exampleMeaning: "Indonesia" },
  { char: "ウ", romaji: "u", row: "a", col: 2, hint: "Versi tegas bersudut dari hiragana う", exampleWord: "ウール", exampleReading: "ūru", exampleMeaning: "wol" },
  { char: "エ", romaji: "e", row: "a", col: 3, hint: "Seperti pintu lift (e-levator)", exampleWord: "エアコン", exampleReading: "eakon", exampleMeaning: "AC" },
  { char: "オ", romaji: "o", row: "a", col: 4, hint: "Seperti penyanyi opera mengangkat tangan", exampleWord: "オレンジ", exampleReading: "orenji", exampleMeaning: "jeruk" },
  // K-row
  { char: "カ", romaji: "ka", row: "k", col: 0, hint: "Versi tajam dari hiragana か", exampleWord: "カメラ", exampleReading: "kamera", exampleMeaning: "kamera" },
  { char: "キ", romaji: "ki", row: "k", col: 1, hint: "Bagian atas dari hiragana き (key)", exampleWord: "キロ", exampleReading: "kiro", exampleMeaning: "kilo" },
  { char: "ク", romaji: "ku", row: "k", col: 2, hint: "Seperti paruh burung yang tajam", exampleWord: "クラス", exampleReading: "kurasu", exampleMeaning: "kelas" },
  { char: "ケ", romaji: "ke", row: "k", col: 3, hint: "Seperti huruf K yang miring", exampleWord: "ケーキ", exampleReading: "kēki", exampleMeaning: "kue" },
  { char: "コ", romaji: "ko", row: "k", col: 4, hint: "Dua sudut tajam (co-rner)", exampleWord: "コーヒー", exampleReading: "kōhī", exampleMeaning: "kopi" },
  // S-row
  { char: "サ", romaji: "sa", row: "s", col: 0, hint: "Seperti ikan salmon melompat pagar", exampleWord: "サラダ", exampleReading: "sarada", exampleMeaning: "salad" },
  { char: "シ", romaji: "shi", row: "s", col: 1, hint: "Wajah tersenyum melihat ke atas (dua titik vertikal)", exampleWord: "シャツ", exampleReading: "shatsu", exampleMeaning: "kemeja" },
  { char: "ス", romaji: "su", row: "s", col: 2, hint: "Seperti orang meluncur cepat (su-per)", exampleWord: "スポーツ", exampleReading: "supōtsu", exampleMeaning: "olahraga" },
  { char: "セ", romaji: "se", row: "s", col: 3, hint: "Versi tegas dari hiragana せ", exampleWord: "セーター", exampleReading: "sētā", exampleMeaning: "sweater" },
  { char: "ソ", romaji: "so", row: "s", col: 4, hint: "Satu titik + garis turun dari atas", exampleWord: "ソファ", exampleReading: "sofa", exampleMeaning: "sofa" },
  // T-row
  { char: "タ", romaji: "ta", row: "t", col: 0, hint: "Seperti tablet dengan garis di tengah", exampleWord: "タクシー", exampleReading: "takushī", exampleMeaning: "taksi" },
  { char: "チ", romaji: "chi", row: "t", col: 1, hint: "Seperti pemandu sorak (chee-rleader)", exampleWord: "チーズ", exampleReading: "chīzu", exampleMeaning: "keju" },
  { char: "ツ", romaji: "tsu", row: "t", col: 2, hint: "Dua titik sejajar di atas, garis turun ke bawah", exampleWord: "ツアー", exampleReading: "tsuā", exampleMeaning: "tur wisata" },
  { char: "テ", romaji: "te", row: "t", col: 3, hint: "Seperti tiang telepon (te-lephone)", exampleWord: "テレビ", exampleReading: "terebi", exampleMeaning: "televisi" },
  { char: "ト", romaji: "to", row: "t", col: 4, hint: "Seperti tiang totem (to-tem)", exampleWord: "トマト", exampleReading: "tomato", exampleMeaning: "tomat" },
  // N-row
  { char: "ナ", romaji: "na", row: "n", col: 0, hint: "Seperti pisau (k-ni-fe) melengkung", exampleWord: "ナイフ", exampleReading: "naifu", exampleMeaning: "pisau" },
  { char: "ニ", romaji: "ni", row: "n", col: 1, hint: "Dua garis tegas seperti angka 2 (ni)", exampleWord: "ニュース", exampleReading: "nyūsu", exampleMeaning: "berita" },
  { char: "ヌ", romaji: "nu", row: "n", col: 2, hint: "Sumpit mengambil mie (nu-dles)", exampleWord: "ヌードル", exampleReading: "nūdoru", exampleMeaning: "mie" },
  { char: "ネ", romaji: "ne", row: "n", col: 3, hint: "Seperti sarang burung di dahan (ne-st)", exampleWord: "ネクタイ", exampleReading: "nekutai", exampleMeaning: "dasi" },
  { char: "ノ", romaji: "no", row: "n", col: 4, hint: "Satu garis miring sederhana", exampleWord: "ノート", exampleReading: "nōto", exampleMeaning: "buku catatan" },
  // H-row
  { char: "ハ", romaji: "ha", row: "h", col: 0, hint: "Seperti atap rumah (ha-ouse)", exampleWord: "ハンバーガー", exampleReading: "hanbāgā", exampleMeaning: "hamburger" },
  { char: "ヒ", romaji: "hi", row: "h", col: 1, hint: "Seperti tumit sepatu (hee-l)", exampleWord: "ヒント", exampleReading: "hinto", exampleMeaning: "petunjuk" },
  { char: "フ", romaji: "fu", row: "h", col: 2, hint: "Satu sudut melengkung ke bawah", exampleWord: "フルーツ", exampleReading: "furūtsu", exampleMeaning: "buah-buahan" },
  { char: "ヘ", romaji: "he", row: "h", col: 3, hint: "Sama persis dengan hiragana へ", exampleWord: "ヘルメット", exampleReading: "herumetto", exampleMeaning: "helm" },
  { char: "ホ", romaji: "ho", row: "h", col: 4, hint: "Seperti salib suci (ho-ly)", exampleWord: "ホテル", exampleReading: "hoteru", exampleMeaning: "hotel" },
  // M-row
  { char: "マ", romaji: "ma", row: "m", col: 0, hint: "Seperti topeng (ma-sk) bersudut", exampleWord: "マンガ", exampleReading: "manga", exampleMeaning: "komik Jepang" },
  { char: "ミ", romaji: "mi", row: "m", col: 1, hint: "Tiga garis seperti misil meluncur", exampleWord: "ミルク", exampleReading: "miruku", exampleMeaning: "susu" },
  { char: "ム", romaji: "mu", row: "m", col: 2, hint: "Segitiga terbuka seperti tanduk sapi", exampleWord: "ムード", exampleReading: "mūdo", exampleMeaning: "suasana hati" },
  { char: "メ", romaji: "me", row: "m", col: 3, hint: "Tanda silang seperti bekas luka", exampleWord: "メニュー", exampleReading: "menyū", exampleMeaning: "menu" },
  { char: "モ", romaji: "mo", row: "m", col: 4, hint: "Versi tegas dari hiragana も", exampleWord: "モニター", exampleReading: "monitā", exampleMeaning: "monitor" },
  // Y-row
  { char: "ヤ", romaji: "ya", row: "y", col: 0, hint: "Versi bersudut dari hiragana や", exampleWord: "ヤクルト", exampleReading: "yakuruto", exampleMeaning: "Yakult" },
  { char: "ユ", romaji: "yu", row: "y", col: 2, hint: "Seperti angka 1 di atas garis datar", exampleWord: "ユニフォーム", exampleReading: "yunifōmu", exampleMeaning: "seragam" },
  { char: "ヨ", romaji: "yo", row: "y", col: 4, hint: "Seperti huruf E terbalik", exampleWord: "ヨーグルト", exampleReading: "yōguruto", exampleMeaning: "yogurt" },
  // R-row
  { char: "ラ", romaji: "ra", row: "r", col: 0, hint: "Seperti mangkuk ramen di atas meja", exampleWord: "ラーメン", exampleReading: "rāmen", exampleMeaning: "ramen" },
  { char: "リ", romaji: "ri", row: "r", col: 1, hint: "Sama seperti hiragana り tapi lebih lurus", exampleWord: "リズム", exampleReading: "rizumu", exampleMeaning: "ritme" },
  { char: "ル", romaji: "ru", row: "r", col: 2, hint: "Dua kaki yang melangkah (ru-n)", exampleWord: "ルール", exampleReading: "rūru", exampleMeaning: "aturan" },
  { char: "レ", romaji: "re", row: "r", col: 3, hint: "Seperti pisau cukur (ra-zor) / centang", exampleWord: "レストラン", exampleReading: "resutoran", exampleMeaning: "restoran" },
  { char: "ロ", romaji: "ro", row: "r", col: 4, hint: "Kotak persegi seperti robot (ro-bot)", exampleWord: "ロボット", exampleReading: "robotto", exampleMeaning: "robot" },
  // W-row & N
  { char: "ワ", romaji: "wa", row: "w", col: 0, hint: "Seperti gelas anggur (wi-ne / wa)", exampleWord: "ワイン", exampleReading: "wain", exampleMeaning: "anggur" },
  { char: "ヲ", romaji: "wo", row: "w", col: 4, hint: "Jarang dipakai, versi katakana dari を", exampleWord: "ヲタク", exampleReading: "otaku", exampleMeaning: "otaku" },
  { char: "ン", romaji: "n", row: "n2", col: 0, hint: "Satu titik + garis naik dari bawah (lawan ソ)", exampleWord: "パン", exampleReading: "pan", exampleMeaning: "roti" },
];

export const KANA_ROW_LABELS: { key: string; label: string }[] = [
  { key: "a", label: "Vokal" },
  { key: "k", label: "K" },
  { key: "s", label: "S" },
  { key: "t", label: "T" },
  { key: "n", label: "N" },
  { key: "h", label: "H" },
  { key: "m", label: "M" },
  { key: "y", label: "Y" },
  { key: "r", label: "R" },
  { key: "w", label: "W" },
  { key: "n2", label: "N" },
];
