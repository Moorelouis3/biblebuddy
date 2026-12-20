"use client";

/**
 * The "Report a Problem" card that sits at the bottom of every app page
 * (mounted by AppShell under the page content), so people report from the
 * page where the problem actually happened - the report carries the current
 * page automatically. Louis, 2026-09-03.
 *
 * Reuses the exact pipeline of the Bible in One Year day reporter:
 * POST /api/messages/support-report, which opens a Messages conversation
 * with Louis and drops the report into it.
 */

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ModalShell } from "./ModalShell";
import { supabase } from "../lib/supabaseClient";
import type { MessageKey } from "../lib/i18n/messages/en";
import { useT } from "../lib/i18n/useT";

// `value` is what the report carries to Louis and stays English; `labelKey`
// is what the reader sees in the list.
const REPORT_CATEGORIES: Array<{ value: string; labelKey: MessageKey }> = [
  { value: "App bug", labelKey: "shell.report.category.appBug" },
  { value: "Audio or video", labelKey: "shell.report.category.audioVideo" },
  { value: "Study Notes", labelKey: "shell.report.category.studyNotes" },
  { value: "Trivia", labelKey: "shell.report.category.trivia" },
  { value: "Billing or upgrade", labelKey: "shell.report.category.billing" },
  { value: "Account or login", labelKey: "shell.report.category.account" },
  { value: "Other", labelKey: "shell.report.category.other" },
];

/**
 * A human name for the page being reported, from its path. `label` goes into
 * the report and stays English; `labelKey` is the same name for the reader.
 */
function pageLabel(pathname: string): { label: string; labelKey: MessageKey | null } {
  const rules: Array<[string, string, MessageKey]> = [
    ["/dashboard", "Home", "shell.report.page.home"],
    ["/reading", "Bible Reader", "shell.report.page.reader"],
    ["/bible", "Bible Reader", "shell.report.page.reader"],
    ["/plan", "Plan Day", "shell.report.page.planDay"],
    ["/plans", "Plans", "shell.report.page.plans"],
    ["/devotionals", "Plans", "shell.report.page.plans"],
    ["/bible-study-games", "Games", "shell.report.page.games"],
    ["/bible-trivia", "Bible Trivia", "shell.report.page.trivia"],
    ["/study-groups", "Study Group", "shell.report.page.studyGroup"],
    ["/verse-of-the-day", "Verse of the Day", "shell.report.page.verseOfTheDay"],
    ["/events", "Community Event", "shell.report.page.event"],
    ["/notes", "Notes", "shell.report.page.notes"],
    ["/chat", "BB Chat", "shell.report.page.chat"],
    ["/messages", "Messages", "shell.report.page.messages"],
    ["/settings", "Settings", "shell.report.page.settings"],
    ["/profile", "Profile", "shell.report.page.profile"],
  ];
  for (const [prefix, label, labelKey] of rules) {
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) return { label, labelKey };
  }
  return { label: pathname, labelKey: null };
}

/**
 * trigger: draw your own button in place of the card (the Bible Trivia lobby,
 * where the app's card is hidden); category: which category it opens on.
 */
