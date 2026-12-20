"use client";

/**
 * "Finish your account to join in" - shown when a guest (or an incomplete
 * account) tries to post in the group or join a community study
 * (Louis, 2026-09-04). Fixes everything inline: full name, profile photo
 * (avatars bucket, same as the comment section's gate), and for guests an
 * email + password attached to the SAME user via auth.updateUser, so no
 * progress is ever lost. Depending on project settings Supabase may email a
 * confirmation link before the address becomes active.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { ModalShell } from "./ModalShell";
import { supabase } from "../lib/supabaseClient";
import { checkFullAccount, hasFullName, type AccountGateState } from "../lib/accountGate";
import { useT } from "../lib/i18n/useT";
import type { MessageKey } from "../lib/i18n/messages/en";

/**
 * The English phrases callers already pass, mapped to whole-sentence titles,
 * so those screens show German without changing. A new caller should pass
 * `actionKey` instead; a phrase with no entry falls back to the generic title.
 */
const KNOWN_ACTION_TITLES: Record<string, MessageKey> = {
  "join the study": "misc.accountGate.title.joinStudy",
  "join the discussion": "misc.accountGate.title.joinDiscussion",
  "share your reflection": "misc.accountGate.title.shareReflection",
};

/**
 * The one-line way to use the gate: call ensureFullAccount() at the top of
 * a gated action and bail when it returns false - the modal takes over.
 * Render accountGateModal anywhere in the component's tree (it portals).
 */
export function useAccountGate(
  actionLabel: string,
  actionKey?: MessageKey,
  /**
   * requireEmail: false asks only for a name and a picture (Louis, 2026-12-20:
   * a guest who came in from a church email comments once those are in; the
   * email is asked for when they log out, to save their progress).
   */
  options?: { requireEmail?: boolean },
) {
  const requireEmail = options?.requireEmail !== false;
  const [gate, setGate] = useState<AccountGateState | null>(null);
  const [open, setOpen] = useState(false);
  // Resolves when the modal closes, so the caller can carry straight on with
  // the action instead of making the person press the button twice
  // (2026-09-19, Louis: joining should finish in one go).
  const pending = useRef<((ok: boolean) => void) | null>(null);

  const settle = useCallback((ok: boolean) => {
    setOpen(false);
    const resolve = pending.current;
    pending.current = null;
    resolve?.(ok);
  }, []);

  const ensureFullAccount = useCallback(async () => {
    const full = await checkFullAccount();
    const state = requireEmail
      ? full
      : { ...full, ok: Boolean(full.userId) && !full.missing.name && !full.missing.photo, missing: { ...full.missing, email: false } };
    if (state.ok) return true;
    setGate(state);
    setOpen(true);
    return new Promise<boolean>((resolve) => {
      pending.current?.(false);
      pending.current = resolve;
    });
  }, [requireEmail]);

  const accountGateModal = (
    <AccountRequiredModal
      isOpen={open}
      onClose={() => settle(false)}
      gate={gate}
      actionLabel={actionLabel}
      actionKey={actionKey}
      onCompleted={() => settle(true)}
    />
  );

  return { ensureFullAccount, accountGateModal };
}

