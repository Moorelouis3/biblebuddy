"use client";

import { useState } from "react";
import { NEW_BUDDY_DAYS, resolveUserBadge } from "../lib/userBadges";
import { ModalShell } from "./ModalShell";
import { LouisAvatar } from "./LouisAvatar";
import { useT } from "../lib/i18n/useT";
import type { MessageKey } from "../lib/i18n/messages/en";

export default function UserBadge({
  customBadge,
  isPaid,
  groupRole,
  proExpiresAt,
  joinedAt,
  topTenRank,
  className = "",
  skinId: _skinId,
}: {
  customBadge?: string | null;
  isPaid?: boolean | null;
  groupRole?: string | null;
  proExpiresAt?: string | null;
  /** When the account was made: shows New Buddy for the first two weeks. */
  joinedAt?: string | null;
  /** 1-10 while in this week's top ten: shows Top Buddy ahead of any other label. */
  topTenRank?: number | null;
  className?: string;
  skinId?: string | null;
}) {
  const badge = resolveUserBadge({ customBadge, isPaid, groupRole, proExpiresAt, joinedAt, topTenRank });
  const [open, setOpen] = useState(false);
  const t = useT();
  void _skinId;

  if (!badge) return null;

  // Shown in the reader's language, picked by the badge's key. The top-ten
  // version of Top Buddy is the only one whose title differs from its label;
  // its title is the one with the rank in it.
  const label = t(`misc.badge.${badge.key}.label` as MessageKey);
  const isTopTen = badge.key === "top_buddy" && badge.title !== badge.label;
  const title = isTopTen ? t("misc.badge.topTen.title", { rank: topTenRank ?? "" }) : label;
  const description = isTopTen
    ? t("misc.badge.topTen.description")
    : t(`misc.badge.${badge.key}.description` as MessageKey, { days: NEW_BUDDY_DAYS });

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
        }}
        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium transition hover:opacity-90 ${badge.className} ${className}`.trim()}
      >
        <span aria-hidden="true">{badge.emoji}</span>
        <span>{label}</span>
      </button>

      <ModalShell isOpen={open} onClose={() => setOpen(false)} backdropColor="bg-black/60">
        <div
          className="mx-4 w-full max-w-sm rounded-3xl border border-transparent bg-white p-5 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <LouisAvatar mood={badge.louisMood} size={56} />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">{t("misc.badge.header")}</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${badge.className}`}>
                    <span aria-hidden="true">{badge.emoji}</span>
                    <span>{label}</span>
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="h-9 w-9 rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
            >
              ×
            </button>
          </div>

          <div className="mt-4 rounded-2xl bg-gray-50 px-4 py-3">
            <p className="text-sm font-semibold text-gray-900">{title}</p>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{description}</p>
          </div>
        </div>
      </ModalShell>
    </>
  );
}
