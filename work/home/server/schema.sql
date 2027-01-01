-- Accounts for 꼬꼬네 집 꾸미기, for a Supabase project. Paste all of it into the SQL editor and run it once; running it again is safe.
-- One parent account keeps one house and the study record. The house is kept as json, not jsonb, so that it comes back exactly as it was sent. Nobody can read or change another account's rows.

create table if not exists public.homes (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data json not null check (json_typeof(data) = 'object' and octet_length(data::text) < 800000),
  rev bigint not null default 1,
  device text not null default '' check (length(device) <= 40),
  updated_at timestamptz not null default now()
);
-- Which page saved the house. An older page does not know newer furniture and would throw it away.
alter table public.homes add column if not exists edition integer not null default 0;
create table if not exists public.journal (
  user_id uuid not null references auth.users (id) on delete cascade,
  k text not null check (length(k) between 3 and 120),
  v jsonb not null check (octet_length(v::text) < 20000),
  at timestamptz not null default now(),
  primary key (user_id, k)
);
create index if not exists journal_by_time on public.journal (user_id, at, k);

alter table public.homes enable row level security;
alter table public.journal enable row level security;
drop policy if exists "own house" on public.homes;
create policy "own house" on public.homes for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "own journal" on public.journal;
create policy "own journal" on public.journal for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
revoke all on public.homes, public.journal from anon, authenticated;
grant select, insert, update on public.homes, public.journal to authenticated;

-- The house as it is now. Without p_full only the number of the last save comes back.
create or replace function public.open_home(p_full boolean default true) returns json
language sql stable security invoker set search_path = '' as $$
  select json_build_object('rev', rev, 'device', device, 'at', updated_at, 'edition', edition, 'data', case when p_full then data end)
  from public.homes where user_id = (select auth.uid())
$$;

-- Saves only when the device had seen the latest house (p_rev) and its page is not older than the one that saved it (p_edition). Otherwise nothing changes and the newer save is named.
-- Pages from before editions send no p_edition and count as 0. A house without one star gives way to any page.
drop function if exists public.save_home(json, bigint, text);
create or replace function public.save_home(p_data json, p_rev bigint, p_device text default '', p_edition integer default 0) returns json
language plpgsql security invoker set search_path = '' as $$
declare me uuid := auth.uid(); n bigint; h public.homes;
begin
  if me is null then raise exception 'sign in first' using errcode = '42501'; end if;
  if p_rev = 0 then
    insert into public.homes (user_id, data, device, edition) values (me, p_data, left(p_device, 40), p_edition) on conflict (user_id) do nothing returning rev into n;
  else
    update public.homes set data = p_data, rev = rev + 1, device = left(p_device, 40), updated_at = now(), edition = p_edition
    where user_id = me and rev = p_rev and (edition <= p_edition or coalesce(data ->> 'xp', '0') = '0') returning rev into n;
  end if;
  if n is not null then return json_build_object('ok', true, 'rev', n); end if;
  select * into h from public.homes where user_id = me;
  return json_build_object('ok', false, 'rev', coalesce(h.rev, 0), 'device', h.device, 'at', h.updated_at, 'edition', coalesce(h.edition, 0));
end $$;

-- Answers a child gave, one row each: [["a:…", {…}], …]. A finished answer is never replaced by an unfinished one.
create or replace function public.save_journal(p_rows jsonb) returns integer
language plpgsql security invoker set search_path = '' as $$
declare me uuid := auth.uid(); n integer;
begin
  if me is null then raise exception 'sign in first' using errcode = '42501'; end if;
  if jsonb_array_length(p_rows) > 300 then raise exception 'too many rows' using errcode = '22023'; end if;
  if (select count(*) from public.journal where user_id = me) > 30000 then return 0; end if;
  insert into public.journal as j (user_id, k, v) select distinct on (r ->> 0) me, r ->> 0, r -> 1 from jsonb_array_elements(p_rows) r
  on conflict (user_id, k) do update set v = excluded.v, at = now()
  where j.v is distinct from excluded.v and not (coalesce(j.v ->> 'done', '0') <> '0' and coalesce(excluded.v ->> 'done', '0') = '0');
  get diagnostics n = row_count; return n;
end $$;

create or replace function public.open_journal(p_at timestamptz default '-infinity', p_k text default '') returns jsonb
language sql stable security invoker set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_array(k, v, at) order by at, k), '[]') from (
    select k, v, at from public.journal where user_id = (select auth.uid()) and (at, k) > (p_at, p_k) order by at, k limit 500) q
$$;

-- Leaving: the account, the house and the record all go at once.
create or replace function public.delete_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sign in first' using errcode = '42501'; end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke execute on function public.open_home(boolean), public.save_home(json, bigint, text, integer), public.save_journal(jsonb), public.open_journal(timestamptz, text), public.delete_account() from public, anon;
grant execute on function public.open_home(boolean), public.save_home(json, bigint, text, integer), public.save_journal(jsonb), public.open_journal(timestamptz, text), public.delete_account() to authenticated;