export default function AccountRequiredModal({
  isOpen,
  onClose,
  gate,
  actionLabel,
  actionKey,
  onCompleted,
}: {
  isOpen: boolean;
  onClose: () => void;
  gate: AccountGateState | null;
  /** What they were trying to do, e.g. "post in the group". English; kept for older callers. */
  actionLabel: string;
  /**
   * The whole title as a message key, e.g. "misc.accountGate.title.joinStudy".
   * Wins over actionLabel when given, so the title reads right in every language.
   */
  actionKey?: MessageKey;
  /** Called when the account is complete - the caller can retry the action. */
  onCompleted: (gate: AccountGateState) => void;
}) {
  const t = useT();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** Shown instead of a raw error when the email belongs to another account. */
  const [emailTaken, setEmailTaken] = useState(false);
  const [emailPendingConfirm, setEmailPendingConfirm] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  useEffect(() => {
    if (!isOpen || !gate) return;
    const parts = gate.displayName.split(/\s+/);
    setFirstName(parts[0] && parts[0].toLowerCase() !== "user" ? parts[0] : "");
    setLastName(parts.slice(1).join(" "));
    setPhotoPreview(gate.profileImageUrl);
    setPhotoFile(null);
    setError(null);
    setEmailTaken(false);
    setEmailPendingConfirm(false);
  }, [isOpen, gate]);

  if (!gate) return null;

  async function save() {
    if (saving || !gate?.userId) return;
    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    if (!hasFullName(fullName)) {
      setError(t("misc.accountGate.errName"));
      return;
    }
    if (!photoPreview && !photoFile) {
      setError(t("misc.accountGate.errPhoto"));
      return;
    }
    if (gate.missing.email && (!email.trim() || password.trim().length < 6)) {
      setError(t("misc.accountGate.errEmailPassword"));
      return;
    }
    if (gate.missing.email && !agreedToTerms) {
      setError(t("misc.accountGate.errTerms"));
      return;
    }
    setSaving(true);
    setEmailTaken(false);
    setError(null);
    try {
      let imageUrl = gate.profileImageUrl;
      if (photoFile) {
        const ext = photoFile.name.split(".").pop() || "jpg";
        const path = `${gate.userId}/avatar.${ext}`;
        const { error: uploadError } = await supabase.storage
          .from("avatars")
          .upload(path, photoFile, { upsert: true });
        if (uploadError) throw uploadError;
        imageUrl = supabase.storage.from("avatars").getPublicUrl(path).data.publicUrl;
      }

      const { error: profileError } = await supabase.from("profile_stats").upsert(
        { user_id: gate.userId, display_name: fullName, username: fullName, profile_image_url: imageUrl },
        { onConflict: "user_id" },
      );
      if (profileError) throw profileError;

      if (gate.missing.email) {
        // Attaches the email to the SAME user id - study history carries over.
        const { error: authError } = await supabase.auth.updateUser({
          email: email.trim().toLowerCase(),
          password: password.trim(),
          data: {
            firstName: firstName.trim(),
            first_name: firstName.trim(),
            display_name: fullName,
            terms_accepted_at: new Date().toISOString(),
            terms_version: "2026-09-21",
          },
        });
        if (authError) throw authError;
      } else {
        await supabase.auth.updateUser({
          data: { firstName: firstName.trim(), first_name: firstName.trim(), display_name: fullName },
        });
      }

      const fresh = await checkFullAccount();
      if (!gate.missing.email && !fresh.missing.name && !fresh.missing.photo) {
        // Asked for name and picture only (requireEmail: false): that is done.
        onCompleted({ ...fresh, ok: true });
        onClose();
      } else if (fresh.ok) {
        onCompleted(fresh);
        onClose();
      } else if (fresh.missing.email) {
        // The address needs its confirmation link clicked first.
        setEmailPendingConfirm(true);
      } else {
        onCompleted(fresh);
        onClose();
      }
    } catch (saveError) {
      const raw = saveError instanceof Error ? saveError.message : "";
      /**
       * "That email is already registered" is the one failure here that is not
       * the person's mistake, and until 2026-10-26 it was shown as Supabase
       * wrote it, with no way forward.
       *
       * Anthony Elem hit it on 21 October and again on the 25th: "The app
       * acting like I don't exist keep asking for my email then when I put it
       * in to add post it tells me the email already exists." He has a 46-day
       * streak, 168 chapters and 49 answers on the account he is signed in to,
       * and an older dormant account holding the email he wants to use. Four
       * days stuck on a dead end.
       *
       * The honest message has to say the thing the old wording hid: logging
       * in with that email opens the OTHER account, and the reading he has
       * done here stays here. That is why this does not just offer a login
       * link - someone in his position needs to know the choice before they
       * make it, and to know that asking is a real option.
       */
      if (/already (been )?registered|already exists|email_exists/i.test(raw)) {
        setEmailTaken(true);
        setError(null);
      } else {
        setError(raw || t("misc.accountGate.errSave"));
      }
    } finally {
      setSaving(false);
    }
  }

  const rows: Array<[string, boolean]> = [
    [t("misc.accountGate.rowName"), !gate.missing.name],
    [t("misc.accountGate.rowEmail"), !gate.missing.email],
    [t("misc.accountGate.rowPhoto"), !gate.missing.photo],
  ];
  const titleKey = actionKey ?? KNOWN_ACTION_TITLES[actionLabel.trim()];
  const title = titleKey ? t(titleKey) : t("misc.accountGate.title.generic", { action: actionLabel });

  return (
    <ModalShell isOpen={isOpen} onClose={saving ? undefined : onClose} backdropColor="bg-black/55">
      <div className="mx-4 w-full max-w-md rounded-[28px] border border-[var(--bb-card-border,#dbe7f4)] bg-white p-5 text-left shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--bb-accent,#2f7fe8)]">
              {t("misc.accountGate.eyebrow")}
            </p>
            <h2 className="mt-2 text-xl font-black leading-tight text-[var(--bb-text-primary,#111827)]">
              {title}
            </h2>
            <p className="mt-2 text-sm font-medium leading-6 text-[var(--bb-text-secondary,#4b5563)]">
              {t("misc.accountGate.subtitle")}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--bb-surface-soft,#f4f8ff)] text-lg font-bold text-[var(--bb-text-secondary,#4b5563)]"
            aria-label={t("misc.common.close")}
          >
            ×
          </button>
        </div>

        <div className="mt-3 flex gap-3">
          {rows.map(([label, done]) => (
            <span
              key={label}
              className={`rounded-full px-2.5 py-1 text-[11px] font-black ${
                done ? "bg-emerald-50 text-emerald-700" : "bg-[var(--bb-surface-soft,#f4f8ff)] text-[var(--bb-text-secondary,#4b5563)]"
              }`}
            >
              {done ? "✓" : "○"} {label}
            </span>
          ))}
        </div>

        {emailPendingConfirm ? (
          <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
            {t("misc.accountGate.pendingConfirm")}
          </div>
        ) : (
          <div className="mt-4 grid gap-3">
            <div className="grid grid-cols-2 gap-3">
              <input
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                placeholder={t("misc.common.firstName")}
                className="rounded-xl border border-[var(--bb-card-border,#dbe7f4)] px-3 py-2.5 text-sm font-semibold outline-none focus:border-[var(--bb-accent,#2f7fe8)]"
              />
              <input
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                placeholder={t("misc.common.lastName")}
                className="rounded-xl border border-[var(--bb-card-border,#dbe7f4)] px-3 py-2.5 text-sm font-semibold outline-none focus:border-[var(--bb-accent,#2f7fe8)]"
              />
            </div>

            {gate.missing.email ? (
              <>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={t("misc.accountGate.email")}
                  className="rounded-xl border border-[var(--bb-card-border,#dbe7f4)] px-3 py-2.5 text-sm font-semibold outline-none focus:border-[var(--bb-accent,#2f7fe8)]"
                />
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={t("misc.accountGate.choosePassword")}
                  className="rounded-xl border border-[var(--bb-card-border,#dbe7f4)] px-3 py-2.5 text-sm font-semibold outline-none focus:border-[var(--bb-accent,#2f7fe8)]"
                />
                <label className="flex items-start gap-2 text-xs font-semibold leading-5 text-[var(--bb-text-secondary,#4b5563)]">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(event) => setAgreedToTerms(event.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0"
                  />
                  <span>
                    {t("misc.accountGate.termsBefore")}{" "}
                    <a href="/terms" target="_blank" rel="noopener noreferrer" className="underline">{t("misc.accountGate.termsLink")}</a>{t("misc.accountGate.termsBetween1")}{" "}
                    <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline">{t("misc.accountGate.privacyLink")}</a>{" "}
                    {t("misc.accountGate.termsBetween2")}{" "}
                    <a href="/community-guidelines" target="_blank" rel="noopener noreferrer" className="underline">{t("misc.accountGate.guidelinesLink")}</a>{t("misc.accountGate.termsAfter")}
                  </span>
                </label>
              </>
            ) : null}

            <label className="flex cursor-pointer items-center gap-3">
              {photoPreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photoPreview} alt="" className="h-12 w-12 rounded-full border border-[var(--bb-card-border,#dbe7f4)] object-cover" />
              ) : (
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--bb-surface-soft,#f4f8ff)] text-xl" aria-hidden="true">
                  📷
                </span>
              )}
              <span className="text-sm font-black text-[var(--bb-accent,#2f7fe8)]">
                {photoPreview ? t("misc.accountGate.changePhoto") : t("misc.accountGate.addPhoto")}
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0] || null;
                  setPhotoFile(file);
                  if (file) setPhotoPreview(URL.createObjectURL(file));
                }}
              />
            </label>

            {emailTaken ? (
              <div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-3 text-sm text-amber-900">
                <p className="font-black">{t("misc.accountGate.emailTakenTitle")}</p>
                <p className="font-medium leading-relaxed">
                  {t("misc.accountGate.emailTakenBody")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {/* Plain /login - the page does not read an email query
                      param, and a link that pretends to prefill and then does
                      not is worse than one that does not promise. */}
                  <a
                    href="/login"
                    className="rounded-xl bg-amber-900 px-4 py-2 text-xs font-black text-white" style={{ color: "#ffffff" }}
                  >
                    {t("misc.accountGate.signInThere")}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setEmailTaken(false);
                      setEmail("");
                    }}
                    className="rounded-xl border border-amber-300 bg-white px-4 py-2 text-xs font-black text-amber-900"
                  >
                    {t("misc.accountGate.useDifferentEmail")}
                  </button>
                </div>
                <p className="leading-relaxed">
                  {t("misc.accountGate.emailTakenHelp")}
                </p>
              </div>
            ) : null}

            {error ? (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm font-semibold text-rose-700">
                {error}
              </div>
            ) : null}

            <button
              type="button"
              onClick={() => void save()}
              disabled={saving || (gate.missing.email && !agreedToTerms)}
              className="mt-1 rounded-2xl bg-[#111827] px-5 py-3 text-sm font-black disabled:cursor-wait disabled:opacity-70"
              style={{ color: "#ffffff" }}
            >
              {saving ? t("misc.common.saving") : t("misc.accountGate.saveContinue")}
            </button>
          </div>
        )}
      </div>
    </ModalShell>
  );
}
