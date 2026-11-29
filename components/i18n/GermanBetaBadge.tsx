"use client";

import { useState } from "react";
import { ModalShell } from "../ModalShell";
import { useT } from "../../lib/i18n/useT";

/**
 * "🇩🇪 Beta" next to the Bible Buddy name while the app is in German (Louis,
 * 2026-11-29), so a German reader knows this is the first version. Tapping it
 * opens a short note: what Beta means and how to report a mistake.
 *
 * Shown only in German. English readers never see it.
 */
export default function GermanBetaBadge() {
  const t = useT();
  const [open, setOpen] = useState(false);
  if (t.language !== "de") return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("misc.beta.aria")}
        className="ml-2 inline-flex items-center gap-1 rounded-full border border-[var(--bb-card-border,rgba(255,255,255,0.25))] bg-[var(--bb-card,rgba(255,255,255,0.1))] px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-[var(--bb-text-primary,#f9fafb)] transition hover:opacity-80"
      >
        <span aria-hidden="true">🇩🇪</span>
        <span>{t("misc.beta.label")}</span>
      </button>

      <ModalShell isOpen={open} onClose={() => setOpen(false)} zIndex="z-[200]">
        <div className="w-[min(92vw,26rem)] rounded-3xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] p-6 text-[var(--bb-text-primary,#111827)] shadow-2xl">
          <p className="text-3xl" aria-hidden="true">
            🇩🇪
          </p>
          <h2 className="mt-2 text-xl font-black">{t("misc.beta.title")}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--bb-text-secondary,#4b5563)]">{t("misc.beta.body")}</p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--bb-text-secondary,#4b5563)]">{t("misc.beta.help")}</p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-5 w-full rounded-full bg-[var(--bb-accent,#0056FD)] px-4 py-2.5 text-sm font-black text-white transition hover:opacity-90"
          >
            {t("misc.beta.close")}
          </button>
        </div>
      </ModalShell>
    </>
  );
}
