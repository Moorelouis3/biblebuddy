import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Bible Buddy Give — single-membership model (Louis, Jan 1 2027, final).
 *
 * ONE membership. THREE payment options. FIVE benefits.
 * - Monthly:   $5/month auto-renewing (Stripe subscription, Apple IAP later).
 * - Prepaid:   one month per complete $5 of a one-time payment under $100.
 * - Lifetime:  any single payment of $100 or more.
 *
 * Every paying member gets the same five benefits: Supporter badge,
 * unlimited game hearts, 75 Lil Louis questions/day, exclusive membership
 * themes, and monthly streak protection (+3 grace days, capped at 5).
 *
 * This module is the ONE place that decides membership, so Stripe, Apple
 * IAP (later) and manual grants behave identically. profile_stats columns:
 * - give_tier              'supporter' while the membership is active, else null
 *                          (name kept for compatibility: hearts, Lil Louis and
 *                          streak code already read it)
 * - give_membership_kind   'recurring' | 'prepaid' | 'lifetime'
 * - give_expires_at        prepaid end (also banked while a subscription runs)
 * - give_badge             always 'give_supporter' for members
 *
 * Month-end handling (documented, per spec): prepaid time is calendar
 * months via addCalendarMonths below — the day-of-month is kept, and when
 * the target month is shorter the date clamps to that month's last day
 * (Jan 31 + 1 month = Feb 28/29). Extensions stack from the current expiry
 * when it is in the future, otherwise from now; purchased time is never
 * discarded.
 *
 * The superseded four-tier columns (give_tier values partner/study_partner/
 * legacy_partner, their badges) remain readable for history but are never
 * written again.
 */

export const GIVE_MEMBERSHIP_PRICE_USD = 5;
export const GIVE_BADGE = "give_supporter";
export const GIVE_LIFETIME_MIN_CENTS_DEFAULT = 10000; // $100, configurable in game_config

export type MembershipKind = "recurring" | "prepaid" | "lifetime";

export function isGiveTier(value: unknown): value is "supporter" {
  // Historical tiers still count as members until their subscriptions end.
  return typeof value === "string" && ["supporter", "partner", "study_partner", "legacy_partner"].includes(value);
}

/** One month per complete $5; $100+ (configurable) is lifetime. */
export function grantForAmount(amountCents: number, lifetimeMinCents = GIVE_LIFETIME_MIN_CENTS_DEFAULT): { lifetime: boolean; months: number } {
  if (amountCents >= lifetimeMinCents) return { lifetime: true, months: 0 };
  return { lifetime: false, months: Math.floor(amountCents / 500) };
}

/** Calendar months with month-end clamping (Jan 31 + 1mo = Feb 28/29). */
export function addCalendarMonths(from: Date, months: number): Date {
  const d = new Date(from.getTime());
  const day = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + months);
  const lastDay = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, lastDay));
  return d;
}

export type GiveMembership = {
  /** True while any membership (recurring, unexpired prepaid, lifetime) is active. */
  active: boolean;
  kind: MembershipKind | null;
  expiresAt: string | null;
  /** Legacy pro flag kept for compatibility — counts as member-level. */
  legacyPaid: boolean;
};

type MembershipRow = {
  give_tier?: unknown;
  give_status?: unknown;
  give_membership_kind?: unknown;
  give_expires_at?: unknown;
  is_paid?: unknown;
  membership_status?: unknown;
};

/** Resolve a profile row to a membership. Pure, shared by every reader. */
export function resolveMembership(row: MembershipRow | null): GiveMembership {
  const legacyPaid = Boolean(row?.is_paid) || ["supporter", "pro"].includes(String(row?.membership_status ?? ""));
  const kindRaw = String(row?.give_membership_kind ?? "");
  const kind: MembershipKind | null = ["recurring", "prepaid", "lifetime"].includes(kindRaw) ? (kindRaw as MembershipKind) : null;
  const expiresAt = typeof row?.give_expires_at === "string" ? row.give_expires_at : null;
  const hasTier = isGiveTier(row?.give_tier) && String(row?.give_status ?? "") !== "canceled";

  if (kind === "lifetime") return { active: true, kind, expiresAt: null, legacyPaid };
  if (kind === "prepaid") {
    const active = Boolean(expiresAt && Date.parse(expiresAt) > Date.now());
    return { active, kind, expiresAt, legacyPaid };
  }
  // recurring, or historical tier rows written before membership kinds existed
  return { active: hasTier, kind: hasTier ? (kind ?? "recurring") : kind, expiresAt, legacyPaid };
}

export async function readGiveMembership(admin: SupabaseClient, userId: string): Promise<GiveMembership> {
  try {
    const { data } = await admin
      .from("profile_stats")
      .select("give_tier, give_status, give_membership_kind, give_expires_at, is_paid, membership_status")
      .eq("user_id", userId)
      .maybeSingle();
    const membership = resolveMembership(data as MembershipRow | null);
    // Lazy expiry: an expired prepaid row is cleared the first time it is
    // read, so give_tier never stays truthy past the paid-for time.
    if (!membership.active && membership.kind === "prepaid" && isGiveTier((data as MembershipRow | null)?.give_tier)) {
      await removeMembership(admin, userId, "expired");
    }
    return membership;
  } catch {
    return { active: false, kind: null, expiresAt: null, legacyPaid: false };
  }
}

