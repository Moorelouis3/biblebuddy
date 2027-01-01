-- Bible Buddy Give: entitlement columns + runtime config (Jan 1, 2027).
-- Decisions: Louis, Jan 1 19:38 (Lil Louis caps 10/10/30/75/75/75, grace
-- refill +3 monthly capped at 5 for Partner+, give_badge its own column,
-- USD, guest 10 server-side).
-- Safe to run more than once.

-- 1) Membership tier and badge live on profile_stats, beside is_paid and
--    membership_status (kept for compatibility; hearts already read them).
alter table public.profile_stats add column if not exists give_tier text;
alter table public.profile_stats add column if not exists give_badge text;
alter table public.profile_stats add column if not exists give_since timestamptz;
alter table public.profile_stats add column if not exists give_status text;
alter table public.profile_stats add column if not exists give_grace_refill_month text;
alter table public.profile_stats add column if not exists stripe_customer_id text;
alter table public.profile_stats add column if not exists stripe_subscription_id text;

comment on column public.profile_stats.give_tier is
  'Bible Buddy Give membership: supporter | partner | study_partner | legacy_partner. NULL = no membership.';
comment on column public.profile_stats.give_badge is
  'Community badge from the Give tier. Separate from member_badge on purpose: moderator badges stay independent.';
comment on column public.profile_stats.give_grace_refill_month is
  'YYYY-MM of the last monthly grace-day refill (+3 capped at 5, Partner and up).';

create index if not exists idx_profile_stats_give_tier on public.profile_stats (give_tier) where give_tier is not null;
create index if not exists idx_profile_stats_stripe_customer on public.profile_stats (stripe_customer_id) where stripe_customer_id is not null;

-- 2) Runtime knobs (game_config is the established no-deploy config table).
insert into public.game_config (key, value) values
  -- Lil Louis daily question caps by tier (approved numbers).
  ('louis_daily_guest', '10'),
  ('louis_daily_free', '10'),
  ('louis_daily_supporter', '30'),
  ('louis_daily_partner', '75'),
  -- 'legacy' keeps today's 75/day for registered users; 'tiered' switches
  -- registered users to the approved per-tier caps at launch. The guest cap
  -- of 10 is active in code regardless of this switch (Louis, decision 5).
  ('louis_limits_mode', 'legacy'),
  -- Streak protection (Partner and up): +N grace days monthly, capped.
  ('give_grace_monthly', '3'),
  ('give_grace_cap', '5'),
  -- Master switch for Stripe checkout. 'off' = checkout refuses politely.
  ('give_payments', 'off')
on conflict (key) do nothing;

select key, value from public.game_config where key like 'louis_%' or key like 'give_%' order by key;
