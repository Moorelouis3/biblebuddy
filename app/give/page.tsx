"use client";

/**
 * Bible Buddy Give — the giving page (Notion: Bible Buddy Partners pages
 * 01–03). Mission first, costs explained honestly, the four approved
 * membership levels, no payment buttons yet: payments are a later phase,
 * so the page says memberships open soon.
 *
 * Reachable by URL for Louis's review even while GIVE_LIVE is false; no
 * card, menu entry or link points here until that switch is flipped.
 * Approved copy rules: no guilt, no fabricated impact claims, no nonprofit
 * or tax-deductibility implications, no sales-heavy tone.
 */

import Link from "next/link";
import { useT } from "../../lib/i18n/useT";

const GOLD = "#d9a13e";
const mix = (color: string, percent: number) => `color-mix(in srgb, ${color} ${percent}%, transparent)`;

const TIERS = [
  { nameKey: "give.tier.supporter.name", lineKey: "give.tier.supporter.line", price: 5 },
  { nameKey: "give.tier.partner.name", lineKey: "give.tier.partner.line", price: 15 },
  { nameKey: "give.tier.study.name", lineKey: "give.tier.study.line", price: 25 },
  { nameKey: "give.tier.legacy.name", lineKey: "give.tier.legacy.line", price: 50 },
] as const;

export default function GivePage() {
  const t = useT();
  return (
    <main className="mx-auto w-full max-w-2xl px-4 pb-28 pt-8 sm:pt-12">
      <div className="flex flex-col items-center text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/give/bible-buddy-give-card.png" alt="" className="h-36 w-auto sm:h-44" style={{ filter: "drop-shadow(0 6px 16px rgba(0,0,0,.35))" }} />
        <h1 className="mt-4 text-[32px] font-black leading-tight text-[var(--bb-text-primary,#1c2733)] sm:text-[40px]">
          {t("give.page.headline")}
        </h1>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[var(--bb-text-secondary,#44505c)] sm:text-[17px]">
          {t("give.page.mission")}
        </p>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[var(--bb-text-secondary,#44505c)] sm:text-[17px]">
          {t("give.page.costs")}
        </p>
      </div>

      <section
        className="mt-8 rounded-2xl p-4 sm:p-5"
        style={{ background: "var(--bb-surface-soft,#eef2f7)", boxShadow: `inset 0 0 0 1px ${mix(GOLD, 35)}` }}
      >
        <h2 className="text-[17px] font-black text-[var(--bb-text-primary,#1c2733)]">{t("give.page.freeTitle")}</h2>
        <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--bb-text-secondary,#44505c)]">{t("give.page.freeLine")}</p>
      </section>

      <section className="mt-8">
        <h2 className="text-center text-[22px] font-black text-[var(--bb-text-primary,#1c2733)] sm:text-[26px]">
          {t("give.page.tiersTitle")}
        </h2>
        <p className="mt-2 text-center text-[14px] text-[var(--bb-text-secondary,#44505c)]">{t("give.page.tiersSoon")}</p>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {TIERS.map((tier) => (
            <div
              key={tier.nameKey}
              className="rounded-2xl p-4"
              style={{ background: "var(--bb-card,#ffffff)", boxShadow: `inset 0 0 0 1px ${mix(GOLD, 40)}, 0 6px 16px rgba(0,0,0,.08)` }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[17px] font-black text-[var(--bb-text-primary,#1c2733)]">{t(tier.nameKey)}</h3>
                <span className="text-[15px] font-black" style={{ color: GOLD }}>
                  ${tier.price}
                  <span className="text-[11px] font-bold text-[var(--bb-text-muted,#6b7786)]">/mo</span>
                </span>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--bb-text-secondary,#44505c)]">{t(tier.lineKey)}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="mt-8 text-center text-[12px] leading-relaxed text-[var(--bb-text-muted,#6b7786)]">
        {t("give.page.honest")}
      </p>

      <div className="mt-8 text-center">
        <Link
          href="/dashboard"
          className="inline-block rounded-full px-6 py-2.5 text-[14px] font-black"
          style={{ background: "var(--bb-button,#0056FD)", color: "var(--bb-button-text,#ffffff)" }}
        >
          ← Bible Buddy
        </Link>
      </div>
    </main>
  );
}
