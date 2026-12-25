# Totals for Life Buddy

Built 2026-12-25 for Louis's private Life Buddy app. `GET /api/stats/life-buddy?date=YYYY-MM-DD`,
header `Authorization: Bearer <LIFE_BUDDY_STATS_SECRET>` (same value as `BIBLE_BUDDY_STATS_KEY` in the
life-buddy Vercel project). Read-only, totals only. No table, scheduled job or change to outreach.

- `emailsSent`: first letters Amazon accepted that day, without tests. Accepted is not delivered.
- `churchesContacted`: different churches written to through that day.
- `registrationsDayBefore`, `registeredUsers`: accounts that are not guests, by account creation time.
- `null` means before the first record, never zero. If anything fails the answer is an error, not numbers.
- Days are Europe/Berlin days. Accounts are re-read at most every five minutes (`asOf`).

Limits:
- A deleted account disappears from past totals too, so an old total can be lower than it was that day.
- A guest who registers later counts on the day they first arrived, not the day they registered.

Checks: `npm run verify:life-buddy-stats`.
