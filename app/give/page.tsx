"use client";

/**
 * Bible Buddy Give — single-membership giving page (Louis, Jan 1 2027,
 * final model). ONE membership, $5/month, five benefits for everyone.
 * THREE ways to pay: monthly subscription, one-time contribution (one
 * month per complete $5 under $100), lifetime at $100+.
 *
 * Reachable by URL for Louis's review even while GIVE_LIVE is false; no
 * card, menu entry or link points here until that switch is flipped.
 * Payments are server-gated: while game_config give_payments is 'off'
 * the API answers 503 and this page shows the "open soon" line.
 * Approved copy rules: no guilt, no fabricated impact claims, no
 * nonprofit or tax-deductibility implications, no sales-heavy tone.
 */

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useT } from "../../lib/i18n/useT";
import { isNativeApp } from "../../lib/nativeApp";
import { supabase } from "../../lib/supabaseClient";

const GOLD = "#d9a13e";
const LIFETIME_MIN_USD = 100;
const mix = (color: string, percent: number) => `color-mix(in srgb, ${color} ${percent}%, transparent)`;

const AMOUNTS = [5, 10, 15, 25, 50, 100] as const;

const BENEFITS = [
  { icon: "🏅", key: "give.benefit.badge" },
  { icon: "❤️", key: "give.benefit.hearts" },
  { icon: "💬", key: "give.benefit.louis" },
  { icon: "🎨", key: "give.benefit.themes" },
  { icon: "🔥", key: "give.benefit.streak" },
] as const;

type Membership = { active: boolean; kind: "recurring" | "prepaid" | "lifetime" | null; expiresAt: string | null };

