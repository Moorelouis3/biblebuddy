# Next build list

**What this is.** The running list of things that only reach people when a new
**app build** is made and sent to the App Store / Play Store. When Louis says
"my build list" or "the new build list", this file is what he means.

**Why it exists.** Bible Buddy's phone apps are a shell around the live
website. That means almost everything — new pages, fixes, content, design —
reaches the app the moment the website deploys. No build needed, nothing to
submit, no review.

A short list of things does **not** work that way. Permissions, entitlements,
link handling, plugins, the icon, the splash screen: those are baked into the
app when it is compiled. Changing them on the website does nothing. They sit
here until someone builds.

**So the rule is:** if it is on this list, it is NOT live for people with the
app, however finished it looks and however long ago it was written.

---

## Waiting for the next iOS build

**LIVE in the App Store as 1.17 since 20 Nov 2026** (build 17, approved overnight, Louis installed it from the store and tested it on 21 Nov). Items 1, 3 and 4 below shipped in it; item 5 is the first thing waiting for the next build.

That build needed one fix first: the app's provisioning profile was
regenerated on 19 Nov, because adding Associated Domains to the App ID on
9 Nov had made Apple mark the committed one Invalid, and TestFlight build 32
failed at archive on exactly that.

### 1. Email links open the app instead of Chrome
**Ready. Nothing more to do but build.**

Tapping a link in an email currently opens Chrome or Safari, not Bible Buddy.
Everything needed is done except the build itself:

- Associated Domains is ticked on the App ID (done 2026-11-09)
- `ASSOCIATED_DOMAINS_ENTITLEMENT: "on"` is set in both iOS workflows
- The file Apple reads is live and answering at
  `https://www.mybiblebuddy.net/.well-known/apple-app-site-association`
- SES click tracking is off, so links are no longer rewritten through Amazon

**Watch for:** Associated Domains is an entitlement, and the profile Apple
issues has previously failed to carry one — Family Controls has been ticked for
weeks and still does not appear in the profile. If a build dies at signing over
a missing entitlement, set `ASSOCIATED_DOMAINS_ENTITLEMENT` back to `off` and
the build goes green without this feature. See `docs/DEEP_LINKS.md`.

**Known gap, Louis's call:** the day 1–6 funnel emails link to the bare
`mybiblebuddy.net`, which is the marketing landing page, and that page is
deliberately excluded from opening the app. Those specific emails will keep
opening the browser even after this ships. Pointing them at `/dashboard`
instead is a one-line change per email.

### 2. Bible Lock (Screen Time) — shipped, nothing waiting
In the live App Store build (Louis, 2026-11-13). The entitlement problem was
solved on 2026-10-17; see `docs/bible-lock-entitlement-evidence.md`. This
entry said "blocked, not ready" until 13 Nov, which was out of date.

### 3. The offline screen stops promising downloads iOS cannot have
**Ready. Nothing more to do but build.** Commit `86dcb9e2`.

**What it is.** No signal, no page - the app is a window onto the website. This
is the screen we show instead of the phone's own "cannot connect to server"
error. It is the one screen baked into the app rather than served from the
site, which is why changing it needs a build.

**What was wrong.** It said "Anything you've saved for offline reading is still
available." Not true on iPhone - Apple switches off the machinery that saves
pages, so nothing is ever saved and the Save for offline button hides itself.
It now says it picks up where you left off once you are back online, which is
what the button actually does.

**Technical:** service workers need the hosts under `WKAppBoundDomains` in
`Info.plist` plus `limitsNavigationsToAppBoundDomains: true`;
`capacitor.config.ts` sets it false on purpose. Page is
`native/www/offline.html` and its identical twin `index.html`, served by
Capacitor's `errorPath`.

**Not verified on a device.** That iOS has no worker is Apple's rule read, not
a phone tested. To settle it, attach Safari Web Inspector to the app's WebView
and look for `[SW] registration failed` from `AppShell.tsx:1674`.

**Decided: no. We are not turning app-bound domains on.** Louis handed the
call to me on 2026-11-10 and this is it, so that it does not get re-argued.

The reason is not the cache, it is the second thing that flag does.
`limitsNavigationsToAppBoundDomains: true` also limits the WebView to the
declared domains - and `capacitor.config.ts:80` sets it to `false` on purpose,
with a comment saying why: the app opens outside links through the Browser
plugin. Outside links are something the app does constantly; an offline cache
is something nobody has reported wanting. That is the wrong trade, and the
simulator build would not catch it, because nothing in CI clicks an external
link.

If it is ever reconsidered, none of the groundwork needs redoing:

- The Info.plist side has a home already - `scripts/ios-info-plist.sh`, run by
  the "Write the Info.plist keys Apple requires" step. `ios/` is regenerated
  by `npx cap add ios` every build, which is why keys are written there and
  not committed. Add `WKAppBoundDomains` as an array of
  `www.mybiblebuddy.net` and `mybiblebuddy.net`. Max 10 entries, no wildcards.
