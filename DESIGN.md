# DESIGN.md: NihonQuest Visual Direction

## Design Read
Reading this as: Personal Japanese JLPT N5 learning web app for a self-taught beginner, in a warm Japanese editorial-paper (*Washi & Hanko*) visual language, dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

## Identity Motif
- **Hanko Stamp Seal (判子):** Vermilion square seal stamps (`日`, `あ`, `ア`, `語`, `文`, `漢`) with crisp inner borders used to anchor navigation brand, unit headers, and mastery badges.
- **Ruled Study Notebook:** Warm washi paper surfaces separated by crisp hairline borders (`1px solid`) and structured whitespace instead of heavy drop shadows or dot grids.

## Color Palette (Strict 2 Core + 1 Accent + Semantic Status)
- **Core Surface (Washi / Sumi):** `#FAF6F0` (light bg), `#FFFFFF` (light card), `#12151C` (dark bg), `#1B202B` (dark card).
- **Core Ink:** `#1A1D24` (light primary text), `#525866` (light muted text, >= 4.5:1), `#F4EFE6` (dark primary text), `#A3AAB8` (dark muted text, >= 4.5:1).
- **Primary Brand Accent (Shu-iro / Torii Vermilion):** `#C83232` (light, 5.4:1 with white), `#E55353` (dark).
- **Completion Accent (Matcha):** `#276749` (light), `#34D399` (dark) for completed lessons, correct answers, and claimed quests.
- **Streak / XP Semantic Accent (Kitsune Amber):** `#B45309` (light), `#F59E0B` (dark).

## Typography
- **Display & Large Japanese:** `Shippori Mincho` (Japanese editorial serif) to give Kana, Kanji, and major headings unmistakable Japanese print character.
- **Japanese Body & Furigana:** `Noto Sans JP` for high-legibility quiz choices and flashcards.
- **Indonesian UI & Body:** `Plus Jakarta Sans` for clean, warm readability at 16px base and 1.5 line-height.

## Radius & Elevation Rules
- Cards & panels: `rounded-xl` (12px) with hairline borders, no floating glow.
- Buttons & inputs: `rounded-lg` (8px) with minimum 44px touch height on interactive controls.
- Hanko seals & compact status chips: `rounded-md` (6px), never all-pill layouts.
- Motion: Context-aware transitions (150-220ms ease-out) with full `prefers-reduced-motion: reduce` support.