export default function ReportProblemCard({ trigger, category: startCategory }: { trigger?: (open: () => void) => ReactNode; category?: string } = {}) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const t = useT();
  const [isOpen, setIsOpen] = useState(false);
  const [category, setCategory] = useState(
    startCategory && REPORT_CATEGORIES.some((c) => c.value === startCategory) ? startCategory : REPORT_CATEGORIES[0].value,
  );
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const page = useMemo(() => pageLabel(pathname), [pathname]);
  const area = page.label;

  function close() {
    if (submitting) return;
    setIsOpen(false);
    setError(null);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    if (!message.trim()) {
      setError(t("shell.report.error.empty"));
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session?.access_token) {
        throw new Error(t("shell.report.error.signIn"));
      }
      const response = await fetch("/api/messages/support-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          category,
          area,
          message,
          source: "Report Problem Card",
          currentUrl:
            typeof window !== "undefined" ? window.location.pathname + window.location.search : pathname,
        }),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok) {
        throw new Error(payload?.error || t("shell.report.error.failed"));
      }
      setIsOpen(false);
      setMessage("");
      const conversationId = typeof payload?.conversationId === "string" ? payload.conversationId : null;
      if (conversationId) {
        router.push(`/messages/${conversationId}`);
      } else {
        window.alert(t("shell.report.saved"));
      }
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : t("shell.report.error.failed"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {trigger ? trigger(() => setIsOpen(true)) : (
      <div className="bb-report-problem mx-auto w-full max-w-[960px] px-4 pb-6">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="bb-cv-card relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border border-[rgba(15,23,42,0.12)] p-4 text-left shadow-sm outline-none transition hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:ring-[var(--bb-accent,#2f7fe8)] active:scale-[0.99] sm:p-5"
          style={{
            backgroundColor: "var(--bb-cv-light-bg, #fdf6e9)",
            backgroundImage: "url(/verse-of-the-day/verse-bg-05-cream-gold-clouds.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center bottom",
            backgroundRepeat: "no-repeat",
          }}
        >
          <span
            className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/80 text-2xl shadow-sm backdrop-blur-sm"
            aria-hidden="true"
          >
            🛟
          </span>
          <span className="bb-cv-game-text min-w-0 flex-1">
            <span className="block text-base font-black text-[#111827] sm:text-lg">{t("shell.report.card.title")}</span>
            <span className="mt-0.5 block text-xs font-semibold text-[#334155]">
              {t("shell.report.card.body")}
            </span>
          </span>
          <span
            className="bb-cv-cta hidden shrink-0 items-center rounded-lg bg-[#111827] px-5 py-2.5 text-xs font-black uppercase tracking-wide sm:flex"
            style={{ color: "#ffffff" }}
          >
            {t("shell.report.card.cta")}
          </span>
        </button>
      </div>
      )}

      <ModalShell isOpen={isOpen} onClose={close} backdropColor="bg-black/55">
        <div className="mx-4 w-full max-w-lg rounded-[28px] border border-[var(--bb-card-border,#dbe7f4)] bg-white p-5 text-left shadow-2xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--bb-accent,#2f7fe8)]">
                {t("shell.report.eyebrow")}
              </p>
              <h2 className="mt-2 text-2xl font-black leading-tight text-[var(--bb-text-primary,#111827)]">
                {t("shell.report.title")}
              </h2>
              <p className="mt-2 text-sm font-medium leading-6 text-[var(--bb-text-secondary,#4b5563)]">
                {t("shell.report.subtitle")}
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--bb-surface-soft,#f4f8ff)] text-xl font-bold text-[var(--bb-text-secondary,#4b5563)] transition hover:bg-[var(--bb-accent-soft,#eaf5ff)]"
              aria-label={t("shell.report.close")}
            >
              ×
            </button>
          </div>

          {/* The page is captured for you - that is the whole point of the
              card living on every page. */}
          <div className="mt-4 rounded-[20px] border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-surface-soft,#f8fbff)] px-4 py-3">
            <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[var(--bb-accent,#2f7fe8)]">
              {t("shell.report.from")}
            </p>
            <p className="mt-1 text-sm font-black text-[var(--bb-text-primary,#111827)]">{page.labelKey ? t(page.labelKey) : area}</p>
            <p className="mt-1 break-all text-xs font-medium text-[var(--bb-text-muted,#6b7280)]">{pathname}</p>
          </div>

          <form className="mt-5 grid gap-4" onSubmit={submit}>
            <label className="grid gap-2 text-sm font-bold text-[var(--bb-text-primary,#111827)]">
              {t("shell.report.type")}
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-white px-4 py-3 text-sm font-semibold text-[var(--bb-text-primary,#111827)] outline-none transition focus:border-[var(--bb-accent,#2f7fe8)]"
              >
                {REPORT_CATEGORIES.map((option) => (
                  <option key={option.value} value={option.value}>
                    {t(option.labelKey)}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-sm font-bold text-[var(--bb-text-primary,#111827)]">
              {t("shell.report.what")}
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                rows={6}
                placeholder={t("shell.report.placeholder")}
                className="rounded-[22px] border border-[var(--bb-card-border,#dbe7f4)] bg-white px-4 py-3 text-sm font-medium leading-6 text-[var(--bb-text-primary,#111827)] outline-none transition placeholder:text-[var(--bb-text-muted,#6b7280)] focus:border-[var(--bb-accent,#2f7fe8)]"
              />
            </label>

            {error ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                {error}
              </div>
            ) : null}

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={close}
                className="rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-white px-5 py-3 text-sm font-black text-[var(--bb-text-secondary,#4b5563)] transition hover:bg-[var(--bb-surface-soft,#f8fbff)]"
              >
                {t("shell.report.cancel")}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-2xl bg-[#111827] px-5 py-3 text-sm font-black shadow-sm transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
                style={{ color: "#ffffff" }}
              >
                {submitting ? t("shell.report.sending") : t("shell.report.send")}
              </button>
            </div>
          </form>
        </div>
      </ModalShell>
    </>
  );
}
