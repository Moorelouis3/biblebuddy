import type { NextConfig } from "next";
import { readFileSync } from "node:fs";

const nextConfig: NextConfig = {
  experimental: {
    webpackBuildWorker: false,
    parallelServerCompiles: false,
    parallelServerBuildTraces: false,
    // Required by the /Bible -> /bible redirects below. By default Next matches
    // the `source` of every redirect, rewrite and header in this file with
    // path-to-regexp's `sensitive: false`, i.e. case-insensitively. A redirect
    // from "/Bible" to "/bible" would therefore also match "/bible" and send it
    // to itself forever. This makes the sources in this file match
    // case-sensitively, which is how the app/ page routes already behave on
    // Vercel's case-sensitive filesystem.
    //
    // Every other source in this file is already all-lowercase and is reached
    // by lowercase links, so nothing else changes behaviour.
    caseSensitiveRoutes: true,
  },
  // These two admin routes build paths from process.cwd() and touch public/,
  // so Next's file tracer cannot tell which files they need and bundles the
  // whole directory. public/ is 1.3GB of audio, video and images, which took
  // api/admin/covers to 931MB against Vercel's 250MB function limit and broke
  // every production build from 11 August onward.
  //
  // Excluding public/ is safe for both: they only do real work on a writable
  // filesystem, which Vercel's is not. Serving public/ as static assets is
  // unaffected - this only controls what gets copied into the function bundle.
  outputFileTracingExcludes: {
    "/api/admin/covers": ["public/**"],
    "/api/admin/bible-notes-progress": ["public/**"],
  },
  async redirects() {
    // Old article URLs (pre "blog lives at /blog/<slug>" migration).
    // 301s so old links, Pinterest pins, and any indexed URLs pass on to
    // the new canonical /blog addresses.
    return [
      // The German blog moved from /blog-de to /de/blog (2026-12-05).
      { source: "/blog-de", destination: "/de/blog", permanent: false },
      { source: "/blog-de/:slug", destination: "/de/blog/:slug", permanent: false },
      /**
       * The group is closed. Every address under it goes to the feed.
       *
       * Louis, 2026-10-18: "I don't know how else to say it, the group is
       * gone and I want no entry." Taking the links out of the app left the
       * room standing behind a bookmark, a shared URL, an old email or
       * anything else that still knows the address; this shuts the door
       * rather than hiding the handle.
       *
       * Temporary (307) rather than permanent, because a 301 is cached by
       * browsers for good and would outlive any decision to reopen it.
       *
       * It covers the pages only. /api/groups/... is untouched, which is
       * what the daily study post, the Top Buddies board and the series
       * machinery actually run on - none of them opens a page.
       */
      // Bible Buddy TV was removed on 2026-10-29 (Guideline 5.2.3): the
      // catalogue was other people's films and series. Old shared links and
      // bookmarks land on the home page instead of a 404. Not permanent, so
      // the path is free if it ever comes back with licensed or own content.
      // A study is read on the Plans screen. Its own address used to load the
      // study, draw nothing, go to /dashboard, draw nothing, and go to /plan:
      // three blank screens before "Loading plan...". The server now sends
      // the address straight there (docs/SPEED_REPORT_2026-11-25.md, cause
      // 3). Only uuid ids, so the named study pages under /devotionals are
      // untouched; ?day=N rides along by itself. Not permanent, so the
      // address is free if a study ever gets a page of its own again.
      {
        source: "/devotionals/:id([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})",
        destination: "/plan?view=bible_studies&study=:id",
        permanent: false,
      },
      {
        source: "/bible-studies/:id([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})",
        destination: "/plan?view=bible_studies&study=:id",
        permanent: false,
      },
      // Bible in One Year days open on the study-guide day page
      // (components/library/BibleYearDayPage.tsx). The dashboard's own day
      // view used to be what these addresses opened; people still hold them in
      // notifications, bookmarks and emails, so they land on the new page.
      // Not permanent. /plan itself and the other views are untouched.
      {
        source: "/plan",
        has: [
          { type: "query", key: "view", value: "bible-year" },
          { type: "query", key: "day", value: "(?<day>\\d+)" },
        ],
        destination: "/library/bible-in-one-year/day/:day",
        permanent: false,
      },
      {
        source: "/dashboard",
        has: [
          { type: "query", key: "view", value: "bible-year" },
          { type: "query", key: "day", value: "(?<day>\\d+)" },
        ],
        destination: "/library/bible-in-one-year/day/:day",
        permanent: false,
      },
      {
        source: "/plan",
        has: [{ type: "query", key: "view", value: "bible-year" }],
        destination: "/library/bible-in-one-year/progress",
        permanent: false,
      },
      { source: "/biblebuddy-tv", destination: "/", permanent: false },
      { source: "/biblebuddy-tv/:path*", destination: "/", permanent: false },
      { source: "/study-groups", destination: "/bb-feed", permanent: false },
      { source: "/study-groups/:path*", destination: "/bb-feed", permanent: false },
      // The old Bible Trivia game was replaced by the new one (Bible Clue,
      // renamed Bible Trivia, 2026-11-23). Its hub, book list, book pages and
      // topic quizzes open the new game with the book picked. Chapter pages
      // (/bible-trivia/<book>/<chapter>) stay: they play the new game on that
      // chapter and still log trivia_chapter_completed for daily tasks.
      { source: "/bible-trivia", destination: "/bible-study-games/clue", permanent: false },
      { source: "/bible-trivia/books", destination: "/bible-study-games/clue", permanent: false },
      { source: "/bible-trivia/people", destination: "/bible-study-games/clue", permanent: false },
      { source: "/bible-trivia/people/:path*", destination: "/bible-study-games/clue", permanent: false },
      { source: "/bible-trivia/abraham", destination: "/bible-study-games/clue?book=genesis&chapters=12,13,14,15,16,17,18,19,20,21,22", permanent: false },
      { source: "/bible-trivia/moses", destination: "/bible-study-games/clue?book=exodus", permanent: false },
      { source: "/bible-trivia/jesus", destination: "/bible-study-games/clue?book=matthew", permanent: false },
      { source: "/bible-trivia/god", destination: "/bible-study-games/clue?book=genesis", permanent: false },
      { source: "/bible-trivia/song-of-songs", destination: "/bible-study-games/clue?book=song-of-solomon", permanent: false },
      { source: "/bible-trivia/:book", destination: "/bible-study-games/clue?book=:book", permanent: false },
      // Android is public on Google Play since 2026-11-22. /android was the
      // two-step tester page; every link to it (the welcome emails among
      // them) now goes straight to the listing. Not permanent, so the path
      // can come back. app/android/page.tsx redirects too, as a fallback.
      { source: "/android", destination: "https://play.google.com/store/apps/details?id=net.mybiblebuddy.app", permanent: false },
      // The same short door for iPhone (Louis, 2026-11-22): mybiblebuddy.net/ios.
      { source: "/ios", destination: "https://apps.apple.com/app/id6822155944", permanent: false },
      { source: "/iphone", destination: "https://apps.apple.com/app/id6822155944", permanent: false },
      // The Bible reader lives at lowercase /bible. Capital /Bible was a
      // half-finished rename: ecc877d17 renamed the index route in git,
      // core.ignorecase made the directory rename a no-op on Windows, and later
      // commits (f9197d985, 798694ad0) re-added the chapter route under capital
      // Bible. Git ended up recording app/bible/page.tsx next to
      // app/Bible/[book]/[chapter]/page.tsx, so in production /bible served the
      // index and 404'd on chapters while /Bible did the exact opposite.
      //
      // Both routes now live under lowercase app/bible. These redirects keep the
      // capital URLs alive, and not only for bookmarks: group posts published by
      // the recurring-series cron and weekly report emails already went out with
      // hard-coded /Bible links, so those live on in the database and in
      // people's inboxes for good.
      { source: "/Bible", destination: "/bible", permanent: true },
      { source: "/Bible/:book/:chapter", destination: "/bible/:book/:chapter", permanent: true },

      // The Bible in One Year front door (Louis, 2026-11-04).
      //
      // The Library refactor made every study guide share one layout, but it
      // rebuilt the Library route only. This path is where readers actually
      // arrive - the dashboard, the Plans tab, the back button in the chapter
      // reader, the weekly newsletter and group mentions all point here - and
      // it still rendered the old 862-line hero-and-week-accordions page. So
      // the one page nobody saw was the one that got fixed.
      //
      // A redirect rather than a rewrite of that page: the old implementation
      // stays in git untouched, and this is one line to take back out if the
      // new overview turns out to be missing something it did.
      //
      // Temporary on purpose. A 301 is cached by browsers for good, and this
      // is a routing decision we may want to reverse.
      {
        source: "/reading-plans/bible-in-one-year",
        destination: "/library/bible-in-one-year/progress",
        permanent: false,
      },

      // Proverbs' shareable page (2026-10-06). Doing this here rather than with
      // redirect() inside app/study/[slug]/page.tsx: by the time that component
      // runs the response has already started streaming, so Next falls back to a
      // meta refresh with a one second delay, which link preview crawlers do not
      // follow. A config redirect is a real 308 before any rendering happens.
      { source: "/study/wisdom-of-proverbs", destination: "/devotionals/wisdom-of-proverbs", permanent: true },
      { source: "/bible-study-hub/character-studies/who-is-leah", destination: "/blog/who-is-leah", permanent: true },
      { source: "/bible-study-hub/character-studies/who-is-jezebel", destination: "/blog/who-is-jezebel", permanent: true },
      { source: "/bible-study-hub/christian-foundations/what-does-the-bible-say-about-anxiety", destination: "/blog/what-does-the-bible-say-about-anxiety", permanent: true },
      { source: "/bible-study-hub/christian-foundations/5-things-holding-men-back-from-god", destination: "/blog/5-things-holding-men-back-from-god", permanent: true },
      { source: "/bible-study-hub/bible-insights/how-to-defend-the-bible", destination: "/blog/how-to-defend-the-bible", permanent: true },
      { source: "/bible-study-hub/bible-insights/what-is-the-bible", destination: "/blog/what-is-the-bible", permanent: true },
      { source: "/bible-study-hub/bible-insights/why-so-many-bible-translations", destination: "/blog/why-so-many-bible-translations", permanent: true },
      { source: "/bible-study-tips/why-bible-study-is-hard", destination: "/blog/why-bible-study-is-hard", permanent: true },
      { source: "/bible-study-tips/how-to-read-the-bible", destination: "/blog/how-to-read-the-bible", permanent: true },
      { source: "/bible-study-tips/a-simple-bible-highlighting-system", destination: "/blog/a-simple-bible-highlighting-system", permanent: true },
      { source: "/bible-study-hub/christian-foundations/what-is-hell", destination: "/blog/what-is-hell", permanent: true },
      { source: "/bible-study-hub/christian-foundations/what-is-heaven", destination: "/blog/what-is-heaven", permanent: true },
      { source: "/bible-study-hub/christian-foundations/why-so-many-denominations", destination: "/blog/why-so-many-denominations", permanent: true },
      { source: "/bible-study-hub/verse-breakdowns/your-body-is-a-temple", destination: "/blog/your-body-is-a-temple", permanent: true },
      { source: "/bible-study-hub/verse-breakdowns/building-self-control", destination: "/blog/building-self-control", permanent: true },
      { source: "/bible-study-hub/verse-breakdowns/salt-and-light", destination: "/blog/salt-and-light", permanent: true },
      { source: "/bible-study-hub/character-studies/luke", destination: "/blog/luke", permanent: true },
      { source: "/bible-study-hub/character-studies/moses", destination: "/blog/moses", permanent: true },
      { source: "/bible-study-hub/character-studies/paul", destination: "/blog/paul", permanent: true },
      { source: "/bible-study-hub/christian-history/the-man-who-legalized-christianity", destination: "/blog/the-man-who-legalized-christianity", permanent: true },
      { source: "/bible-study-hub/christian-history/st-patrick", destination: "/blog/st-patrick", permanent: true },
      { source: "/bible-study-hub/christian-history/st-valentine", destination: "/blog/st-valentine", permanent: true },
    ];
  },
  async rewrites() {
    // Tracked links in comments and DMs.
    //
    // Content Buddy mints a short code per person and counts the click on the
    // way through, but its own address is a railway.app URL - and Louis found
    // it in his Instagram DMs on 26 September: "why is the link in IG DMs
    // saying life buddy not mybiblebuddy.net". A link under his name has to be
    // his domain, so mybiblebuddy.net/r/<code> is served straight through to
    // the counter, which then forwards to the page. Same click tracking, and
    // the reader only ever sees mybiblebuddy.net.
    return [
      {
        source: "/r/:code",
        destination: "https://life-buddy-production.up.railway.app/r/:code",
      },

      /**
       * The two files that make an https link open the app instead of Chrome.
       *
       * Apple and Google both insist on a fixed path under /.well-known, and
       * neither can be served from public/: Apple requires
       * Content-Type: application/json and an extensionless file in public/
       * goes out as octet-stream, while Next ignores dot-folders inside app/
       * so app/.well-known/ would never be routed at all.
       *
       * A rewrite rather than a redirect, deliberately. Apple's and Google's
       * fetchers do not follow redirects for these, so the real path has to
       * answer. See app/api/well-known/ and docs/DEEP_LINKS.md.
       */
      {
        source: "/.well-known/apple-app-site-association",
        destination: "/api/well-known/apple-app-site-association",
      },
      {
        source: "/.well-known/assetlinks.json",
        destination: "/api/well-known/assetlinks",
      },
    ];
  },
  async headers() {
    // Never let a phone keep an HTML document.
    //
    // The store app is a WKWebView pointed at this site, and iOS caches the
    // document it is given. The cached document names the previous build's
    // JavaScript, so the app goes on running old code after a deploy - and
    // quitting the app does not clear it. On 2026-10-17 four DM fixes and the
    // Bible lock unlock were all live on the website and none of them had
    // reached Louis's phone: "none of the DM shit went through, the 4 changes
    // we made."
    //
    // StaleBuildReloader notices and reloads, but it can only run if it is in
    // the document that was cached - a phone stuck on HTML older than the
    // reloader itself never self-heals, which is exactly the hole this closes.
    //
    // Only documents. sec-fetch-dest is "script" for the hashed chunks under
    // /_next/static and "image", "style" and so on for everything else, so
    // those keep their immutable caching and nothing is re-downloaded. Every
    // browser that matters has sent this header since 2019; one that does not
    // simply behaves as it did before.
    // English posts that now have a German version point at it (and the German blog at the English one).
    const germanPosts: string[] = (JSON.parse(readFileSync("./lib/i18n/content/blogIndex.de.json", "utf8")) as Array<{ slug: string }>).map((post) => post.slug);
    const hreflang = [
      {
        source: "/blog",
        headers: [{ key: "Link", value: '</de/blog>; rel="alternate"; hreflang="de", </blog>; rel="alternate"; hreflang="en"' }],
      },
      ...germanPosts.map((slug) => ({
        source: `/blog/${slug}`,
        headers: [{ key: "Link", value: `</de/blog/${slug}>; rel="alternate"; hreflang="de", </blog/${slug}>; rel="alternate"; hreflang="en"` }],
      })),
    ];
    return [
      ...hreflang,
      {
        source: "/:path*",
        has: [{ type: "header", key: "sec-fetch-dest", value: "document" }],
        headers: [{ key: "Cache-Control", value: "no-store, must-revalidate" }],
      },
    ];
  },
};

export default nextConfig;
