import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

import AppShell from "@/components/AppShell";
import { APP_THEMES } from "@/lib/appThemes";
import { BIBLE_COVERS, BIBLE_COVER_STORAGE_KEY, COVER_EXCLUDED_EXACT, COVER_EXCLUDED_PREFIXES, bibleCoverCssVars } from "@/lib/bibleCovers";
import "./bible-covers-remap.generated.css";
import "./bible-covers.css";
import BibleCoverBackdrop from "@/components/BibleCoverBackdrop";
import { SmokeDeleteEffect } from "@/components/SmokeDeleteEffect";
import TrafficSourceCapture from "@/components/TrafficSourceCapture";
import AdSenseScript from "@/components/AdSenseScript";
import NativeExternalLinks from "@/components/NativeExternalLinks";
import NativeDeepLinks from "@/components/NativeDeepLinks";
import EmailArrivalRecorder from "@/components/EmailArrivalRecorder";
import StaleBuildReloader from "@/components/StaleBuildReloader";
import NativePlatformClass from "@/components/NativePlatformClass";
import { PostSuccessEffect } from "@/components/PostSuccessEffect";
import { AppToast } from "@/components/AppToast";
import { PointsPop } from "@/components/PointsPop";
import GlobalCreditFeedback from "@/components/GlobalCreditFeedback";
import { GlobalAudioPlayerProvider } from "@/components/GlobalAudioPlayer";
import { Analytics } from "@vercel/analytics/react"; // ✅ ADD THIS
// redeploy trigger

/**
 * The brand serif (Louis, 2026-10-13).
 *
 * Five places in this codebase ask for font-family "Playfair Display" and
 * nothing has ever loaded it, so all of them have really been Georgia. Rather
 * than change the look of the whole marketing site in passing, this exposes
 * the real face as a variable: next/font gives it a generated family name, so
 * a declaration naming the literal string "Playfair Display" still falls
 * through to Georgia exactly as it does today. Only the screens that ask for
 * var(--font-bb-serif) - the app welcome screen and the auth pages - get it.
 *
 * Self-hosted by next/font, which matters in a WebView on a phone: it arrives
 * with the page rather than after a round trip to Google.
 *
 * The file itself is in the repo (2026-12-13). next/font/google downloads it
 * during every build, and Google sometimes hands back files Turbopack cannot
 * resolve, which failed production builds. Do not move it back.
 */
const brandSerif = localFont({
  src: "./fonts/PlayfairDisplay-latin-600-800.woff2",
  weight: "600 800",
  style: "normal",
  adjustFontFallback: "Times New Roman",
  variable: "--font-bb-serif",
  display: "swap",
});

