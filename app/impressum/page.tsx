import type { Metadata } from "next";
import Link from "next/link";

/**
 * Impressum: the legal notice every German website must carry (§ 5 DDG,
 * § 18 Abs. 2 MStV). Added 2026-11-29 when German was opened to everyone;
 * address from Louis the same day.
 *
 * German only, on purpose: it is a German legal requirement. Linked from the
 * landing page footer so it is reachable from the public site.
 */

export const metadata: Metadata = {
  title: "Impressum – Bible Buddy",
  description: "Impressum und Kontakt von Bible Buddy.",
  alternates: { canonical: "/impressum" },
};

const NAME = "Louis Moore";
const STREET = "Niederwerrner Straße 14";
const CITY = "97421 Schweinfurt";
const EMAIL = "support@mybiblebuddy.net";

export default function ImpressumPage() {
  return (
    <main lang="de" className="min-h-screen bg-white px-4 py-12 text-gray-900">
      <article className="mx-auto max-w-2xl">
        <Link href="/de" className="text-sm font-semibold text-[#0056FD]">
          ← Bible Buddy
        </Link>
        <h1 className="mt-4 text-3xl font-black">Impressum</h1>

        <section className="mt-8">
          <h2 className="text-lg font-bold">Angaben gemäß § 5 DDG</h2>
          <p className="mt-2 leading-relaxed">
            {NAME}
            <br />
            {STREET}
            <br />
            {CITY}
            <br />
            Deutschland
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-bold">Kontakt</h2>
          <p className="mt-2 leading-relaxed">
            E-Mail:{" "}
            <a href={`mailto:${EMAIL}`} className="font-semibold text-[#0056FD] underline">
              {EMAIL}
            </a>
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-bold">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
          <p className="mt-2 leading-relaxed">
            {NAME}
            <br />
            {STREET}
            <br />
            {CITY}
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-bold">Verbraucherstreitbeilegung</h2>
          <p className="mt-2 leading-relaxed">
            Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
            teilzunehmen.
          </p>
        </section>

        <p className="mt-10 text-sm text-gray-500">
          <Link href="/privacy" className="underline">
            Datenschutz
          </Link>
          {" · "}
          <Link href="/terms" className="underline">
            Nutzungsbedingungen
          </Link>
        </p>
      </article>
    </main>
  );
}
