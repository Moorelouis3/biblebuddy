import type { Metadata } from "next";
import LandingPage from "../page";
import GermanPage from "@/components/i18n/LanguagePage";
import { GERMAN_IS_PUBLIC } from "@/lib/i18n/language";

/**
 * Bible Buddy auf Deutsch: the landing page, in German, at /de.
 *
 * The same page as / (app/page.tsx), shown through GermanPage, so there is
 * one landing page to keep up, not two. This is the address for German
 * flyers, QR codes and, once German is open to everyone, German search.
 *
 * Kept out of search results until GERMAN_IS_PUBLIC is switched on
 * (lib/i18n/language.ts): until then most of the app is still partly English
 * and a German stranger arriving from Google would meet that.
 */

const TITLE = "Bible Buddy – die Bibel verstehen, Tag für Tag";
const DESCRIPTION =
  "Bible Buddy hilft dir, die Bibel zu lesen und zu verstehen: Bibelstudien, Erklärungen zu jedem Kapitel, Bibelquiz und eine Gemeinschaft, die mit dir liest. Kostenlos.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/de",
    languages: { en: "/", de: "/de", "x-default": "/" },
  },
  // The banner people see when /de (or biblebuddy.de, which forwards here) is shared.
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    locale: "de_DE",
    url: "/de",
    images: [{ url: "/og/de-banner.jpg", width: 1200, height: 600, alt: "Bible Buddy: Hilft dir, die Bibel besser zu verstehen. Eine kostenlose App für dein Bibelstudium." }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og/de-banner.jpg"] },
  robots: GERMAN_IS_PUBLIC ? undefined : { index: false, follow: true },
};

export default function GermanLandingPage() {
  return (
    <GermanPage>
      <LandingPage />
    </GermanPage>
  );
}
