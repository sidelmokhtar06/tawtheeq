-- =====================================================================
-- TAWTHEEQ / توثيق — Supabase schema
-- Paste the whole file into Supabase > SQL Editor > Run (or apply it
-- as a migration). Safe to run on a fresh project.
--
-- What it does, in one line each:
--   deals              one row per sealed file/text (fingerprint only, never the file)
--   deal_secrets       the confirm token per deal, invisible to the browser
--   verification_logs  every verification attempt (feeds the Tamper Challenge wall)
--   triggers           server time, hash chain, and "LOCKED rows can't change"
--   RLS                the browser can only READ; every write goes through 4 functions
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

-- ---------------------------------------------------------------------
-- 1. Tables
-- ---------------------------------------------------------------------
create table if not exists public.deals (
  id                      uuid primary key default gen_random_uuid(),
  seq                     bigint generated always as identity unique,  -- insertion order for the chain
  short_code              text not null unique,                 -- TWQ-7K2P, shown to people
  kind                    text not null default 'recu'
                            check (kind in ('recu', 'remise', 'pari', 'texte')),
  title                   text check (char_length(title) <= 120),
  sha256_hash             text not null check (sha256_hash ~ '^[0-9a-f]{64}$'),
  status                  text not null default 'AWAITING_COUNTERPARTY'
                            check (status in ('AWAITING_COUNTERPARTY', 'LOCKED', 'EXPIRED')),
  counterparty_joined_at  timestamptz,
  locked_at               timestamptz,
  expires_at              timestamptz not null,
  created_at              timestamptz not null default now(),   -- server clock, never the phone
  prev_hash               text,
  chain_hash              text
);

create table if not exists public.deal_secrets (
  deal_id        uuid primary key references public.deals(id),
  confirm_token  text not null
);

create table if not exists public.verification_logs (
  id          bigint generated always as identity primary key,
  deal_id     uuid not null references public.deals(id),
  result      text not null check (result in ('VERIFIED', 'TAMPERED')),
  checked_at  timestamptz not null default now()
);

create index if not exists deals_created_idx on public.deals (created_at desc);
create index if not exists logs_deal_idx on public.verification_logs (deal_id);

-- ---------------------------------------------------------------------
-- 2. Hash chain: each new seal includes the fingerprint of the previous one.
--    Rewriting an old row would break every chain_hash after it.
-- ---------------------------------------------------------------------
create or replace function public.tg_deals_chain()
returns trigger language plpgsql
set search_path = public, extensions
as $$
declare
  last_chain text;
begin
  perform pg_advisory_xact_lock(424242);          -- one insert at a time keeps the chain straight
  select chain_hash into last_chain
    from public.deals order by seq desc limit 1;
  new.created_at := now();                        -- ignore any time sent by a client
  new.prev_hash  := coalesce(last_chain, repeat('0', 64));
  new.chain_hash := encode(
    digest(new.prev_hash || new.sha256_hash || new.short_code, 'sha256'), 'hex');
  return new;
end $$;

drop trigger if exists deals_chain on public.deals;
create trigger deals_chain before insert on public.deals
  for each row execute function public.tg_deals_chain();

-- ---------------------------------------------------------------------
-- 3. Immutability: LOCKED or EXPIRED rows can never change, nothing is
--    ever deleted, and the fingerprint/code/time can never be edited.
--    Triggers run inside Postgres, so this holds even from the SQL editor.
-- ---------------------------------------------------------------------
create or replace function public.tg_deals_immutable()
returns trigger language plpgsql
set search_path = public
as $$
begin
  if tg_op = 'DELETE' then
    raise exception 'TAWTHEEQ: deals are never deleted (%).', old.short_code;
  end if;
  if old.status in ('LOCKED', 'EXPIRED') then
    raise exception 'TAWTHEEQ: deal % is % and immutable.', old.short_code, old.status;
  end if;
  if new.sha256_hash <> old.sha256_hash
     or new.short_code <> old.short_code
     or new.kind <> old.kind
     or new.created_at <> old.created_at
     or new.seq <> old.seq
     or new.chain_hash is distinct from old.chain_hash
     or new.prev_hash is distinct from old.prev_hash then
    raise exception 'TAWTHEEQ: the fingerprint, code and time of % can never change.', old.short_code;
  end if;
  return new;
end $$;

drop trigger if exists deals_immutable on public.deals;
create trigger deals_immutable before update or delete on public.deals
  for each row execute function public.tg_deals_immutable();

create or replace function public.tg_logs_append_only()
returns trigger language plpgsql
set search_path = public
as $$
begin
  raise exception 'TAWTHEEQ: verification logs are append-only.';
end $$;

drop trigger if exists logs_append_only on public.verification_logs;
create trigger logs_append_only before update or delete on public.verification_logs
  for each row execute function public.tg_logs_append_only();

