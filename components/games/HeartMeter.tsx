"use client";

import { useT } from "../../lib/i18n/useT";
import type { HeartsHook } from "@/lib/hearts/useHearts";

/**
 * The hearts row shown in the games area (Supporter project Step 2).
 *
 * Renders nothing while enforcement is off in game_config, so shipping this
 * component changes nothing visible until the switch is flipped. Supporters
 * see the infinity badge instead of a count.
 */
export default function HeartMeter({ hearts, compact = false }: { hearts: HeartsHook; compact?: boolean }) {
  const t = useT();
  const s = hearts.state;
  if (!s || !s.enforced) return null;

  if (s.unlimited) {
    return (
      <div
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-bold"
        style={{ background: "rgba(231,76,92,.14)", color: "#ff8597", border: "1px solid rgba(231,76,92,.35)" }}
        title={t("games.hearts.unlimited")}
      >
        <span aria-hidden="true">❤️</span>
        <span>∞</span>
        {!compact ? <span className="ml-0.5 font-semibold opacity-90">{t("games.hearts.unlimited")}</span> : null}
      </div>
    );
  }

  const max = Math.max(1, s.max);
  const have = Math.max(0, Math.min(max, s.hearts ?? max));
  const row =
    max <= 8 ? (
      <span className="tracking-[1px]" aria-label={`${have}/${max} ${t("games.hearts.label")}`}>
        {Array.from({ length: max }, (_, i) => (
          <span key={i} aria-hidden="true" style={{ opacity: i < have ? 1 : 0.25, filter: i < have ? "none" : "grayscale(1)" }}>
            ❤️
          </span>
        ))}
      </span>
    ) : (
      <span>
        <span aria-hidden="true">❤️</span> {have}/{max}
      </span>
    );

  return (
    <div
      className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[13px] font-bold"
      style={{ background: "rgba(0,0,0,.35)", color: "var(--bb-text-primary,#fff6e3)", border: "1px solid rgba(255,255,255,.12)" }}
    >
      {row}
      {!compact ? (
        <span className="text-[11.5px] font-semibold text-[var(--bb-text-secondary,#e9dcc6)]">
          {have >= max ? t("games.hearts.full") : hearts.countdown ? t("games.hearts.next", { time: hearts.countdown }) : null}
        </span>
      ) : null}
    </div>
  );
}
