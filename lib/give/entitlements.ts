import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Bible Buddy Give — the one place that says what a membership level gets
 * (Louis's decisions, Jan 1 2027, Notion pages 01 and 07).
 *
 * Every feature asks THIS module, never profile_stats directly, so web
 * (Stripe) and iOS (Apple IAP, later) memberships behave identically:
 * payments set give_tier through applyGiveTier below, and everything else
 * only ever reads the tier.
 *
 * $5  supporter      — badge, unlimited game hearts, 30 Lil Louis/day
 * $15 partner        — + exclusive themes, streak protection, 75/day
 * $25 study_partner  — + one paperback monthly (fulfillment is manual)
 * $50 legacy_partner — hardcover Collector's Edition instead of paperback
 */

export const GIVE_TIERS = ["supporter", "partner", "study_partner", "legacy_partner"] as const;
export type GiveTier = (typeof GIVE_TIERS)[number];

export const TIER_PRICES_USD: Record<GiveTier, number> = {
  supporter: 5,
  partner: 15,
  study_partner: 25,
  legacy_partner: 50,
};

/** The community badge each tier carries (give_badge column). */
export const TIER_BADGES: Record<GiveTier, string> = {
  supporter: "give_supporter",
  partner: "give_partner",
  study_partner: "give_study_partner",
  legacy_partner: "give_legacy_partner",
};

export function isGiveTier(value: unknown): value is GiveTier {
  return typeof value === "string" && (GIVE_TIERS as readonly string[]).includes(value);
}

/** Lil Louis questions per day (approved: guest 10, free 10, $5 30, $15+ 75). */
export function louisDailyLimitFor(tier: GiveTier | null, fallback: { free: number; supporter: number; partner: number }): number {
  if (!tier) return fallback.free;
  if (tier === "supporter") return fallback.supporter;
  return fallback.partner;
}

/** Every paying level has unlimited game hearts (page 01). */
export function unlimitedHeartsFor(tier: GiveTier | null): boolean {
  return tier !== null;
}

/** Exclusive themes and streak protection start at Partner (page 01). */
export function partnerBenefitsFor(tier: GiveTier | null): boolean {
  return tier !== null && tier !== "supporter";
}

export type GiveProfile = {
  tier: GiveTier | null;
  status: string | null;
  /** Legacy pro flag kept for compatibility — counts as supporter-level. */
  legacyPaid: boolean;
};

/** Read one user's membership. Fail soft: any error reads as no membership. */
export async function readGiveProfile(admin: SupabaseClient, userId: string): Promise<GiveProfile> {
  try {
    const { data } = await admin
      .from("profile_stats")
      .select("give_tier, give_status, is_paid, membership_status")
      .eq("user_id", userId)
      .maybeSingle();
    const tier = isGiveTier(data?.give_tier) && data?.give_status !== "canceled" ? data.give_tier : null;
    const legacyPaid = Boolean(data?.is_paid) || ["supporter", "pro"].includes(String(data?.membership_status ?? ""));
    return { tier, status: (data?.give_status as string | null) ?? null, legacyPaid };
  } catch {
    return { tier: null, status: null, legacyPaid: false };
  }
}

/**
 * The ONE write path for membership changes, whatever the payment source
 * (Stripe webhook, Apple IAP later, or Louis by hand in SQL). Sets the
 * tier, the matching give_badge, and keeps the legacy is_paid flag in
 * step so everything older (hearts isSupporter) honors the membership.
 * Passing tier null removes the membership and its badge.
 */
export async function applyGiveTier(
  admin: SupabaseClient,
  userId: string,
  tier: GiveTier | null,
  extras: { status?: string; stripeCustomerId?: string; stripeSubscriptionId?: string } = {},
): Promise<void> {
  // is_paid: set on join; on cancel, clear it only when nothing legacy
  // (membership_status supporter/pro, e.g. Louis himself) still grants it.
  let isPaid = tier !== null;
  if (tier === null) {
    const { data } = await admin.from("profile_stats").select("membership_status").eq("user_id", userId).maybeSingle();
    isPaid = ["supporter", "pro"].includes(String(data?.membership_status ?? ""));
  }
  const update: Record<string, unknown> = {
    give_tier: tier,
    give_badge: tier ? TIER_BADGES[tier] : null,
    give_status: extras.status ?? (tier ? "active" : "canceled"),
    is_paid: isPaid,
    ...(tier ? { give_since: new Date().toISOString() } : {}),
    ...(extras.stripeCustomerId ? { stripe_customer_id: extras.stripeCustomerId } : {}),
    ...(extras.stripeSubscriptionId ? { stripe_subscription_id: extras.stripeSubscriptionId } : {}),
  };
  await admin.from("profile_stats").update(update).eq("user_id", userId);
}