- Flip `limitsNavigationsToAppBoundDomains` to `true` in `capacitor.config.ts`.
- `scripts/ios-simulator-run.sh` already launches the app and photographs it,
  so a dead bridge shows up as a white screen in the build artifacts without
  anyone holding a phone. What it will NOT tell you: whether external links
  still work, and whether the worker actually registered - its log predicate is
  `process == 'App'`, and WebView console output comes from the WebContent
  process.
- So the test is manual and it is three things, in this order: the app opens,
  an external link still opens in the in-app browser, and
  `[SW] registration failed` is absent from Safari Web Inspector.

Own branch, never the same build as a submission.

### 4. Home-screen widgets: Verse of the Day, Streak, My Study, Bible Lock (designs v2)
**In build 17 (1.17), submitted for review 2026-11-20.** Compiled, signed, and tested by Louis on an iPhone through TestFlight (20 Nov): works.

Four widgets in one WidgetKit extension (`native/ios-extensions/BibleBuddyWidgets`,
added to the project by `scripts/ios-widgets-extension.sh`). People add
whichever they want from the widget gallery; Streak and Bible Lock also come in
lock-screen sizes. Bible Lock shows locked, or unlocked with a live countdown
to midnight, when the apps lock again.

- The app hands the widgets streak, current study and today's verse through a
  new `setWidgetSnapshot` method on the BibleLock plugin (`lib/nativeWidgets.ts`).
  The website half is already live and does nothing on builds without it.
- The Verse widget also fetches `/api/widgets/verse` itself, already live.

**Needs before it can build:** an App ID `net.mybiblebuddy.app.widgets` with
App Groups (`group.net.mybiblebuddy.app`) in the Apple portal, and its App Store
provisioning profile committed to `ios-signing/` like the Bible Lock one.

**Not verified:** none of the Swift has been compiled yet. The first Codemagic
run is the compile check.

---

### 5. Bible Lock widget: "set it up" opens the Bible Lock page
**Ready. Nothing more to do but build.** Written 2026-11-21.

Louis found it in 1.17 (approved 20 Nov): tapping the widget when the lock is not set up opened the dashboard. The widget now opens `/bible-lock` instead of `/settings` (`WidgetViews.swift`).

**Already fixed on the website for 1.17**, no build needed: the app maps a `/settings` link from outside to `/bible-lock`, and the front door no longer overrides a link that opened the app with `/dashboard` (`lib/pendingDeepLink.ts`). This entry only makes the widget say the right address itself.


### 6. The offline screen becomes a Bible
**Ready. Nothing more to do but build.** Written 26 Nov 2026.

**What it is.** Open the app with no signal and, instead of only "You're
offline", you get the whole King James Bible: pick a book and a chapter, read,
Previous and Next. It remembers where you stopped. The moment the phone has a
connection again, Bible Buddy opens as normal.

**Why.** The app was 6 MB and carried nothing, so with no signal there was no
app. Other Bible apps carry at least one Bible inside them. This adds about
4 MB to the download. It is step 4 of `docs/SPEED_REPORT_2026-11-25.md`.

**What it is not.**
- No notes, highlights or study days. Those are the website and need a
  connection.
- Reading there is not counted toward the streak or progress. The screen
  says so.
- It only shows when the app is opened (or a whole page is loaded) with no
  signal. Losing signal while already inside the app does not bring it up.

**Technical:** `native/www/offline.html` and its twin `index.html` are the
page. `scripts/native-offline-bible.mjs` writes the text into
`native/www/bible/` and runs in every app workflow just before
`npx cap sync`. No new plugin, no permission, no entitlement. If the text
is ever missing from a build the page shows the old plain message.

**Not verified on a device.** Tested in a desktop browser at phone size:
all 66 books and 1,189 chapters open. Check on a real phone in airplane
mode before submitting: open the app cold, read a chapter, turn airplane
mode off and confirm it returns to Bible Buddy by itself.

### 7. Ask for App Store reviews (the rating sheet)
**Code ready, needs the build** (2026-12-17). No build has ever had a review
plugin, so nobody has ever been shown Apple's rating sheet: 0 prompts on
record, and the 9 ratings in the store (7 US, 2 DE) were all unprompted.

- Plugin `@capacitor-community/in-app-review` is in package.json; `npx cap sync`
  in the Codemagic workflow links it. Nothing to tick in App Store Connect.
- Called over the native bridge in `lib/appReviewPrompt.ts`. On builds without
  the plugin the call fails quietly, so it is safe to be live on the site now.
- Asks after day 5+ of a study, day 7+ of Bible in One Year, and the third
  finished Bible Trivia game; only people 7+ days in with 5+ actions, at most
  3 times a year, 90 days apart. iOS still decides whether the sheet appears.
- **Check after release:** `master_actions` rows with action_type
  `app_review_prompt_shown` should start appearing.

## Waiting for the next Android build

**Production release 1.06 (version code 6, Codemagic build 6b0184318f52ca275129b059, commit 3e906e0) sent to Google for review on 21 Nov 2026**, all 177 countries plus rest of world, full rollout. Production access was granted 20 Nov. Every Android item below is in that build; it is live for nobody until Google approves it.


### 1. Email links open the app instead of Chrome
**Ready. Nothing more to do but build.**

