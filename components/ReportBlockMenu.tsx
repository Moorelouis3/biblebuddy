"use client";

import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { ModalShell } from "@/components/ModalShell";
import { BLOCKS_CHANGED_EVENT, blockUser, getUsersIBlocked, unblockUser } from "@/lib/userBlocks";
import { useT, type Translate } from "@/lib/i18n/useT";
import type { MessageKey } from "@/lib/i18n/messages/en";

// Report / block menu for community content (2026-09-21, App Store guideline
// 1.2). Drop it next to any post, comment, profile or member. It hides itself
// for your own content and when you're signed out.

export type ReportContentType =
  | "group_post"
  | "group_comment"
  | "series_comment"
  | "comment"
  | "profile"
  | "event_member"
  | "message"
  // The buddy feed (2026-10-17). It had its own report modal writing to a
  // post_reports table that no longer exists, so reporting a post there threw
  // and nothing was ever filed. Same vocabulary as everywhere else now, so the
  // admin review page reads one set of reasons rather than two.
  | "feed_post"
  | "feed_comment";

export const REPORT_REASONS = [
  "Spam",
  "Harassment or bullying",
  "Hate speech",
  "Sexual content",
  "Violence or threats",
  "False information",
  "Something else",
] as const;

/** What each reason shows. The English above is what is saved and what the admin page reads. */
const REPORT_REASON_KEYS: Record<(typeof REPORT_REASONS)[number], MessageKey> = {
  Spam: "misc.report.reason.spam",
  "Harassment or bullying": "misc.report.reason.harassment",
  "Hate speech": "misc.report.reason.hate",
  "Sexual content": "misc.report.reason.sexual",
  "Violence or threats": "misc.report.reason.violence",
  "False information": "misc.report.reason.false",
  "Something else": "misc.report.reason.other",
};

type Props = {
  targetUserId: string | null | undefined;
  targetName?: string | null;
  contentType: ReportContentType;
  contentId?: string | null;
  /** Pass when the parent already knows who is signed in; otherwise the session is read. */
  currentUserId?: string | null;
  /** Show the Block option (default true). */
  allowBlock?: boolean;
  /** Label for the report option, e.g. "Report post". */
  reportLabel?: string;
  /** Small dots for dense lists (comments/replies). */
  size?: "sm" | "md";
  /** Dot direction. Horizontal everywhere by default; the member profile's action row uses vertical. */
  orientation?: "horizontal" | "vertical";
  /** Override the block/unblock wording in the menu, e.g. "Buddy" instead of the member's name. */
  blockLabel?: string;
  className?: string;
  /** Which side the dropdown opens toward. */
  align?: "left" | "right";
  onBlocked?: () => void;
};

async function submitReport(input: {
  reporterId: string;
  reportedUserId: string;
  contentType: ReportContentType;
  contentId?: string | null;
  reason: string;
  note: string;
}, t: Translate): Promise<{ ok: boolean; error?: string }> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) return { ok: false, error: t("misc.report.signInToReport") };

  try {
    const response = await fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        reportedUserId: input.reportedUserId,
        contentType: input.contentType,
        contentId: input.contentId || "",
        reason: input.reason,
        note: input.note,
      }),
    });
    if (response.ok) return { ok: true };
    const payload = await response.json().catch(() => null);
    if (response.status < 500) return { ok: false, error: payload?.error || t("misc.report.couldNotSend") };
  } catch {
    // Network/server problem: fall through to the direct insert below.
  }

  // Fallback: RLS lets a signed-in user insert their own report directly.
  const note = input.note.replace(/[\r\n\t]+/g, " ").trim().slice(0, 1000);
  const tag = input.contentId ? `[${input.contentType}:${input.contentId}]` : `[${input.contentType}]`;
  const { error } = await supabase.from("buddy_reports").insert({
    reporter_user_id: input.reporterId,
    reported_user_id: input.reportedUserId,
    reason: `${tag} ${input.reason}${note ? ` — ${note}` : ""}`,
  });
  if (error) {
    console.error("[REPORTS] Direct insert error:", error);
    return { ok: false, error: t("misc.report.couldNotSendRetry") };
  }
  return { ok: true };
}