-- ---------------------------------------------------------------------
-- 4. Row Level Security: the browser (anon key) can READ deals and logs,
--    and nothing else. deal_secrets is unreadable from the browser.
-- ---------------------------------------------------------------------
alter table public.deals             enable row level security;
alter table public.deal_secrets      enable row level security;
alter table public.verification_logs enable row level security;

drop policy if exists "read deals" on public.deals;
create policy "read deals" on public.deals
  for select to anon, authenticated using (true);

drop policy if exists "read logs" on public.verification_logs;
create policy "read logs" on public.verification_logs
  for select to anon, authenticated using (true);
-- (no policy at all on deal_secrets = nobody but the functions below can see it)

revoke insert, update, delete, truncate on public.deals             from anon, authenticated;
revoke insert, update, delete, truncate on public.verification_logs from anon, authenticated;
revoke all                              on public.deal_secrets      from anon, authenticated;
-- explicit read grant: newer Supabase projects may not grant it by default,
-- and without it WeWeb reads + Realtime would silently return nothing.
grant select on public.deals, public.verification_logs to anon, authenticated;

-- ---------------------------------------------------------------------
-- 5. The only 4 ways to write. SECURITY DEFINER = they run with the
--    owner's rights, but only do exactly what is written here.
-- ---------------------------------------------------------------------

-- 5a. Seal a fingerprint. Returns the code + secret token for the share link.
create or replace function public.create_deal(
  p_sha256  text,
  p_kind    text default 'recu',
  p_title   text default null,
  p_minutes int  default 10
) returns json
language plpgsql security definer
set search_path = public, extensions
as $$
declare
  v_code  text;
  v_token text := encode(gen_random_bytes(16), 'hex');   -- 32 hex chars, unguessable
  v_row   public.deals;
  v_solo  boolean := p_kind = 'pari';                    -- a prediction is locked at once, no counterparty
begin
  -- lock BEFORE the insert so seq order = chain order even if two people seal
  -- at the same millisecond (otherwise verify_chain() could report a false break)
  perform pg_advisory_xact_lock(424242);
  p_sha256 := lower(trim(p_sha256));
  if p_sha256 !~ '^[0-9a-f]{64}$' then
    raise exception 'Invalid SHA-256 fingerprint';
  end if;
  if p_minutes not in (10, 60, 1440) then
    p_minutes := 10;
  end if;
  loop
    v_code := 'TWQ-' || upper(substr(encode(gen_random_bytes(3), 'hex'), 1, 4));
    exit when not exists (select 1 from public.deals where short_code = v_code);
  end loop;

  insert into public.deals (short_code, kind, title, sha256_hash, status, locked_at, expires_at)
  values (v_code, p_kind, left(p_title, 120), p_sha256,
          case when v_solo then 'LOCKED' else 'AWAITING_COUNTERPARTY' end,
          case when v_solo then now() end,
          now() + make_interval(mins => p_minutes))
  returning * into v_row;

  insert into public.deal_secrets (deal_id, confirm_token) values (v_row.id, v_token);

  return json_build_object(
    'short_code', v_row.short_code, 'confirm_token', v_token,
    'status', v_row.status, 'expires_at', v_row.expires_at,
    'created_at', v_row.created_at, 'chain_hash', v_row.chain_hash);
end $$;

-- internal helper: mark a deal EXPIRED if its time is up
create or replace function public._expire_if_due(p_id uuid)
returns void language plpgsql security definer
set search_path = public
as $$
begin
  update public.deals set status = 'EXPIRED'
   where id = p_id and status = 'AWAITING_COUNTERPARTY' and expires_at < now();
end $$;

-- 5b. The other person opened the link (drives "2/2 présents" via Realtime).
create or replace function public.join_deal(p_code text, p_token text)
returns json
language plpgsql security definer
set search_path = public
as $$
declare v_row public.deals;
begin
  select d.* into v_row from public.deals d
    join public.deal_secrets s on s.deal_id = d.id
   where d.short_code = upper(p_code) and s.confirm_token = p_token;
  if not found then raise exception 'Invalid link'; end if;

  perform public._expire_if_due(v_row.id);
  update public.deals set counterparty_joined_at = coalesce(counterparty_joined_at, now())
   where id = v_row.id and status = 'AWAITING_COUNTERPARTY'
   returning * into v_row;
  if not found then
    select * into v_row from public.deals where short_code = upper(p_code);
  end if;
  return json_build_object('short_code', v_row.short_code, 'status', v_row.status,
                           'expires_at', v_row.expires_at);
end $$;

