-- =====================================================================
-- 허슬두 덕아웃 (Dugout) — 유저별 3D 곰돌이 커스텀 프로필 (seats.hustledoo.kr 연동!)
-- =====================================================================

create table if not exists public.dugout_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  edition text not null default 'home' check (edition in ('home', 'away', 'kim63')),
  fur_tone text not null default 'original',
  accessory text not null default 'baseball',
  jersey_number text not null default '31',
  nickname text not null default '잠실먹산곰',
  bio text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.dugout_profiles enable row level security;

-- 누구나 좌석 구경할 때 주인의 3D 곰돌이를 볼 수 있도록 공개 읽기 허용
drop policy if exists "public read dugout_profiles" on public.dugout_profiles;
create policy "public read dugout_profiles"
  on public.dugout_profiles for select
  using (true);

-- 본인 계정만 생성/수정 가능
drop policy if exists "owner upsert dugout_profiles" on public.dugout_profiles;
create policy "owner upsert dugout_profiles"
  on public.dugout_profiles for insert
  with check (auth.uid() = user_id);

drop policy if exists "owner update dugout_profiles" on public.dugout_profiles;
create policy "owner update dugout_profiles"
  on public.dugout_profiles for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