const siteUrl = new URL("https://www.mybiblebuddy.net");
const socialPreviewImage = new URL("/newsocialbanner.png", siteUrl).toString();
const socialTitle = "Bible Buddy, making Bible study easier...";
const socialDescription = "Bible Buddy, making Bible study easier...";
const socialImageAlt = "Bible Buddy, making Bible study easier...";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: socialTitle,
  description: socialDescription,
  verification: {
    google: "h6_7pgkLpwUqV9yc0v8w1kFAb_Ij9MlFKANXUFNecjw",
  },
  alternates: {
    canonical: siteUrl.toString(),
    // Lets browsers, Feedly and other readers auto-discover the blog feed.
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: "Bible Buddy Blog" }],
    },
  },
  icons: {
    icon: "/TherealiconforBB.png",
    apple: "/TherealiconforBB.png",
    shortcut: "/TherealiconforBB.png",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Bible Buddy",
  },
  openGraph: {
    title: socialTitle,
    description: socialDescription,
    type: "website",
    url: siteUrl.toString(),
    siteName: "Bible Buddy",
    images: [
      {
        url: socialPreviewImage,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: socialImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: socialDescription,
    images: [socialPreviewImage],
  },
  other: {
    "og:image:secure_url": socialPreviewImage,
    "twitter:image:alt": socialImageAlt,
    "p:domain_verify": "56de80934d28272fd86fcc8176074f43",
    // "The Content Buddy" Meta app. Facebook's Sharing Debugger warns this is
    // missing on every page without it; it only affects share statistics in
    // Insights, never how a preview looks. An app id is public by design - it
    // ships in the page's meta tags - so it is not a secret (2026-10-06).
    // Note: per-page metadata replaces `other` wholesale, so any page defining
    // its own must repeat this (see app/devotionals/wisdom-of-proverbs).
    "fb:app_id": "1293695119276480",
    // Keeps AdSense site ownership verifiable now that the ad script is
    // injected client-side (components/AdSenseScript.tsx).
    "google-adsense-account": "ca-pub-3367331224607676",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#F7FAFC",
};

// The palettes are generated from the real theme catalog at build time, so
// the pre-hydration script always knows every theme (all 11 came back on
// 2026-09-02) and a saved color theme paints before React without a blue flash.
const appThemeFirstPaintPalettes = JSON.stringify(
  Object.fromEntries(
    APP_THEMES.map((theme) => {
      const { id, name, isLocked, unlockRequirement, ...tokens } = theme;
      return [id, tokens];
    }),
  ),
);

const bibleCoverFirstPaint = JSON.stringify(
  Object.fromEntries(
    Object.values(BIBLE_COVERS).map((cover) => [
      cover.id,
      { base: cover.base, theme: cover.theme, vars: bibleCoverCssVars(cover) },
    ]),
  ),
);

const appThemeFirstPaintScript = `
(function () {
  try {
    var palettes = ${appThemeFirstPaintPalettes};
    // Colour themes are retired: always the Light base (see applyAppThemeToDocument).
    var themeId = "light";
    var root = document.documentElement;
    var style = root.style;
    var palette = palettes[themeId];
    var vars = {
      background: "--bb-background",
      surface: "--bb-surface",
      surfaceSoft: "--bb-surface-soft",
      card: "--bb-card",
      cardBorder: "--bb-card-border",
      textPrimary: "--bb-text-primary",
      textSecondary: "--bb-text-secondary",
      textMuted: "--bb-text-muted",
      accent: "--bb-accent",
      accentSoft: "--bb-accent-soft",
      button: "--bb-button",
      buttonText: "--bb-button-text",
      navBackground: "--bb-nav-background",
      navActive: "--bb-nav-active",
      navInactive: "--bb-nav-inactive",
      progressTrack: "--bb-progress-track",
      progressFill: "--bb-progress-fill"
    };

    root.dataset.bbTheme = themeId;
    delete root.dataset.bbSkin;
    delete root.dataset.bbBasicSkin;

    try {
      Object.keys(window.localStorage).forEach(function (key) {
        if (/skin|basic-skin|premium-skin/i.test(key)) {
          window.localStorage.removeItem(key);
        }
      });
    } catch (storageError) {}

    Object.keys(vars).forEach(function (key) {
      style.setProperty(vars[key], palette[key]);
    });
    style.removeProperty("--bb-skin-bg-image");
    style.removeProperty("--bb-skin-bg-image-mobile");
    style.removeProperty("--bb-skin-bg-image-desktop");
    style.removeProperty("--bb-skin-glow");
    style.removeProperty("--bb-skin-warm-glow");
    style.setProperty("--bb-reader-bg", palette.card);
    style.setProperty("--bb-reader-surface", palette.surface);
    style.setProperty("--bb-reader-border", palette.cardBorder);
    style.setProperty("--bb-reader-text", palette.textPrimary);
    style.setProperty("--bb-reader-secondary", palette.textSecondary);
    style.setProperty("--bb-reader-muted", palette.textMuted);
    style.setProperty("--background", palette.background);
    style.setProperty("--foreground", palette.textPrimary);
    // Bible Cover (lib/bibleCovers.ts): same tokens, painted over the theme's
    // before React, so a cover never flashes the plain theme first.
    var covers = ${bibleCoverFirstPaint};
    var coverId = window.localStorage.getItem("${BIBLE_COVER_STORAGE_KEY}");
    // Not on the marketing, sign-in and blog pages (isCoverExcludedPath).
    var path = window.location.pathname.replace(/[/]$/, "") || "/";
    var excludedExact = ${JSON.stringify(COVER_EXCLUDED_EXACT)};
    var excludedPrefixes = ${JSON.stringify(COVER_EXCLUDED_PREFIXES)};
    var excluded = excludedExact.indexOf(path) !== -1 || excludedPrefixes.some(function (p) { return path === p || path.indexOf(p + "/") === 0; });
    var cover = coverId && !excluded ? covers[coverId] : null;
    if (cover) {
      Object.keys(vars).forEach(function (key) {
        style.setProperty(vars[key], cover.theme[key]);
      });
      Object.keys(cover.vars).forEach(function (name) {
        style.setProperty(name, cover.vars[name]);
      });
      style.setProperty("--bb-reader-bg", cover.theme.card);
      style.setProperty("--bb-reader-surface", cover.theme.surface);
      style.setProperty("--bb-reader-border", cover.theme.cardBorder);
      style.setProperty("--bb-reader-text", cover.theme.textPrimary);
      style.setProperty("--bb-reader-secondary", cover.theme.textSecondary);
      style.setProperty("--bb-reader-muted", cover.theme.textMuted);
      style.setProperty("--background", cover.base);
      style.setProperty("--foreground", cover.theme.textPrimary);
      style.setProperty("color-scheme", "dark");
      root.dataset.bbCover = coverId;
      palette = { background: cover.base };
    }
    root.style.backgroundColor = palette.background;
    if (document.body) document.body.style.backgroundColor = palette.background;
    var themeMeta = document.querySelector('meta[name="theme-color"]') || document.createElement("meta");
    themeMeta.setAttribute("name", "theme-color");
    themeMeta.setAttribute("content", palette.background);
    if (!themeMeta.parentNode) document.head.appendChild(themeMeta);
  } catch (error) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={brandSerif.variable} suppressHydrationWarning>
      <head>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: appThemeFirstPaintScript }}
        />
      </head>
      <body
        className="antialiased bg-gray-50"
        suppressHydrationWarning
      >
        {/* The Bible Cover's scene: one layer for the whole app, mounted once
            here so navigating never stacks or restarts it. Draws nothing
            without a cover. */}
        <BibleCoverBackdrop />
        {/* Responsive bottom padding for banner - applied to main content */}
        <div className="flex flex-col min-h-screen w-full">
          <div className="flex-1 w-full">
            <GlobalAudioPlayerProvider>
              <AppShell>{children}</AppShell>
            </GlobalAudioPlayerProvider>
          </div>
        </div>
        <TrafficSourceCapture />
        {/* AdSense loads on the web only; native apps are ad-free. */}
        <AdSenseScript />
        <NativePlatformClass />
        {/* The app is a webview on the live site, and iOS will happily show
            yesterday's build forever. This notices and reloads. */}
        <StaleBuildReloader />
        <NativeExternalLinks />
        <NativeDeepLinks />
        <EmailArrivalRecorder />
        <SmokeDeleteEffect />
        <PostSuccessEffect />
        <AppToast />
        <PointsPop />
        <GlobalCreditFeedback />
        {/* Name + picture: ProfileCompletionGate, inside AppShell, since
            2026-11-19 (it replaced DisplayNamePromptGate, which sat here). */}
        {/* ✅ VERCEL ANALYTICS */}
        <Analytics />
      </body>
    </html>
  );
}
