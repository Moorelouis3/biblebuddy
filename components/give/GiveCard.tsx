"use client";

/**
 * The Bible Buddy Give dashboard card (Notion page 02, approved Jan 1 2027):
 * a native card in the approved dashboard slot directly after Quick Reads,
 * matching the game-card rows — same glass background, gold edge, icon,
 * title, one-line description and chevron. No prices, no sales text.
 * The whole card opens the Give page.
 *
 * Permanent for every web user since Jan 2 2027 (GIVE_CARD_LIVE).
 * Renders nothing inside the native app shell until the IAP build ships.
 */

import Link from "next/link";
import { useT } from "../../lib/i18n/useT";
import { GIVE_PATH, giveCardVisible } from "../../lib/giveConfig";

const GOLD = "#d9a13e";
const mix = (color: string, percent: number) => `color-mix(in srgb, ${color} ${percent}%, transparent)`;

export default function GiveCard({ onClick }: { onClick?: () => void }) {
  const t = useT();
  if (!giveCardVisible()) return null;
  return (
    <Link
      href={GIVE_PATH}
      onClick={onClick}
      className="group flex items-center gap-3 rounded-2xl p-3 transition hover:-translate-y-0.5 sm:gap-4 sm:p-4"
      style={{
        background: "var(--bb-card,rgba(28,20,16,.72))",
        boxShadow: `inset 0 0 0 1px ${mix(GOLD, 30)}, 0 8px 20px rgba(0,0,0,.3)`,
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
      }}
    >
      <span
        className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl sm:h-[92px] sm:w-[92px]"
        style={{ filter: "drop-shadow(0 4px 10px rgba(0,0,0,.45))" }}
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/give/bible-buddy-give-card.png" alt="" className="h-full w-full object-contain" />
      </span>
      <span className="hidden h-12 w-px shrink-0 sm:block" style={{ background: mix(GOLD, 35) }} aria-hidden="true" />
      <span className="min-w-0 flex-1">
        <span className="text-[19px] font-black leading-tight text-[var(--bb-text-primary,#fbf3e4)] sm:text-[22px]">
          {t("give.card.title")}
        </span>
        <span className="mt-0.5 block text-[13px] leading-snug text-[var(--bb-text-secondary,#e9dcc6)] sm:text-[15px]">
          {t("give.card.line")}
        </span>
      </span>
      <span
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full transition group-hover:translate-x-0.5"
        style={{ background: "var(--bb-surface-soft,rgba(0,0,0,.35))", boxShadow: `inset 0 0 0 1px ${mix("var(--bb-text-secondary,#e9dcc6)", 45)}` }}
        aria-hidden="true"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--bb-text-primary,#fbf3e4)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
      </span>
    </Link>
  );
}
