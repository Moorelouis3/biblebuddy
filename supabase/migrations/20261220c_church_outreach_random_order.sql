-- Church outreach sends in a random order, fixed per church (Louis, 2026-12-20).
-- Imports arrive A-Z per city; created_at order made late letters and later cities wait weeks.
alter table public.outreach_churches add column if not exists send_order double precision not null default random();
create index if not exists outreach_churches_send_order_idx on public.outreach_churches (send_order) where status = 'identified';
