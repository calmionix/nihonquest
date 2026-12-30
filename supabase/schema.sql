-- ============================================================
-- NihonQuest — Skema Database PostgreSQL untuk Supabase
-- Salin seluruh isi file ini ke Supabase Dashboard > SQL Editor > Run
-- ============================================================

-- 1. Tabel Profil & Progres Gamifikasi Utama
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Pelajar NihonQuest',
  xp integer not null default 0,
  level integer not null default 1,
  streak_count integer not null default 0,
  last_active_date date,
  active_dates text[] not null default '{}',
  daily_xp_goal integer not null default 50,
  daily_xp_today integer not null default 0,
  daily_xp_date date,
  written_chars_count integer not null default 0,
  srs_reviews_count integer not null default 0,
  theme text not null default 'light',
  updated_at timestamptz not null default now()
);

-- 2. Tabel Progres Pelajaran (Lesson Progress)
create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  completed boolean not null default false,
  best_score integer not null default 0,
  attempts integer not null default 0,
  completed_at timestamptz,
  unique (user_id, lesson_id)
);

-- 3. Tabel Kartu Flashcard SRS (SM-2)
create table if not exists public.srs_cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  card_id text not null,
  ease_factor double precision not null default 2.5,
  interval_days integer not null default 0,
  repetitions integer not null default 0,
  next_review_at timestamptz not null default now(),
  unique (user_id, card_id)
);

-- 4. Tabel Daily Quests Harian
create table if not exists public.daily_quests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  quest_date date not null,
  quest_key text not null,
  progress integer not null default 0,
  target integer not null default 1,
  claimed boolean not null default false,
  unique (user_id, quest_date, quest_key)
);

-- 5. Tabel Badge / Achievement yang Terbuka
create table if not exists public.user_badges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  badge_id text not null,
  unlocked_at timestamptz not null default now(),
  unique (user_id, badge_id)
);

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================
alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.srs_cards enable row level security;
alter table public.daily_quests enable row level security;
alter table public.user_badges enable row level security;

-- Policies untuk profiles
create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can insert own profile"
  on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Policies untuk lesson_progress
create policy "Users can manage own lesson_progress"
  on public.lesson_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Policies untuk srs_cards
create policy "Users can manage own srs_cards"
  on public.srs_cards for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Policies untuk daily_quests
create policy "Users can manage own daily_quests"
  on public.daily_quests for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Policies untuk user_badges
create policy "Users can manage own user_badges"
  on public.user_badges for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============================================================
-- Trigger: Otomatis buat baris profil saat user baru mendaftar
-- ============================================================
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1), 'Pelajar NihonQuest')
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
