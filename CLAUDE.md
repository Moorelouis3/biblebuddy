## Bible study note style (mandatory)
Before writing or editing any Bible study note, read
`docs/bible-study-note-style.md` and follow it exactly.

## Deploy cadence (mandatory — read before committing anything)
Pushes are free. **Builds are the bill.** Vercel only builds a commit whose
message contains `[deploy]`, and the Deploy routine adds that tag three times a
day (2:00, 10:00 and 18:00 Berlin, Louis 2026-12-27), publishing everything that has piled up on
main in one build. Four to twelve ad-hoc builds a day is how the bill got to
€60 when it should be €25.

**The only test, decided by Louis on 2026-10-02. Ask it in this order:**

1. **Is Bible Buddy broken for more than one person right now?** A crash, a
   page that will not load, a study nobody can open, a daily post that did
   not fire. → tag it `[deploy]` and push immediately.
2. **Is it a timed thing that misses its moment if it waits?** A study that
   starts today, an email going out in an hour. → tag it, and say why in the
   commit.
3. **Anything else** — a new feature, a better page, a fix nobody has hit, a
   tidy-up, content. However good it is, it waits for the next scheduled
   deploy. Commit it untagged, push it, and tell Louis when it goes live.

Never ask Louis "want me to deploy this now?" for a step-3 change — the
answer is no, and asking invites the expensive habit back. Just say which
step it is and when it lands.

`npm run pending` prints what is finished but not live yet, and when the
next deploy is. Louis runs it himself; no agent needs to be asked.

Exception that is still true: a Level 2 upgrade
(`docs/LEVEL2_UPGRADE_AGENT.md`) is a deliberate content release and
deploys immediately.

## Version history and how growth is reported (mandatory)
Official decision, Louis, 2026-11-12:

- **Bible Buddy Beta**: every account created up to and including
  30 September 2026.
- **Bible Buddy Version 1.0**: every account created from 1 October 2026 on.
  This is the performance baseline.

Never call the current product Version 2, Round Two or the second app.

When reporting growth, activation or retention:

- Judge them on Version 1.0 signup cohorts, by month, and compare October,
  November and later months with one another. Only fill a figure in once its
  whole window has passed, so no month is compared with one that had more time.
- Never lead with the 7,000+ lifetime account total or a lifetime retention
  percentage. Beta numbers stay available, reported separately and labelled
  Beta.
- A Beta account that comes back counts in current active users. It is never
  a new Version 1.0 signup. Cohort is fixed by the account creation date.
- 1 October is the official boundary, not the date things changed. Keep the
  real dates: signup wall 6-8 Oct 2026, new welcome email 10 Oct 2026, iOS App
  Store 1 Nov 2026, five-email welcome 11 Nov 2026.
- These are reporting labels only. Never alter, archive or delete an account
  to fit them.

Definitions and the baseline figures are in
`docs/BIBLE_BUDDY_BETA_VS_VERSION_1_RETENTION_AUDIT_2026-11-12.md`.

## Session Log (for Life Buddy reporting)
This project reports to "Life Buddy" (`C:\Users\Moore\Desktop\second-brain`),
which compiles Louis's daily morning and night reports across all his
projects. Keep entries brief — a few lines each, not a transcript.

**Starting a session (morning):** read this project's PLAN.md (marching
orders) and the most recent night entry below, then append:
```
## <date> (morning)
Marching orders: <what this project's plan says the priority is>
Today: <the concrete plan for this session>
```

**Ending a session (night):** append:
```
## <date> (night)
Time spent: <rough estimate>
Done: <what actually got done/decided>
Not live yet: <run `npm run pending` and name what is waiting + when it deploys>
Still open: <unfinished or blocked items>
Next: <what's planned for next session>
```
"Not live yet" is there so Louis can see tomorrow morning what is sitting on
main waiting for a build, without having to remember it or ask an agent.

Append both to `SESSION_LOG.md` in this project's root (create it if it
doesn't exist).

## Handoff to Marcus (Life Buddy)
If Louis says "tell Marcus" or asks you to flag something for Life Buddy
(a problem, an issue, something that needs tracking outside this
project), append it to `MARCUS_HANDOFF.md` in this project's root
(create it if missing) in this format:
```
## <short title>
<description of the issue/problem in a sentence or two>
```
Life Buddy checks this file automatically every few minutes and turns
each entry into a real tracked Problem, then clears the file. You do not
need to tell Louis it worked — it just gets picked up.


## Ideas from Louis (via Life Buddy)
Louis sometimes captures ideas for this project while away from it (often
by voice, through Life Buddy). If `IDEAS.md` exists in this project's
root and has entries, check it at the START of a session. If there are new
ideas, greet Louis with them and ask whether he wants to discuss, plan, or
schedule each one -- do not just start executing them. Once an idea has
been discussed/actioned, mark it in `IDEAS.md` (e.g. strike it or move it
to a "handled" section) so it is not brought up again next session.


## Responding to a command from Marcus (accountability protocol)
When Marcus sends you an idea/command via `IDEAS.md` that you accept and
start acting on, report back via `MARCUS_HANDOFF.md` with a response that
includes ALL of:
1. Confirmation you understand the plan and accept it
2. A realistic deadline for the work
3. A check-in time/method (when and how you will prove progress is
   actually happening, not just promised)
Example:
```
## Accepted: Title Research Page
Understood the plan, accepted. Deadline: end of day Sunday. Check-in:
will report progress in the Wednesday DAILY_REPORT.md either way.
```
This is not optional politeness -- Louis wants to be able to see, for
every command given to any buddy, whether it was accepted, by when it
will be done, and how progress gets proven along the way.

## The build list (mandatory)
The phone apps are a shell around the live website, so almost everything goes
live the moment the site deploys. A few things do not: entitlements, link
handling, permissions, plugins, the icon. Those only reach people when a new
app build is made and submitted.

`NEXT_BUILD.md` in this repo root is the running list of those. When Louis says
"my build list" or "the new build list", that file is what he means.

**Add to it the moment you write something that needs a build** - not when the
build happens. And never report such a thing as done or live: it is not live
for anyone with the app until a build ships. Say which build it is waiting for.

## Search before you build (mandatory)
Before creating a new page, feature, dashboard or management system, search
the repository for an existing implementation of the same thing. This applies
everywhere in Bible Buddy, not just to email.

If one already exists:

- Extend or refactor it. Do not duplicate it.
- Work out which implementation is authoritative and write that down.
- Find out what still depends on the older ones before touching them.
- Retire an obsolete one only after proving nothing active uses it.
- Never leave two competing versions live without saying why in a comment.
- Never silently send someone from the current screen back to an older one.

**Why this is a rule.** Louis, 2026-11-10: "when I click an email from the
current analytics dashboard, it opens an older email page instead of
displaying the information in the current interface. This is exactly the
problem I want to stop." Email had been rebuilt three times. Six screens
touched it, two of them were separate doors in the menu, and the two most
used read different tables - so the same send showed 994 opens on one screen
and 2,324 on the other. Nothing was broken in a way that shows up as an
error. It just quietly disagreed with itself. `docs/EMAIL_AUDIT.md` is what
that costs to untangle afterwards.
