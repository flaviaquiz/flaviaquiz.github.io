-- Flavia Quiz: Tabelle für die gemeinsame Rangliste.
-- In Supabase unter "SQL Editor" einfügen und auf "Run" klicken.

create table if not exists public.leaderboard (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 24),
  score smallint not null check (score between 0 and 20),
  total smallint not null default 20 check (total = 20),
  duration_ms integer not null check (duration_ms between 0 and 86400000),
  created_at timestamptz not null default now()
);

alter table public.leaderboard enable row level security;

-- Jede Person darf die Rangliste lesen und einen Versuch eintragen,
-- aber nichts ändern oder löschen.
drop policy if exists "Rangliste lesen" on public.leaderboard;
create policy "Rangliste lesen" on public.leaderboard
  for select to anon, authenticated using (true);

drop policy if exists "Versuch eintragen" on public.leaderboard;
create policy "Versuch eintragen" on public.leaderboard
  for insert to anon, authenticated with check (true);

grant select, insert on public.leaderboard to anon, authenticated;