-- 5c. The other person confirms WITH THE SAME FILE: hashes must match.
create or replace function public.confirm_deal(p_code text, p_token text, p_sha256 text)
returns json
language plpgsql security definer
set search_path = public
as $$
declare v_row public.deals;
begin
  select d.* into v_row from public.deals d
    join public.deal_secrets s on s.deal_id = d.id
   where d.short_code = upper(p_code) and s.confirm_token = p_token
   for update of d;
  if not found then raise exception 'Invalid link'; end if;

  perform public._expire_if_due(v_row.id);
  select * into v_row from public.deals where id = v_row.id;

  if v_row.status = 'EXPIRED' then
    return json_build_object('ok', false, 'reason', 'EXPIRED', 'status', v_row.status);
  elsif v_row.status = 'LOCKED' then
    return json_build_object('ok', false, 'reason', 'ALREADY_LOCKED', 'status', v_row.status);
  elsif v_row.sha256_hash <> lower(p_sha256) then
    return json_build_object('ok', false, 'reason', 'FILE_MISMATCH', 'status', v_row.status);
  end if;

  update public.deals
     set status = 'LOCKED', locked_at = now(),
         counterparty_joined_at = coalesce(counterparty_joined_at, now())
   where id = v_row.id
   returning * into v_row;
  return json_build_object('ok', true, 'status', v_row.status, 'locked_at', v_row.locked_at);
end $$;

-- 5d. Anyone checks a file against a code. Logged for the Tamper Challenge.
create or replace function public.verify_hash(p_code text, p_sha256 text)
returns json
language plpgsql security definer
set search_path = public
as $$
declare
  v_row    public.deals;
  v_result text;
begin
  select * into v_row from public.deals where short_code = upper(p_code);
  if not found then raise exception 'Unknown code'; end if;
  v_result := case when v_row.sha256_hash = lower(p_sha256) then 'VERIFIED' else 'TAMPERED' end;
  insert into public.verification_logs (deal_id, result) values (v_row.id, v_result);
  return json_build_object(
    'result', v_result, 'sealed_hash', v_row.sha256_hash, 'status', v_row.status,
    'created_at', v_row.created_at, 'locked_at', v_row.locked_at, 'kind', v_row.kind);
end $$;

-- 5e. Numbers for the laptop screen (read-only).
create or replace function public.get_stats()
returns json
language sql stable security definer
set search_path = public
as $$
  select json_build_object(
    'tampered_detected', (select count(*) from public.verification_logs where result = 'TAMPERED'),
    'verified',          (select count(*) from public.verification_logs where result = 'VERIFIED'),
    'predictions',       (select count(*) from public.deals where kind = 'pari'),
    'seals',             (select count(*) from public.deals));
$$;

-- 5f. Anyone can re-check the whole chain. true = nobody rewrote history.
create or replace function public.verify_chain()
returns json
language plpgsql stable security definer
set search_path = public, extensions
as $$
declare
  r record;
  prev text := repeat('0', 64);
  n int := 0;
begin
  for r in select * from public.deals order by seq loop
    if r.prev_hash <> prev
       or r.chain_hash <> encode(digest(r.prev_hash || r.sha256_hash || r.short_code, 'sha256'), 'hex') then
      return json_build_object('ok', false, 'broken_at', r.short_code, 'checked', n);
    end if;
    prev := r.chain_hash;
    n := n + 1;
  end loop;
  return json_build_object('ok', true, 'checked', n, 'head', prev);
end $$;

-- 5g. Last events for the table wall's live feed (codes are already public).
create or replace function public.recent_activity(p_limit int default 8)
returns json
language sql stable security definer
set search_path = public
as $$
  select coalesce(json_agg(e order by e.at desc), '[]'::json)
  from (
    select * from (
      select case when l.result = 'TAMPERED' then 'bad' else 'ok' end as kind,
             d.short_code as code, l.checked_at as at
        from public.verification_logs l
        join public.deals d on d.id = l.deal_id
      union all
      select case when d.kind = 'pari' then 'pari' else 'seal' end,
             d.short_code, d.created_at
        from public.deals d
    ) x
    order by at desc
    limit least(greatest(coalesce(p_limit, 8), 1), 20)
  ) e;
$$;

revoke execute on function public._expire_if_due(uuid) from public, anon, authenticated;
grant execute on function public.create_deal(text, text, text, int)  to anon, authenticated;
grant execute on function public.join_deal(text, text)               to anon, authenticated;
grant execute on function public.confirm_deal(text, text, text)      to anon, authenticated;
grant execute on function public.verify_hash(text, text)             to anon, authenticated;
grant execute on function public.get_stats()                         to anon, authenticated;
grant execute on function public.verify_chain()                      to anon, authenticated;
grant execute on function public.recent_activity(int)                 to anon, authenticated;

-- ---------------------------------------------------------------------
-- 6. Realtime: push changes on deals and logs to open pages.
-- ---------------------------------------------------------------------
do $$
begin
  begin
    alter publication supabase_realtime add table public.deals;
  exception when duplicate_object then null;
  end;
  begin
    alter publication supabase_realtime add table public.verification_logs;
  exception when duplicate_object then null;
  end;
end $$;
