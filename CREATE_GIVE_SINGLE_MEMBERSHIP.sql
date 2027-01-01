-- Bible Buddy Give — single-membership model (Louis, Jan 1 2027).
-- Supersedes the four-tier structure: one membership, three payment options
-- (monthly $5, prepaid $5 = 1 month under $100, lifetime at $100+).
-- Safe to run more than once.

-- 1. Membership kind and prepaid expiry on the profile.
ALTER TABLE profile_stats ADD COLUMN IF NOT EXISTS give_membership_kind text;
ALTER TABLE profile_stats ADD COLUMN IF NOT EXISTS give_expires_at timestamptz;

-- 2. Payment ledger: one row per confirmed Stripe payment. The unique
--    constraints are the webhook's duplicate-delivery protection.
CREATE TABLE IF NOT EXISTS give_payments (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id uuid,                        -- null until a guest payment is claimed
  email text,                          -- payer email from Stripe, for claiming
  stripe_event_id text UNIQUE,         -- idempotency: one grant per event
  stripe_session_id text UNIQUE,       -- idempotency: one grant per checkout
  stripe_payment_intent text,
  kind text NOT NULL,                  -- 'subscription' | 'one_time'
  amount_cents integer NOT NULL DEFAULT 0,
  currency text NOT NULL DEFAULT 'usd',
  months_granted integer NOT NULL DEFAULT 0,
  lifetime boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'confirmed',  -- 'confirmed' | 'refunded'
  claimed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS give_payments_user_idx ON give_payments (user_id);
CREATE INDEX IF NOT EXISTS give_payments_email_idx ON give_payments (lower(email));

-- Service-role access only (webhook + admin APIs); no client policies.
ALTER TABLE give_payments ENABLE ROW LEVEL SECURITY;

-- 3. Config: single membership gets the full Lil Louis allowance (75/day),
--    and the lifetime threshold is configurable for later evaluation.
INSERT INTO game_config (key, value) VALUES
  ('louis_daily_supporter', '75'),
  ('give_lifetime_min_cents', '10000')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value
  WHERE game_config.key IN ('louis_daily_supporter', 'give_lifetime_min_cents');
