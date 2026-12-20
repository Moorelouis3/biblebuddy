-- Church outreach pace: three emails an hour, 72 a day (Louis, 2026-12-20).
alter table public.outreach_settings drop constraint if exists outreach_settings_per_day_check;
alter table public.outreach_settings add constraint outreach_settings_per_day_check check (per_day between 0 and 72);
update public.outreach_settings set per_day = 72 where id = 1;
