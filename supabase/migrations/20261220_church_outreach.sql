-- Church outreach (Louis, 2026-12-20).
--
-- The Bible Buddy version of the care-home outreach in Pflege auf Deutsch
-- (study-buddy-ship/docs/OUTREACH_AUDIT_2026-12-20.md): a list of US churches,
-- one cold email an hour, replies read from Gmail, and a dashboard at
-- /admin/outreach.
--
-- What it reuses instead of rebuilding:
--   * email_suppressions is the block list. Unsubscribe, bounce and complaint
--     already land there (api/email/unsubscribe, webhooks/ses).
--   * email_arrivals counts clicks: every outreach send has its own
--     utm_campaign "church-<token>".
--
-- Every table is service-role only: RLS on, no policies. The admin route
-- checks it is Louis before it reads anything.

create table if not exists public.outreach_churches (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  denomination text,
  contact_name text,
  contact_role text,
  email text,
  phone text,
  website text,
  address text,
  city text,
  state text,
  zip text,
  country text not null default 'US',
  source text,
  -- identified -> contacted -> replied -> interested -> call -> pilot -> partner
  -- side exits: not_interested, do_not_contact, invalid
  status text not null default 'identified' check (status in (
    'identified', 'contacted', 'replied', 'interested', 'call', 'pilot', 'partner',
    'not_interested', 'do_not_contact', 'invalid'
  )),
  -- Nothing is sendable on import. Louis releases churches on purpose.
  send_allowed boolean not null default false,
  -- A reason this church must never be written to (his own church, say).
  excluded_reason text,
  notes text,
  next_follow_up date,
  import_batch text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- US churches only (Louis, 2026-12-20): US law allows a cold email with a
  -- postal address and an unsubscribe link; EU and UK law generally want
  -- consent first. The database refuses to release anything else.
  constraint outreach_churches_send_rule check (
    not send_allowed
    or (country = 'US' and excluded_reason is null and email is not null
        and status not in ('do_not_contact', 'invalid', 'not_interested'))
  )
);

create unique index if not exists outreach_churches_email_key
  on public.outreach_churches (lower(email)) where email is not null;
create index if not exists outreach_churches_status_idx on public.outreach_churches (status);

create table if not exists public.outreach_sends (
  id uuid primary key default gen_random_uuid(),
  church_id uuid references public.outreach_churches (id) on delete set null,
  to_email text not null,
  subject text not null,
  template text not null,
  -- Per-email token; the click link carries utm_campaign "church-<token>".
  token text not null unique,
  ses_message_id text,
  is_test boolean not null default false,
  sent_at timestamptz not null default now(),
  replied_at timestamptz,
  reply_category text,
  reply_from text,
  reply_excerpt text,
  reply_gmail_id text,
  reply_unread boolean not null default false,
  draft_text text,
  draft_gmail_id text,
  signed_up_at timestamptz,
  signed_up_user uuid
);

create index if not exists outreach_sends_church_idx on public.outreach_sends (church_id);
create index if not exists outreach_sends_sent_idx on public.outreach_sends (sent_at desc);
create index if not exists outreach_sends_email_idx on public.outreach_sends (lower(to_email));

create table if not exists public.outreach_events (
  id bigint generated always as identity primary key,
  church_id uuid references public.outreach_churches (id) on delete cascade,
  at timestamptz not null default now(),
  kind text not null,
  detail text
);

create index if not exists outreach_events_church_idx on public.outreach_events (church_id, at desc);

create table if not exists public.outreach_settings (
  id int primary key default 1 check (id = 1),
  auto_send boolean not null default false,
  per_day int not null default 24 check (per_day between 0 and 48),
  sender_name text not null default 'Louis Moore',
  -- Required by CAN-SPAM. Nothing sends while it is empty.
  postal_address text,
  test_address text,
  -- Set by the run when bounces or complaints climb; auto_send goes off with it.
  paused_reason text,
  last_run_at timestamptz,
  last_report jsonb
);

insert into public.outreach_settings (id) values (1) on conflict (id) do nothing;

-- The Gmail inbox the replies are forwarded into. One row.
create table if not exists public.outreach_gmail (
  id int primary key default 1 check (id = 1),
  email text,
  refresh_token text,
  connected_at timestamptz
);

-- Gmail messages already handled, so a reply is sorted once.
create table if not exists public.outreach_seen_messages (
  gmail_id text primary key,
  send_id uuid,
  at timestamptz not null default now()
);

alter table public.outreach_churches enable row level security;
alter table public.outreach_sends enable row level security;
alter table public.outreach_events enable row level security;
alter table public.outreach_settings enable row level security;
alter table public.outreach_gmail enable row level security;
alter table public.outreach_seen_messages enable row level security;

revoke all on public.outreach_churches, public.outreach_sends, public.outreach_events,
  public.outreach_settings, public.outreach_gmail, public.outreach_seen_messages
  from anon, authenticated;
