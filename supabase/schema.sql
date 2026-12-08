-- BEARS.OS (HUSTLEDOO.KR) Supabase 확장 스키마
-- 1) 전국 실시간 기도 카운터  2) 일반 팬 제보함(맛집/좌석/밈)  3) 잠실 1루 실시간 한줄 라운지

create table if not exists public.bears_counters (
  id text primary key,
  count bigint not null default 31982,
  updated_at timestamptz not null default now()
);

insert into public.bears_counters (id, count)
values ('subin_pray', 31982)
on conflict (id) do nothing;

alter table public.bears_counters enable row level security;

create policy "Anyone can read bears_counters"
  on public.bears_counters for select using (true);

create or replace function public.increment_bears_counter(counter_id text, step int default 1)
returns bigint
language plpgsql
security definer
as $$
declare
  new_count bigint;
begin
  update public.bears_counters
  set count = count + greatest(1, least(step, 10)),
      updated_at = now()
  where id = counter_id
  returning count into new_count;

  return coalesce(new_count, 31982);
end;
$$;

grant execute on function public.increment_bears_counter(text, int) to anon, authenticated;

-- 2) 일반인 팬 제보함 (운영진 승인 후 노출)
create table if not exists public.fan_submissions (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('meoksan', 'seat', 'meme', 'tip')),
  nickname text not null,
  title text not null,
  detail text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.fan_submissions enable row level security;

create policy "Anyone can submit fan tips"
  on public.fan_submissions for insert with check (true);

create policy "Anyone can read approved fan tips"
  on public.fan_submissions for select using (status = 'approved');

-- 3) 잠실 1루 실시간 한줄 라운지 (로그인 유저 참여)
create table if not exists public.lounge_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  nickname text not null,
  badge text not null default '두린이',
  message text not null check (char_length(message) <= 140),
  created_at timestamptz not null default now()
);

alter table public.lounge_messages enable row level security;

create policy "Anyone can read lounge messages"
  on public.lounge_messages for select using (true);

create policy "Authenticated users can post lounge messages"
  on public.lounge_messages for insert to authenticated with check (auth.uid() = user_id);
