# Church outreach

Built 2026-12-20 from the Pflege auf Deutsch care-home outreach
(`study-buddy-ship/docs/OUTREACH_AUDIT_2026-12-20.md`). Dashboard: `/admin/outreach`
(menu: Church Outreach).

## What it does
Every hour (`/api/cron/church-outreach`, vercel.json):
1. Reads new replies in Gmail (mail to `OUTREACH_REPLY_TO`), matches them to the
   church by sender address (or same church domain), sorts them, moves the stage.
   AI sorting + a draft answer in Gmail only with `OUTREACH_AI_REPLIES=1`
   (OpenAI is Lil Louis only by default); otherwise keyword sorting.
2. Brake: 3 bounces/complaints on outreach addresses in 24 h switches auto-send off.
3. Sends at most ONE letter to the next released church, up to `per_day` (24).

## Decisions (Louis, 2026-12-20)
- US churches only. Import refuses anything else; a database check refuses to
  release a non-US church.
- Own sender: `OUTREACH_FROM_ADDRESS` on the `hello.mybiblebuddy.net` subdomain with
  its own SES configuration set, never the welcome-email address. No fallback.
- Replies are read from Gmail.

## Reused, not rebuilt
- Block list: `email_suppressions` (unsubscribe link, SES bounce/complaint webhook).
- Clicks: `email_arrivals`, campaign `church-<token>` per email.
- Sign-ups: `EmailArrivalRecorder` remembers the click; `/api/outreach/signup` counts
  it only if the account is newer than the email.

## Nothing sends until all of these are true
- [ ] SES domain identity `hello.mybiblebuddy.net` verified (DKIM records at GoDaddy)
- [ ] SES configuration set for outreach, events to the same SNS topic as the main one
- [ ] ImprovMX alias `hello@mybiblebuddy.net` forwarding to Louis's Gmail
- [ ] Vercel env: `OUTREACH_FROM_ADDRESS`, `OUTREACH_REPLY_TO`, `SES_OUTREACH_CONFIGURATION_SET`,
      `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`
- [ ] Google OAuth client (web), redirect `https://www.mybiblebuddy.net/admin/outreach`,
      scopes gmail.readonly + gmail.compose, app in Production (a Testing app's tokens die after 7 days)
- [ ] Gmail connected in Settings, postal address filled in, test sent and read
- [ ] Churches imported and released, then auto-send on

Tables: `supabase/migrations/20261220_church_outreach.sql` (run 2026-12-20).
Checks: `npm run verify:church-outreach`.