export default function ReportBlockMenu({
  targetUserId,
  targetName,
  contentType,
  contentId,
  currentUserId,
  allowBlock = true,
  reportLabel,
  size = "md",
  orientation = "horizontal",
  blockLabel,
  className = "",
  align = "right",
  onBlocked,
}: Props) {
  const [sessionUserId, setSessionUserId] = useState<string | null>(currentUserId ?? null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [blockOpen, setBlockOpen] = useState(false);
  const [reason, setReason] = useState<string>("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reported, setReported] = useState(false);
  const [blockedByMe, setBlockedByMe] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const t = useT();

  const viewerId = currentUserId !== undefined ? currentUserId : sessionUserId;
  const name = (targetName || "").trim() || t("misc.report.thisUser");

  useEffect(() => {
    if (currentUserId !== undefined) return;
    let cancelled = false;
    void supabase.auth.getSession().then(({ data }) => {
      if (!cancelled) setSessionUserId(data.session?.user?.id ?? null);
    });
    return () => {
      cancelled = true;
    };
  }, [currentUserId]);

  useEffect(() => {
    if (!viewerId || !targetUserId || !allowBlock) return;
    let cancelled = false;
    const refresh = () => {
      void getUsersIBlocked({ userId: viewerId }).then((ids) => {
        if (!cancelled) setBlockedByMe(ids.has(targetUserId));
      });
    };
    refresh();
    window.addEventListener(BLOCKS_CHANGED_EVENT, refresh);
    return () => {
      cancelled = true;
      window.removeEventListener(BLOCKS_CHANGED_EVENT, refresh);
    };
  }, [viewerId, targetUserId, allowBlock]);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (event: MouseEvent | TouchEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [menuOpen]);

  if (!viewerId || !targetUserId || viewerId === targetUserId) return null;

  // Clicks and keys inside the menu/modals (which portal but still bubble
  // through React) must not reach clickable parent cards: feed cards open the
  // post on click and on Enter/Space.
  function stop(event: React.SyntheticEvent) {
    event.stopPropagation();
  }

  function openReport() {
    setMenuOpen(false);
    setReason("");
    setNote("");
    setError(null);
    setReported(false);
    setReportOpen(true);
  }

  function closeReport() {
    setReportOpen(false);
  }

  async function handleSubmitReport() {
    if (!viewerId || !targetUserId || !reason || busy) return;
    setBusy(true);
    setError(null);
    const result = await submitReport({
      reporterId: viewerId,
      reportedUserId: targetUserId,
      contentType,
      contentId,
      reason,
      note,
    }, t);
    setBusy(false);
    if (!result.ok) {
      setError(result.error || t("misc.report.couldNotSend"));
      return;
    }
    setReported(true);
  }

  async function handleBlock() {
    if (!targetUserId || busy) return;
    setBusy(true);
    setError(null);
    const result = await blockUser(targetUserId);
    setBusy(false);
    if (!result.ok) {
      setError(result.error || t("misc.report.couldNotBlock"));
      return;
    }
    setBlockedByMe(true);
    setBlockOpen(false);
    onBlocked?.();
  }

  async function handleUnblock() {
    if (!targetUserId || busy) return;
    setBusy(true);
    const result = await unblockUser(targetUserId);
    setBusy(false);
    setMenuOpen(false);
    if (result.ok) setBlockedByMe(false);
  }

  const buttonSize = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const dotSize = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  const defaultReportLabel =
    contentType === "profile"
      ? t("misc.report.reportName", { name })
      : contentType === "event_member"
        ? t("misc.report.report")
        : contentType === "group_post"
          ? t("misc.report.reportPost")
          : t("misc.report.reportComment");

  return (
    <div
      ref={menuRef}
      className={`${/\babsolute\b/.test(className) ? "" : "relative "}inline-flex ${className}`}
      onClick={stop}
      onMouseDown={stop}
      onTouchStart={stop}
      onKeyDown={stop}
    >
      <button
        type="button"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setMenuOpen((open) => !open);
        }}
        className={`flex ${buttonSize} items-center justify-center rounded-full text-[var(--bb-text-muted,#9ca3af)] transition hover:bg-[var(--bb-surface-soft,#f3f4f6)] hover:text-[var(--bb-text-secondary,#4b5563)]`}
        aria-label={t("misc.report.moreOptions")}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
      >
        <svg className={dotSize} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {orientation === "vertical" ? (
            <>
              <circle cx="12" cy="5" r="1.8" />
              <circle cx="12" cy="12" r="1.8" />
              <circle cx="12" cy="19" r="1.8" />
            </>
          ) : (
            <>
              <circle cx="5" cy="12" r="1.8" />
              <circle cx="12" cy="12" r="1.8" />
              <circle cx="19" cy="12" r="1.8" />
            </>
          )}
        </svg>
      </button>

      {menuOpen && (
        <div
          role="menu"
          className={`absolute ${align === "right" ? "right-0" : "left-0"} top-full z-40 mt-1 w-56 overflow-hidden rounded-2xl border border-[var(--bb-card-border,#e5e7eb)] bg-[var(--bb-card,#ffffff)] p-1.5 text-left shadow-2xl`}
        >
          <button
            type="button"
            role="menuitem"
            onClick={openReport}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[var(--bb-text-primary,#111827)] transition hover:bg-[var(--bb-surface-soft,#f3f4f6)]"
          >
            <span aria-hidden="true">🚩</span>
            {reportLabel || defaultReportLabel}
          </button>
          {allowBlock &&
            (blockedByMe ? (
              <button
                type="button"
                role="menuitem"
                onClick={() => void handleUnblock()}
                disabled={busy}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[var(--bb-text-primary,#111827)] transition hover:bg-[var(--bb-surface-soft,#f3f4f6)] disabled:opacity-50"
              >
                <span aria-hidden="true">↩</span>
                {busy ? t("misc.report.unblocking") : t("misc.report.unblockName", { name: blockLabel || name })}
              </button>
            ) : (
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  setError(null);
                  setBlockOpen(true);
                }}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                <span aria-hidden="true">⛔</span>
                {t("misc.report.blockName", { name: blockLabel || name })}
              </button>
            ))}
        </div>
      )}

      <ModalShell isOpen={reportOpen} onClose={closeReport} backdropColor="bg-black/60" zIndex="z-[95]">
        <div
          className="mx-2 w-full max-w-md rounded-[28px] border border-[var(--bb-card-border,#e5e7eb)] bg-[var(--bb-card,#ffffff)] px-6 py-6 text-left text-[var(--bb-text-primary,#111827)] shadow-2xl"
          onClick={stop}
        >
          {reported ? (
            <>
              <h2 className="text-xl font-bold">{t("misc.report.thanksTitle")}</h2>
              <p className="mt-2 text-sm text-[var(--bb-text-secondary,#6b7280)]">
                {t("misc.report.thanksBody")}
              </p>
              {allowBlock && !blockedByMe && (
                <p className="mt-3 text-sm text-[var(--bb-text-secondary,#6b7280)]">
                  {t("misc.report.blockToo", { name })}
                </p>
              )}
              <div className="mt-6 flex gap-3">
                {allowBlock && !blockedByMe && (
                  <button
                    type="button"
                    onClick={() => {
                      setReportOpen(false);
                      setBlockOpen(true);
                    }}
                    className="flex-1 rounded-2xl border border-red-200 bg-[var(--bb-card,#ffffff)] px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    {t("misc.report.blockName", { name })}
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeReport}
                  className="flex-1 rounded-2xl bg-[var(--bb-button,#4a9b6f)] px-4 py-3 text-sm font-semibold text-[var(--bb-button-text,#ffffff)] transition hover:opacity-90"
                >
                  {t("misc.common.done")}
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 className="text-xl font-bold">{t("misc.report.report")}</h2>
              <p className="mt-2 text-sm text-[var(--bb-text-secondary,#6b7280)]">
                {contentType === "profile" || contentType === "event_member"
                  ? t("misc.report.whatsWrong.profile")
                  : contentType === "group_post"
                    ? t("misc.report.whatsWrong.post")
                    : t("misc.report.whatsWrong.comment")}
              </p>

              <div className="mt-4 space-y-2">
                {REPORT_REASONS.map((option) => (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-2.5 text-sm transition ${
                      reason === option
                        ? "border-[var(--bb-accent,#4a9b6f)] bg-[var(--bb-accent-soft,#eef7f1)]"
                        : "border-[var(--bb-card-border,#e5e7eb)] bg-[var(--bb-card,#ffffff)] hover:bg-[var(--bb-surface-soft,#f3f4f6)]"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`report-reason-${contentType}-${contentId || targetUserId}`}
                      checked={reason === option}
                      onChange={() => setReason(option)}
                      className="h-4 w-4 accent-[var(--bb-accent,#4a9b6f)]"
                    />
                    <span>{t(REPORT_REASON_KEYS[option])}</span>
                  </label>
                ))}
              </div>

              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                maxLength={1000}
                rows={3}
                placeholder={t("misc.report.notePlaceholder")}
                className="mt-4 w-full resize-none rounded-2xl border border-[var(--bb-card-border,#e5e7eb)] bg-[var(--bb-surface,#ffffff)] px-4 py-3 text-sm text-[var(--bb-text-primary,#111827)] placeholder-[var(--bb-text-muted,#9ca3af)] focus:outline-none focus:ring-2 focus:ring-[var(--bb-accent,#4a9b6f)]"
              />

              {error && <p className="mt-3 text-sm font-semibold text-red-600">{error}</p>}

              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={closeReport}
                  className="flex-1 rounded-2xl border border-[var(--bb-card-border,#e5e7eb)] bg-[var(--bb-card,#ffffff)] px-4 py-3 text-sm font-semibold text-[var(--bb-text-secondary,#374151)] transition hover:bg-[var(--bb-surface-soft,#f3f4f6)]"
                >
                  {t("misc.common.cancel")}
                </button>
                <button
                  type="button"
                  onClick={() => void handleSubmitReport()}
                  disabled={!reason || busy}
                  className="flex-1 rounded-2xl bg-[var(--bb-button,#4a9b6f)] px-4 py-3 text-sm font-semibold text-[var(--bb-button-text,#ffffff)] transition hover:opacity-90 disabled:opacity-50"
                >
                  {busy ? t("misc.common.sending") : t("misc.report.sendReport")}
                </button>
              </div>
            </>
          )}
        </div>
      </ModalShell>

      <ModalShell isOpen={blockOpen} onClose={() => setBlockOpen(false)} backdropColor="bg-black/60" zIndex="z-[95]">
        <div
          className="mx-2 w-full max-w-md rounded-[28px] border border-[var(--bb-card-border,#e5e7eb)] bg-[var(--bb-card,#ffffff)] px-6 py-6 text-left text-[var(--bb-text-primary,#111827)] shadow-2xl"
          onClick={stop}
        >
          <h2 className="text-xl font-bold">{t("misc.report.blockConfirmTitle", { name })}</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--bb-text-secondary,#6b7280)]">
            {t("misc.report.blockConfirmBody")}
          </p>
          {error && <p className="mt-3 text-sm font-semibold text-red-600">{error}</p>}
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => setBlockOpen(false)}
              className="flex-1 rounded-2xl border border-[var(--bb-card-border,#e5e7eb)] bg-[var(--bb-card,#ffffff)] px-4 py-3 text-sm font-semibold text-[var(--bb-text-secondary,#374151)] transition hover:bg-[var(--bb-surface-soft,#f3f4f6)]"
            >
              {t("misc.common.cancel")}
            </button>
            <button
              type="button"
              onClick={() => void handleBlock()}
              disabled={busy}
              className="flex-1 rounded-2xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
            >
              {busy ? t("misc.report.blocking") : t("misc.report.block")}
            </button>
          </div>
        </div>
      </ModalShell>
    </div>
  );
}
