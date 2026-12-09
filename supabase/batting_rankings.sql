-- =====================================================================
-- 허슬두 3D 타석 게임 — 주간 홈런 비거리 랭킹 테이블
-- =====================================================================

create table if not exists public.batting_rankings (
  id uuid primary key default gen_random_uuid(),
  nickname text not null check (char_length(trim(nickname)) between 1 and 20),
  best_distance integer not null check (best_distance between 50 and 250),
  best_streak integer not null default 0 check (best_streak between 0 and 99),
  created_at timestamptz not null default now()
);

alter table public.batting_rankings enable row level security;

drop policy if exists "public read batting_rankings" on public.batting_rankings;
create policy "public read batting_rankings"
  on public.batting_rankings for select
  using (true);

drop policy if exists "public insert batting_rankings" on public.batting_rankings;
create policy "public insert batting_rankings"
  on public.batting_rankings for insert
  with check (char_length(trim(nickname)) between 1 and 20 and best_distance between 50 and 250);
