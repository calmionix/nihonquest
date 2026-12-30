export interface RankInfo {
  name: string;
  kanji: string;
  minLevel: number;
  titleId: string;
  description: string;
  badgeStyle: string;
}

export const RANKS: RankInfo[] = [
  {
    name: "Minarai",
    kanji: "見習い",
    minLevel: 1,
    titleId: "Murid Baru",
    description: "Memulai langkah pertama mengenal aksara dan bunyi Jepang.",
    badgeStyle: "bg-[#f3ede3] dark:bg-[#232936] text-[#1a1d24] dark:text-[#f4efe6] border-[#d8cec0] dark:border-[#384152]",
  },
  {
    name: "Deshi",
    kanji: "弟子",
    minLevel: 3,
    titleId: "Pengikut Dojo",
    description: "Akrab dengan huruf Kana dan salam sehari-hari.",
    badgeStyle: "bg-[#ebf4ef] dark:bg-[#173026] text-[#276749] dark:text-[#6ee7b7] border-[#b7dcc8] dark:border-[#245340]",
  },
  {
    name: "Ronin",
    kanji: "浪人",
    minLevel: 6,
    titleId: "Pengelana Bahasa",
    description: "Mampu membaca kata umum dan menyusun kalimat dasar.",
    badgeStyle: "bg-[#fef5e7] dark:bg-[#332412] text-[#92400e] dark:text-[#fbbf24] border-[#f3d49b] dark:border-[#5c3e1b]",
  },
  {
    name: "Samurai",
    kanji: "侍",
    minLevel: 10,
    titleId: "Pejuang N5",
    description: "Berlatih rutin tiap hari, paham partikel dan kosakata N5.",
    badgeStyle: "bg-[#fceaea] dark:bg-[#381a1d] text-[#a82525] dark:text-[#fca5a5] border-[#f2c2c2] dark:border-[#632b30]",
  },
  {
    name: "Daimyo",
    kanji: "大名",
    minLevel: 15,
    titleId: "Penguasa Kana & Kanji",
    description: "Menguasai fondasi N5 dengan percaya diri.",
    badgeStyle: "bg-[#fceaea] dark:bg-[#381a1d] text-[#c83232] dark:text-[#f87171] border-[#e8a3a3] dark:border-[#7a2e35]",
  },
  {
    name: "Shogun",
    kanji: "将軍",
    minLevel: 20,
    titleId: "Master Fondasi",
    description: "Siap menghadapi JLPT N5 dan melangkah ke tingkat berikutnya.",
    badgeStyle: "bg-[#c83232] text-white border-[#a82525]",
  },
];

export function calculateLevelFromXp(xp: number): {
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
} {
  let level = 1;
  let remaining = Math.max(0, xp);
  let needed = 100;

  while (remaining >= needed) {
    remaining -= needed;
    level += 1;
    needed = 100 + (level - 1) * 50;
  }

  return {
    level,
    currentLevelXp: remaining,
    nextLevelXp: needed,
    progressPercent: Math.min(100, Math.round((remaining / needed) * 100)),
  };
}

export function getRankForLevel(level: number): RankInfo {
  let matched = RANKS[0];
  for (const rank of RANKS) {
    if (level >= rank.minLevel) {
      matched = rank;
    }
  }
  return matched;
}

export interface DailyQuestDefinition {
  key: "earn_xp" | "complete_lesson" | "practice_review";
  title: string;
  description: string;
  target: number;
  rewardXp: number;
  iconKey: "xp" | "lesson" | "practice";
}

export const DAILY_QUEST_TEMPLATES: DailyQuestDefinition[] = [
  {
    key: "earn_xp",
    title: "Kumpulkan 50 XP",
    description: "Raih minimal 50 XP dari pelajaran, flashcard, atau dojo menulis hari ini.",
    target: 50,
    rewardXp: 20,
    iconKey: "xp",
  },
  {
    key: "complete_lesson",
    title: "Tuntaskan 1 Pelajaran",
    description: "Selesaikan minimal 1 pelajaran interaktif di jalur N5.",
    target: 1,
    rewardXp: 25,
    iconKey: "lesson",
  },
  {
    key: "practice_review",
    title: "Latihan Memori atau Menulis",
    description: "Review 5 kartu Flashcard SRS atau tulis 5 huruf di Dojo Menulis.",
    target: 5,
    rewardXp: 20,
    iconKey: "practice",
  },
];

export interface BadgeDefinition {
  id: string;
  title: string;
  japaneseTitle: string;
  description: string;
  sealChar: string;
  category: "milestone" | "streak" | "mastery";
}

export const BADGES: BadgeDefinition[] = [
  {
    id: "first_step",
    title: "Langkah Pertama",
    japaneseTitle: "第一歩",
    description: "Menyelesaikan pelajaran pertamamu di NihonQuest.",
    sealChar: "歩",
    category: "milestone",
  },
  {
    id: "hiragana_hero",
    title: "Penakluk Hiragana",
    japaneseTitle: "ひらがな達人",
    description: "Menyelesaikan seluruh pelajaran di Unit 1: Hiragana.",
    sealChar: "あ",
    category: "mastery",
  },
  {
    id: "katakana_knight",
    title: "Ksatria Katakana",
    japaneseTitle: "カタカナ騎士",
    description: "Menyelesaikan seluruh pelajaran di Unit 2: Katakana.",
    sealChar: "ア",
    category: "mastery",
  },
  {
    id: "streak_3",
    title: "Api 3 Hari",
    japaneseTitle: "三日連続",
    description: "Menjaga streak belajar selama 3 hari berturut-turut.",
    sealChar: "三",
    category: "streak",
  },
  {
    id: "streak_7",
    title: "Semangat Seminggu",
    japaneseTitle: "七日連続",
    description: "Menjaga streak belajar selama 7 hari penuh tanpa putus.",
    sealChar: "七",
    category: "streak",
  },
  {
    id: "calligrapher",
    title: "Penulis Tekun",
    japaneseTitle: "書道家",
    description: "Berlatih menulis minimal 5 huruf di Dojo Menulis.",
    sealChar: "書",
    category: "milestone",
  },
  {
    id: "srs_master",
    title: "Ahli Memori SRS",
    japaneseTitle: "記憶の達人",
    description: "Menyelesaikan minimal 10 kali review kartu Flashcard SRS.",
    sealChar: "記",
    category: "milestone",
  },
  {
    id: "n5_challenger",
    title: "Pejuang JLPT N5",
    japaneseTitle: "N5挑戦者",
    description: "Mencapai Level 5 atau mengumpulkan minimal 700 total XP.",
    sealChar: "剣",
    category: "mastery",
  },
];
