-- =============================================================================
-- GAME HEARTS SYSTEM (Bible Buddy Supporter project, Step 2 — 2027-01-01)
--
-- One shared heart pool across the games. 1 heart = 1 game session, win or
-- lose. Defaults: 6 hearts max, 1 regenerates every 4 hours (timestamp-based,
-- keeps regenerating while the app is closed), no midnight reset. Supporters:
-- unlimited. Bible reading, study guides, devotionals, discussions and Bible
-- Memory are NOT touched by any of this.
--
-- Everything is configurable at runtime through game_config — no deploy needed
-- to change allowances, costs, exemptions or to switch enforcement off.
-- Enforcement ships OFF ('hearts_enforcement' = 'off').
--
-- Run the whole file once in the Supabase SQL editor. Safe to re-run: every
-- statement is IF NOT EXISTS / ON CONFLICT DO NOTHING / CREATE OR REPLACE.
-- =============================================================================

-- 1. Runtime configuration -----------------------------------------------------
create table if not exists public.game_config (
  key        text primary key,
  value      text not null,
  updated_at timestamptz not null default now()
);

insert into public.game_config (key, value) values
  -- master switch: 'off' = hearts invisible and never charged anywhere
  ('hearts_enforcement',        'off'),
  -- test mode: user ids (comma-separated) who get hearts even while the
  -- master switch is off, so testing never touches the public
  ('hearts_test_users',         ''),
  ('hearts_max',                '6'),
  ('hearts_regen_minutes',      '240'),
  -- a charge for the same session ref within this window is free (refresh/resume protection)
  ('hearts_dedupe_minutes',     '240'),
  ('hearts_supporter_unlimited','on'),
  -- cost per session by game key; 0 = free/exempt
  ('heart_cost_trivia',         '1'),
  ('heart_cost_match',          '1'),
  ('heart_cost_word_search',    '1'),
  ('heart_cost_scrambled',      '1'),
  ('heart_cost_book_trivia',    '1'),
  ('heart_cost_memory',         '0'),
  -- per-game enforcement (AND-ed with the master switch)
  ('hearts_enforce_trivia',     'on'),
  ('hearts_enforce_match',      'on'),
  ('hearts_enforce_word_search','on'),
  ('hearts_enforce_scrambled',  'on'),
  ('hearts_enforce_book_trivia','on')
on conflict (key) do nothing;

