-- Flavia Quiz: zusätzliche Absicherung der Rangliste.
-- Nach setup.sql einmal im Supabase "SQL Editor" ausführen. Kann gefahrlos mehrfach laufen.

-- 1) Plausibilität: Nach jeder Antwort wartet das Quiz 2,2 Sekunden.
--    Wer x Punkte hat, war also mindestens x * 2 Sekunden im Quiz.
alter table public.leaderboard drop constraint if exists leaderboard_plausible_time;
alter table public.leaderboard add constraint leaderboard_plausible_time
  check (duration_ms >= score * 2000);

-- 2) Namen: keine Links, keine Steuerzeichen, keine spitzen Klammern.
alter table public.leaderboard drop constraint if exists leaderboard_clean_name;
alter table public.leaderboard add constraint leaderboard_clean_name
  check (
    name !~* '(https?://|www\.|\.(com|de|at|net|org|io)\M)'
    and name !~ '[<>[:cntrl:]]'
  );

-- 3) Spam-Bremse: höchstens 30 Einträge pro Minute insgesamt
--    und derselbe Name höchstens einmal alle 30 Sekunden.
create or replace function public.leaderboard_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (select count(*) from public.leaderboard
      where created_at > now() - interval '1 minute') >= 30 then
    raise exception 'Zu viele Einträge, bitte kurz warten.' using errcode = 'P0001';
  end if;

  if exists (select 1 from public.leaderboard
             where lower(btrim(name)) = lower(btrim(new.name))
               and created_at > now() - interval '30 seconds') then
    raise exception 'Dieser Name wurde gerade erst eingetragen.' using errcode = 'P0001';
  end if;

  -- Zeitstempel immer vom Server, nie vom Browser
  new.created_at := now();
  return new;
end;
$$;

revoke all on function public.leaderboard_rate_limit() from public, anon, authenticated;

drop trigger if exists leaderboard_rate_limit on public.leaderboard;
create trigger leaderboard_rate_limit
  before insert on public.leaderboard
  for each row execute function public.leaderboard_rate_limit();

-- 4) Browser dürfen nur diese Spalten setzen (id und created_at vergibt der Server).
revoke insert on public.leaderboard from anon, authenticated;
grant insert (name, score, total, duration_ms) on public.leaderboard to anon, authenticated;