- The Play app signing fingerprint is in Vercel as `ANDROID_APP_LINK_SHA256`
- `ANDROID_APP_LINKS: "on"` is set in both Android workflows
- The file Google reads is live and answering at
  `https://www.mybiblebuddy.net/.well-known/assetlinks.json`, carrying that
  fingerprint

### 2. Items committed since the last Play build — need confirming
These went in after the current closed-test build and may or may not be in
whatever is on testers' phones. Worth checking before the next release rather
than assuming:

- Staying logged in when the app is closed (commit `29361759`)
- The Firebase config being installed by the build (commit `b4a5cc6d`)
- The advertising ID permission being stripped (commit `a77ed974`)

### 3. The same offline-screen wording fix
**Ready**, and cosmetic here. Commit `86dcb9e2`.

Same page as iOS entry 3 - see there. Matters less here: Android does let the
app save pages offline, so the sentence was broadly true and this screen
rarely appears at all.

**Worth confirming on a phone:** that offline reading in the Play app actually
works. We believe it on the strength of a commit message.

### 4. Verse and streak pictures in the share sheet (both apps) — not started
**Needs code and a build.** Written 2026-11-22.

Sharing a verse (Bible reader, Verse of the Day) now makes a picture of it on
the sharer's Bible Cover, and tapping the streak on Home opens the streak share
card (`lib/verseShareImage.ts`, `components/StreakShareCard.tsx`). Both share
the picture through the Web Share API with a file (`shareImage` in
`lib/nativeShare.ts`). That works on the website. In the apps it only works
where the webview supports sharing files: Android's WebView does not, and the
iOS WKWebView is unconfirmed. Where it does not, the app shares the verse as
text through the native sheet, as before — nothing breaks, there is just no
picture.

To get the picture into the native sheet: add `@capacitor/filesystem`, write
the PNG to the cache directory, and pass its URI to `Share.share({ files })`
in `shareImage`. That is a new plugin, so it needs an iOS and an Android build.

---

### 5. The offline screen becomes a Bible
Same change as iOS item 6, same page, same script. On Android the website's
own offline cache also works, so this screen only appears when that cache
has nothing for the page being opened. Not verified on a device.

### 6. Ask for Play Store reviews (the rating sheet)
Same plugin and rules as iOS item 7; on Android it shows Google's in-app
review card. Needs the next Play build.

## Before an iOS release can be submitted at all

- The updated Apple Developer **Program License Agreement** has to be accepted
  in App Store Connect. Until it is, version 1.1 cannot be submitted. Nothing
  else on this list matters until that is done.

---

## Already in the current App Store build (1.0, live since 2026-11-01)

Here so nobody puts them back on the list:

- Native Apple and Google sign-in
- The `BibleBuddyApp` user-agent tag, which several features switch on
- Stage 1 store compliance
- Bible Buddy TV removed (Guideline 5.2.3)

---

## How to keep this list honest

Add an entry the moment something is written that needs a build — not when the
build is made. Each entry says what it is, whether it is **ready** or
**blocked**, and what could go wrong. When a build ships, move the entry down
to "Already in the current build" rather than deleting it, so the history of
what is actually on people's phones stays readable.

Last updated: 2026-11-20

## Bible Buddy Give — Apple IAP (required before native membership purchases)
SINGLE-MEMBERSHIP MODEL (Louis, Jan 1 2027 — supersedes the four-tier
plan): one $5/month membership, prepaid months ($5 = 1 month under $100)
and lifetime at $100+. Physical book fulfillment is REMOVED from the
payment architecture entirely.

Verified Jan 1 2027 (App Review 3.1.3(b)): the iOS app may honor
memberships bought on the web ONLY if the same items are also offered as
in-app purchases inside the app. So before the iOS app can show any
membership purchase or benefit marketing:
1. Confirm Small Business Program enrollment (15%), then create in App
   Store Connect: one $5/month auto-renewable subscription. For prepaid,
   Apple's product type is the non-renewing subscription, FIXED durations
   only (e.g. 1/3/6/12 months) — custom dollar amounts are NOT possible
   through IAP, and a $100 lifetime would be a separate non-consumable.
   Web one-time contributions grant digital benefits, so they are NOT
   exempt from IAP rules as "donations"; the safe reading is that the
   recurring $5 IAP satisfies 3.1.3(b) parity for the membership itself —
   verify with App Review notes at submission, per storefront.
2. Add the StoreKit/Capacitor purchase flow and a server verifier that
   calls lib/give/entitlements.ts (activateRecurring / grantOneTime —
   the same single write path the Stripe webhook uses).
3. Upgrades: an Apple-managed subscriber buying lifetime on the web can't
   be auto-canceled by us — show Apple's subscription management
   instructions instead (entitlements already never double-bill: lifetime
   simply supersedes).
Until that build ships, the iOS app must not point users at memberships.
The /give page and Give dashboard card are web — gate them out of the
Capacitor shell at launch if IAP is not ready. US storefront link-out
rules are in flux (SCOTUS argument Jan 11, 2027) — keep any in-app link
to /give feature-flagged.