async function readRow(admin: SupabaseClient, userId: string): Promise<MembershipRow | null> {
  const { data } = await admin
    .from("profile_stats")
    .select("give_tier, give_status, give_membership_kind, give_expires_at, is_paid, membership_status")
    .eq("user_id", userId)
    .maybeSingle();
  return (data as MembershipRow | null) ?? null;
}

async function write(admin: SupabaseClient, userId: string, update: Record<string, unknown>): Promise<void> {
  await admin.from("profile_stats").update(update).eq("user_id", userId);
}

/** A $5/month subscription became (or stays) active. */
export async function activateRecurring(
  admin: SupabaseClient,
  userId: string,
  extras: { status?: string; stripeCustomerId?: string; stripeSubscriptionId?: string } = {},
): Promise<void> {
  const row = await readRow(admin, userId);
  // Lifetime is never downgraded by a subscription event.
  const kind = String(row?.give_membership_kind ?? "") === "lifetime" ? "lifetime" : "recurring";
  await write(admin, userId, {
    give_tier: "supporter",
    give_badge: GIVE_BADGE,
    give_status: extras.status ?? "active",
    give_membership_kind: kind,
    is_paid: true,
    give_since: new Date().toISOString(),
    ...(extras.stripeCustomerId ? { stripe_customer_id: extras.stripeCustomerId } : {}),
    ...(extras.stripeSubscriptionId ? { stripe_subscription_id: extras.stripeSubscriptionId } : {}),
  });
}

/**
 * A confirmed one-time payment. Months extend from the later of now and
 * the current expiry (never overwriting purchased time); while a
 * subscription is active the prepaid time stays banked and the kind stays
 * 'recurring' — endRecurring falls back to it. Lifetime wins permanently.
 */
export async function grantOneTime(admin: SupabaseClient, userId: string, grant: { lifetime: boolean; months: number }): Promise<void> {
  const row = await readRow(admin, userId);
  const current = resolveMembership(row);
  if (grant.lifetime || current.kind === "lifetime") {
    await write(admin, userId, {
      give_tier: "supporter",
      give_badge: GIVE_BADGE,
      give_status: "active",
      give_membership_kind: "lifetime",
      give_expires_at: null,
      is_paid: true,
      give_since: new Date().toISOString(),
    });
    return;
  }
  if (grant.months <= 0) return;
  const baseMs = Math.max(Date.now(), row?.give_expires_at ? Date.parse(String(row.give_expires_at)) : 0);
  const expires = addCalendarMonths(new Date(baseMs), grant.months).toISOString();
  const keepRecurring = current.kind === "recurring" && current.active;
  await write(admin, userId, {
    give_tier: "supporter",
    give_badge: GIVE_BADGE,
    give_status: "active",
    give_membership_kind: keepRecurring ? "recurring" : "prepaid",
    give_expires_at: expires,
    is_paid: true,
    give_since: new Date().toISOString(),
  });
}

/** Refund of a one-time payment: take back exactly that payment's grant. */
export async function revokeOneTime(admin: SupabaseClient, userId: string, granted: { lifetime: boolean; months: number }): Promise<void> {
  const row = await readRow(admin, userId);
  const current = resolveMembership(row);
  if (granted.lifetime) {
    // Fall back to any banked prepaid time; unrelated purchased time stays.
    const bankMs = row?.give_expires_at ? Date.parse(String(row.give_expires_at)) : 0;
    if (bankMs > Date.now()) {
      await write(admin, userId, { give_membership_kind: "prepaid", give_status: "active" });
    } else {
      await removeMembership(admin, userId, "refunded");
    }
    return;
  }
  if (granted.months > 0 && row?.give_expires_at) {
    const reduced = addCalendarMonths(new Date(Date.parse(String(row.give_expires_at))), -granted.months);
    if (reduced.getTime() > Date.now() || (current.kind === "recurring" && current.active)) {
      await write(admin, userId, { give_expires_at: reduced.toISOString() });
    } else {
      await removeMembership(admin, userId, "refunded");
    }
  }
}

/** Subscription ended. Banked prepaid time takes over; lifetime is untouched. */
export async function endRecurring(admin: SupabaseClient, userId: string): Promise<void> {
  const row = await readRow(admin, userId);
  const kind = String(row?.give_membership_kind ?? "");
  if (kind === "lifetime") return;
  const bankMs = row?.give_expires_at ? Date.parse(String(row.give_expires_at)) : 0;
  if (bankMs > Date.now()) {
    await write(admin, userId, { give_membership_kind: "prepaid", give_status: "active", stripe_subscription_id: null });
    return;
  }
  await removeMembership(admin, userId, "canceled");
}

/** Remove the membership and its badge; legacy pro (is_paid) is preserved. */
export async function removeMembership(admin: SupabaseClient, userId: string, status: string): Promise<void> {
  const row = await readRow(admin, userId);
  const legacyPaid = ["supporter", "pro"].includes(String(row?.membership_status ?? ""));
  await write(admin, userId, {
    give_tier: null,
    give_badge: null,
    give_status: status,
    give_membership_kind: null,
    give_expires_at: null,
    is_paid: legacyPaid,
  });
}