-- 2. Balances -------------------------------------------------------------------
-- anchor_at is the regeneration anchor: meaningful only while below max.
-- At max it is reset to now() so the 4h countdown starts when a heart is spent.
create table if not exists public.game_hearts (
  user_id    uuid primary key,
  hearts     int not null,
  anchor_at  timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Event log (analytics + duplicate protection) --------------------------------
create table if not exists public.game_heart_events (
  id           bigint generated always as identity primary key,
  user_id      uuid not null,
  game         text not null,
  ref          text,
  kind         text not null check (kind in ('consumed','blocked','refunded','regen','supporter_play')),
  amount       int  not null default 1,
  hearts_after int,
  supporter    boolean not null default false,
  created_at   timestamptz not null default now()
);
create index if not exists idx_ghe_user    on public.game_heart_events (user_id, created_at);
create index if not exists idx_ghe_kind    on public.game_heart_events (kind, created_at);
create index if not exists idx_ghe_dedupe  on public.game_heart_events (user_id, game, ref, kind, created_at);

-- 4. Lock the tables down: service-role only (the API is the only door) ----------
alter table public.game_config       enable row level security;
alter table public.game_hearts       enable row level security;
alter table public.game_heart_events enable row level security;
-- no policies on purpose: anon/authenticated roles cannot read or write these.

-- 5. Atomic consume -------------------------------------------------------------
-- All heart math lives here, under a row lock, so simultaneous requests from two
-- devices cannot spend the same heart twice and a balance can never go negative
-- or regenerate past the configured maximum.
create or replace function public.consume_game_heart(
  p_user           uuid,
  p_game           text,
  p_ref            text,
  p_cost           int,
  p_max            int,
  p_regen_minutes  int,
  p_dedupe_minutes int default 240
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  r          public.game_hearts%rowtype;
  v_interval interval;
  v_accrued  int;
  v_before   int;
  v_hearts   int;
  v_anchor   timestamptz;
begin
  -- A free game never touches the balance.
  if coalesce(p_cost, 0) <= 0 then
    return jsonb_build_object('ok', true, 'charged', 0);
  end if;

  v_interval := make_interval(mins => greatest(1, p_regen_minutes));

  -- Refresh/resume/double-tap protection: the same session ref charged
  -- recently is simply confirmed, never charged again.
  if p_ref is not null and p_ref <> '' and exists (
    select 1 from public.game_heart_events
    where user_id = p_user and game = p_game and ref = p_ref
      and kind = 'consumed'
      and created_at >= now() - make_interval(mins => greatest(1, p_dedupe_minutes))
  ) then
    select * into r from public.game_hearts where user_id = p_user;
    return jsonb_build_object('ok', true, 'charged', 0, 'duplicate', true,
      'hearts', coalesce(r.hearts, p_max));
  end if;

  -- First touch (new users and guests): the row starts at the full allowance.
  insert into public.game_hearts (user_id, hearts, anchor_at)
  values (p_user, p_max, now())
  on conflict (user_id) do nothing;

  select * into r from public.game_hearts where user_id = p_user for update;

  -- Lazy, timestamp-based regeneration (works while the app is closed).
  v_before := least(r.hearts, p_max);   -- also handles a lowered max in config
  v_hearts := v_before;
  v_anchor := r.anchor_at;
  if v_hearts >= p_max then
    v_anchor := now();
  else
    v_accrued := floor(extract(epoch from (now() - r.anchor_at)) / extract(epoch from v_interval))::int;
    if v_accrued > 0 then
      v_hearts := least(p_max, v_hearts + v_accrued);
      if v_hearts >= p_max then
        v_anchor := now();
      else
        v_anchor := r.anchor_at + v_accrued * v_interval;
      end if;
      insert into public.game_heart_events (user_id, game, ref, kind, amount, hearts_after)
      values (p_user, p_game, null, 'regen', greatest(0, v_hearts - v_before), v_hearts);
    end if;
  end if;

  -- Not enough hearts: persist the regen we just materialized, log, refuse.
  if v_hearts < p_cost then
    update public.game_hearts
      set hearts = v_hearts, anchor_at = v_anchor, updated_at = now()
      where user_id = p_user;
    insert into public.game_heart_events (user_id, game, ref, kind, amount, hearts_after)
    values (p_user, p_game, p_ref, 'blocked', p_cost, v_hearts);
    return jsonb_build_object('ok', false, 'reason', 'no_hearts',
      'hearts', v_hearts, 'max', p_max,
      'next_regen_at', v_anchor + v_interval);
  end if;

  -- Spend. If we were at max, the regen countdown starts at this moment.
  if v_hearts >= p_max then
    v_anchor := now();
  end if;
  v_hearts := v_hearts - p_cost;
  update public.game_hearts
    set hearts = v_hearts, anchor_at = v_anchor, updated_at = now()
    where user_id = p_user;
  insert into public.game_heart_events (user_id, game, ref, kind, amount, hearts_after)
  values (p_user, p_game, p_ref, 'consumed', p_cost, v_hearts);

  return jsonb_build_object('ok', true, 'charged', p_cost,
    'hearts', v_hearts, 'max', p_max,
    'next_regen_at', case when v_hearts < p_max then v_anchor + v_interval end);
end
$$;

-- 6. Read-only state ---------------------------------------------------------
-- Projects the current balance without writing, so a page load never mutates.
create or replace function public.game_heart_state(
  p_user          uuid,
  p_max           int,
  p_regen_minutes int
) returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  r          public.game_hearts%rowtype;
  v_interval interval;
  v_accrued  int;
  v_hearts   int;
  v_anchor   timestamptz;
begin
  v_interval := make_interval(mins => greatest(1, p_regen_minutes));
  select * into r from public.game_hearts where user_id = p_user;
  if not found then
    return jsonb_build_object('hearts', p_max, 'max', p_max, 'next_regen_at', null);
  end if;
  v_hearts := least(r.hearts, p_max);
  v_anchor := r.anchor_at;
  if v_hearts < p_max then
    v_accrued := floor(extract(epoch from (now() - r.anchor_at)) / extract(epoch from v_interval))::int;
    if v_accrued > 0 then
      v_hearts := least(p_max, v_hearts + v_accrued);
      v_anchor := r.anchor_at + v_accrued * v_interval;
    end if;
  end if;
  return jsonb_build_object('hearts', v_hearts, 'max', p_max,
    'next_regen_at', case when v_hearts < p_max then v_anchor + v_interval end);
end
$$;

-- 7. Refund -------------------------------------------------------------------
-- The promise in the spec: a database or network error must never silently
-- eat a heart without the game actually starting. Server code refunds here.
create or replace function public.refund_game_heart(
  p_user   uuid,
  p_game   text,
  p_ref    text,
  p_amount int,
  p_max    int
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  r        public.game_hearts%rowtype;
  v_hearts int;
begin
  select * into r from public.game_hearts where user_id = p_user for update;
  if not found then
    return jsonb_build_object('ok', false, 'reason', 'no_row');
  end if;
  v_hearts := least(p_max, r.hearts + greatest(0, p_amount));
  update public.game_hearts set hearts = v_hearts, updated_at = now() where user_id = p_user;
  insert into public.game_heart_events (user_id, game, ref, kind, amount, hearts_after)
  values (p_user, p_game, p_ref, 'refunded', greatest(0, p_amount), v_hearts);
  return jsonb_build_object('ok', true, 'hearts', v_hearts);
end
$$;
