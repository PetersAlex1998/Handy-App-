-- Einmalig ausführen: private Tabelle für den Reiter „Fit“.
-- Jede Zeile gehört genau einer angemeldeten Person; andere können sie weder lesen noch ändern.
create table public.fit (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  id text not null,
  data jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);
alter table public.fit enable row level security;
revoke all on public.fit from anon;
grant select, insert, update, delete on public.fit to authenticated;
create policy "nur eigene Zeilen" on public.fit
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create index fit_user_updated on public.fit (user_id, updated_at);
create trigger fit_touch before insert or update on public.fit
  for each row execute function public.touch();