export default function GivePage() {
  const t = useT();
  const [busy, setBusy] = useState(false);
  const [notOpenYet, setNotOpenYet] = useState(false);
  const [amount, setAmount] = useState<number>(5);
  const [custom, setCustom] = useState<string>("");
  const [useCustom, setUseCustom] = useState(false);
  const [membership, setMembership] = useState<Membership | null>(null);
  // Apple 3.1.1: no Stripe purchase UI inside the store builds until the
  // IAP build ships. Decided after mount so server and first client render
  // agree (the shell's user agent isn't known during SSR).
  const [nativeShell, setNativeShell] = useState(false);
  useEffect(() => {
    if (isNativeApp()) setNativeShell(true);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        const token = data.session?.access_token;
        if (!token) return;
        const res = await fetch("/api/give/membership", { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) return;
        const body = (await res.json()) as Membership;
        if (!cancelled) setMembership(body);
      } catch {
        /* status line is optional */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const chosenUsd = useMemo(() => {
    if (!useCustom) return amount;
    const n = Math.floor(Number(custom));
    return Number.isFinite(n) && n > 0 ? n : 0;
  }, [useCustom, amount, custom]);

  const isLifetime = chosenUsd >= LIFETIME_MIN_USD;
  const months = isLifetime ? 0 : Math.floor(chosenUsd / 5);
  const validAmount = chosenUsd >= 5 && chosenUsd <= 10000;

  /**
   * Stripe checkout. Server-gated: while give_payments is 'off' the API
   * answers 503 and this shows the "open soon" line — the page is
   * complete today and payments stay off until launch.
   */
  const checkout = async (payload: { kind: "subscription" } | { kind: "one_time"; amountUsd: number }) => {
    setBusy(true);
    setNotOpenYet(false);
    try {
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (!token) {
        window.location.href = "/login?next=/give";
        return;
      }
      const res = await fetch("/api/give/checkout", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => ({}))) as { url?: string };
      if (res.ok && body.url) {
        window.location.href = body.url;
        return;
      }
      setNotOpenYet(true);
    } catch {
      setNotOpenYet(true);
    } finally {
      setBusy(false);
    }
  };

  const oneTimeLabel = !validAmount
    ? t("give.once.invalid")
    : isLifetime
      ? t("give.once.buttonLifetime").replace("{amount}", String(chosenUsd))
      : months === 1
        ? t("give.once.button1").replace("{amount}", String(chosenUsd))
        : t("give.once.button").replace("{amount}", String(chosenUsd)).replace("{months}", String(months));

  const statusLine =
    membership?.active && membership.kind === "lifetime"
      ? t("give.status.lifetime")
      : membership?.active && membership.kind === "prepaid" && membership.expiresAt
        ? t("give.status.prepaid").replace("{date}", new Date(membership.expiresAt).toLocaleDateString())
        : membership?.active
          ? t("give.status.monthly")
          : null;

  if (nativeShell) {
    // Neutral, no prices, no purchase controls, no pointer to the website
    // (steering is its own App Review problem outside the US storefront).
    return (
      <main className="mx-auto flex w-full max-w-2xl flex-col items-center px-4 pb-28 pt-16 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/give/bible-buddy-give-card.png" alt="" className="h-32 w-auto" />
        <h1 className="mt-4 text-[26px] font-black text-[var(--bb-text-primary,#1c2733)]">{t("give.page.headline")}</h1>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--bb-text-secondary,#44505c)]">{t("give.page.freeLine")}</p>
        <Link
          href="/dashboard"
          className="mt-8 inline-block rounded-full px-6 py-2.5 text-[14px] font-black"
          style={{ background: "var(--bb-button,#0056FD)", color: "var(--bb-button-text,#ffffff)" }}
        >
          ← Bible Buddy
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-2xl px-4 pb-28 pt-8 sm:pt-12">
      {/* Hero — approved golden heart and open Bible artwork */}
      <div className="flex flex-col items-center text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/give/bible-buddy-give-card.png" alt="" className="h-36 w-auto sm:h-44" style={{ filter: "drop-shadow(0 6px 16px rgba(0,0,0,.35))" }} />
        <h1 className="mt-4 text-[32px] font-black leading-tight text-[var(--bb-text-primary,#1c2733)] sm:text-[40px]">
          {t("give.page.headline")}
        </h1>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[var(--bb-text-secondary,#44505c)] sm:text-[17px]">
          {t("give.page.mission")}
        </p>
      </div>

      {statusLine ? (
        <p
          className="mx-auto mt-5 w-fit rounded-full px-4 py-1.5 text-[13px] font-black"
          style={{ background: mix(GOLD, 18), color: "var(--bb-text-primary,#1c2733)", boxShadow: `inset 0 0 0 1px ${mix(GOLD, 45)}` }}
        >
          {statusLine}
        </p>
      ) : null}

      <section
        className="mt-8 rounded-2xl p-4 sm:p-5"
        style={{ background: "var(--bb-surface-soft,#eef2f7)", boxShadow: `inset 0 0 0 1px ${mix(GOLD, 35)}` }}
      >
        <h2 className="text-[17px] font-black text-[var(--bb-text-primary,#1c2733)]">{t("give.page.freeTitle")}</h2>
        <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--bb-text-secondary,#44505c)]">{t("give.page.freeLine")}</p>
      </section>

      {/* Membership — one card, five benefits */}
      <section className="mt-8">
        <div
          className="rounded-3xl p-5 sm:p-6"
          style={{ background: "var(--bb-card,#ffffff)", boxShadow: `inset 0 0 0 2px ${mix(GOLD, 55)}, 0 10px 28px rgba(0,0,0,.12)` }}
        >
          <div className="flex flex-col items-center text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/give/supporter-badge.png" alt="" className="h-40 w-auto sm:h-48" style={{ filter: "drop-shadow(0 8px 18px rgba(0,0,0,.28))" }} />
            <h2 className="mt-3 text-[24px] font-black text-[var(--bb-text-primary,#1c2733)] sm:text-[28px]">{t("give.member.title")}</h2>
            <p className="mt-1 text-[22px] font-black" style={{ color: GOLD }}>
              $5<span className="text-[13px] font-bold text-[var(--bb-text-muted,#6b7786)]">/{t("give.member.month")}</span>
            </p>
          </div>
          <ul className="mx-auto mt-4 flex max-w-md flex-col gap-2.5">
            {BENEFITS.map((benefit) => (
              <li key={benefit.key} className="flex items-start gap-2.5 text-left">
                <span aria-hidden className="text-[16px] leading-[22px]">{benefit.icon}</span>
                <span className="text-[14px] leading-snug text-[var(--bb-text-secondary,#44505c)]">{t(benefit.key)}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            disabled={busy}
            onClick={() => void checkout({ kind: "subscription" })}
            className="mt-5 w-full rounded-full px-4 py-3 text-[15px] font-black disabled:opacity-60"
            style={{ background: "var(--bb-button,#0056FD)", color: "var(--bb-button-text,#ffffff)" }}
          >
            {busy ? "…" : t("give.member.cta")}
          </button>
          <p className="mt-2 text-center text-[12px] text-[var(--bb-text-muted,#6b7786)]">{t("give.member.renews")}</p>
        </div>
      </section>

      {/* One-time contribution */}
      <section className="mt-10">
        <h2 className="text-center text-[22px] font-black text-[var(--bb-text-primary,#1c2733)] sm:text-[26px]">{t("give.once.title")}</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-[14px] leading-relaxed text-[var(--bb-text-secondary,#44505c)]">
          {t("give.once.line")}
        </p>
        <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-7 sm:gap-2.5">
          {AMOUNTS.map((value) => {
            const selected = !useCustom && amount === value;
            const lifetimeChip = value >= LIFETIME_MIN_USD;
            return (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setUseCustom(false);
                  setAmount(value);
                }}
                className="rounded-2xl px-2 py-2.5 text-center"
                style={{
                  background: selected ? (lifetimeChip ? GOLD : "var(--bb-button,#0056FD)") : "var(--bb-card,#ffffff)",
                  color: selected ? "#ffffff" : "var(--bb-text-primary,#1c2733)",
                  boxShadow: lifetimeChip
                    ? `inset 0 0 0 2px ${GOLD}, 0 4px 12px ${mix(GOLD, 35)}`
                    : `inset 0 0 0 1px ${mix(GOLD, 40)}, 0 4px 10px rgba(0,0,0,.06)`,
                }}
              >
                <span className="block text-[15px] font-black">${value}</span>
                <span className="block text-[10px] font-bold opacity-80">
                  {lifetimeChip ? t("give.once.lifetimeChip") : t("give.once.monthsChip").replace("{months}", String(value / 5))}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setUseCustom(true)}
            className="rounded-2xl px-2 py-2.5 text-center"
            style={{
              background: useCustom ? "var(--bb-button,#0056FD)" : "var(--bb-card,#ffffff)",
              color: useCustom ? "#ffffff" : "var(--bb-text-primary,#1c2733)",
              boxShadow: `inset 0 0 0 1px ${mix(GOLD, 40)}, 0 4px 10px rgba(0,0,0,.06)`,
            }}
          >
            <span className="block text-[15px] font-black">{t("give.once.other")}</span>
            <span className="block text-[10px] font-bold opacity-80">USD</span>
          </button>
        </div>

        {useCustom ? (
          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="text-[16px] font-black text-[var(--bb-text-primary,#1c2733)]">$</span>
            <input
              inputMode="numeric"
              pattern="[0-9]*"
              value={custom}
              onChange={(event) => setCustom(event.target.value.replace(/[^0-9]/g, ""))}
              placeholder="5"
              className="w-32 rounded-xl px-3 py-2 text-center text-[16px] font-black"
              style={{ background: "var(--bb-card,#ffffff)", boxShadow: `inset 0 0 0 1px ${mix(GOLD, 45)}`, color: "var(--bb-text-primary,#1c2733)" }}
            />
          </div>
        ) : null}

        <p className="mt-3 text-center text-[13px] font-bold text-[var(--bb-text-secondary,#44505c)]">
          {validAmount
            ? isLifetime
              ? t("give.once.lifetimeLabel")
              : months === 1
                ? t("give.once.monthsLabel1")
                : t("give.once.monthsLabel").replace("{months}", String(months))
            : t("give.once.minLine")}
        </p>
        {validAmount && !isLifetime && chosenUsd % 5 !== 0 ? (
          <p className="mt-1 text-center text-[12px] text-[var(--bb-text-muted,#6b7786)]">
            {t("give.once.remainder").replace("{rest}", String(chosenUsd % 5))}
          </p>
        ) : null}

        <button
          type="button"
          disabled={busy || !validAmount}
          onClick={() => void checkout({ kind: "one_time", amountUsd: chosenUsd })}
          className="mt-4 w-full rounded-full px-4 py-3 text-[15px] font-black disabled:opacity-60"
          style={{
            background: isLifetime && validAmount ? GOLD : "var(--bb-button,#0056FD)",
            color: "#ffffff",
          }}
        >
          {busy ? "…" : oneTimeLabel}
        </button>
        <p className="mt-2 text-center text-[12px] text-[var(--bb-text-muted,#6b7786)]">{t("give.once.noRenew")}</p>

        <div
          className="mt-6 rounded-2xl p-4 text-center sm:p-5"
          style={{ background: mix(GOLD, 12), boxShadow: `inset 0 0 0 1px ${mix(GOLD, 40)}` }}
        >
          <h3 className="text-[16px] font-black text-[var(--bb-text-primary,#1c2733)]">{t("give.lifetime.title")}</h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--bb-text-secondary,#44505c)]">{t("give.lifetime.line")}</p>
        </div>

        {notOpenYet ? (
          <p className="mt-4 text-center text-[13px] font-bold text-[var(--bb-text-secondary,#44505c)]">{t("give.page.notOpenYet")}</p>
        ) : null}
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
