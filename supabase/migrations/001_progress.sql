begin;
create table public.civil_progress (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  edition text not null check (edition in ('civil-starter-9','civil-archive-9')),
  revision integer not null default 1 check (revision > 0),
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 2000000),
  updated_at timestamptz not null default now(),
  primary key (user_id, edition)
);
alter table public.civil_progress enable row level security;
revoke all on public.civil_progress from anon, authenticated, public;
grant select, insert, update(data, revision, updated_at), delete on public.civil_progress to authenticated;
create policy "Own progress only" on public.civil_progress for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
commit;
