-- BEARS.OS 전국 실시간 정수빈 재계약 기도 카운터 스키마 (Supabase SQL Editor에 그대로 붙여넣기!)

create table if not exists public.bears_counters (
  id text primary key,
  count bigint not null default 31982,
  updated_at timestamptz not null default now()
);

insert into public.bears_counters (id, count)
values ('subin_pray', 31982)
on conflict (id) do nothing;

-- 누구나 읽고 안전하게 +1만 할 수 있도록 RLS 설정
alter table public.bears_counters enable row level security;

create policy "Anyone can read bears_counters"
  on public.bears_counters for select
  using (true);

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
