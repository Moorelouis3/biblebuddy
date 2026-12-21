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
- Outreach sends from louis@mybiblebuddy.net (SES identity mybiblebuddy.net, default
  configuration set biblebuddy-outreach). Welcome emails stay on mail.mybiblebuddy.net
  as hello@mail.mybiblebuddy.net, so cold-mail complaints never touch their domain.
  No fallback between the two.
- Every reply for Bible Buddy goes to mybiblebuddyowner@gmail.com (ImprovMX), never
  Louis's personal Gmail.
- Replies are read from Gmail: a separate outreach Gmail, not Louis's personal one.
- Louis answers from the church's page in the dashboard. The answer goes out through
  SES from the outreach address, threaded under their message, never from Gmail.

## The letter (V2, Louis, 2026-12-21)
- `CAMPAIGN_V2` in lib/outreach/churches.ts replaces V1. V1 stays only so past sends are shown as sent
  (`outreach_sends.template` says which one a church got).
- **On hold** until Louis settles one sentence: 8,000 accounts (not nearly 10,000), first account December 2025
  (not two years). While `hold` is set no church can be written to, even with auto-send on; tests to Louis work.
- Links are `/c/<token>/<cta|address|footer>`: token = church + send, last part = which link, kept in
  `email_arrivals.page_path`. All open the app; nothing in the link chooses a destination.
- A browser that sends Global Privacy Control or Do Not Track gets in and is not counted.
- There is no /church/<slug> page or church registration link yet. The letter offers to make one.

## Reused, not rebuilt
- Block list: `email_suppressions` (unsubscribe link, SES bounce/complaint webhook).
- Clicks: `email_arrivals`, campaign `church-<token>` per email.
- Sign-ups: `EmailArrivalRecorder` remembers the click; `/api/outreach/signup` counts
  it only if the account is newer than the email.

## Nothing sends until all of these are true
- [x] SES identity mybiblebuddy.net verified (third DKIM record added 2026-12-20; it had been FAILED)
- [x] SES configuration set `biblebuddy-outreach`, bounce + complaint events to the main SNS topic
- [x] Google Cloud project `bible-buddy-outreach`: Gmail API, consent screen published (Production,
      so tokens do not die after 7 days), web client with redirects www + localhost /api/outreach/gmail-callback (not the page: supabase-js eats ?code=)
- [x] ImprovMX (account moorelouis3@gmail.com): catch-all * and noreply@ forward to
      mybiblebuddyowner@gmail.com (2026-12-20); that covers louis@, hello@, support@
- [x] Vercel env: OUTREACH_FROM_ADDRESS, OUTREACH_REPLY_TO, SES_OUTREACH_CONFIGURATION_SET, GMAIL_CLIENT_ID
- [x] Vercel env: GMAIL_CLIENT_SECRET; SES_FROM_ADDRESS = Louis at Bible Buddy <hello@mail.mybiblebuddy.net>
- [ ] Connect Gmail in Settings, signed in as the OUTREACH_GMAIL_ACCOUNT inbox (the callback finishes it on the server and refuses any other account)
- [ ] Postal address filled in, test sent and answered from the dashboard
- [ ] Churches imported and released, then auto-send on
(hello.mybiblebuddy.net is also verified in SES but unused.)

Tables: `supabase/migrations/20261220_church_outreach.sql` (run 2026-12-20).
Checks: `npm run verify:church-outreach`.
