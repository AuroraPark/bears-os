-- =====================================================================
-- 허슬두 덕아웃 (Dugout) — 잠실 1루 실시간 방명록 테이블
-- =====================================================================

create table if not exists public.dugout_guestbook (
  id uuid primary key default gen_random_uuid(),
  nickname text not null check (char_length(trim(nickname)) between 1 and 24),
  edition text not null default 'home' check (edition in ('home', 'away', 'kim63')),
  jersey_number text not null default '31',
  message text not null check (char_length(trim(message)) between 1 and 120),
  created_at timestamptz not null default now()
);

alter table public.dugout_guestbook enable row level security;

drop policy if exists "public read dugout_guestbook" on public.dugout_guestbook;
create policy "public read dugout_guestbook"
  on public.dugout_guestbook for select
  using (true);

drop policy if exists "public insert dugout_guestbook" on public.dugout_guestbook;
create policy "public insert dugout_guestbook"
  on public.dugout_guestbook for insert
  with check (char_length(trim(message)) between 1 and 120);

-- Realtime 구독 활성화 (이미 추가돼 있으면 무시)
do $$
begin
  alter publication supabase_realtime add table public.dugout_guestbook;
exception when duplicate_object then
  null;
end $$;
