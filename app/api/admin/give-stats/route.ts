import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

/**
 * Bible Buddy Give — financial reporting for Louis (single-membership
 * model, Jan 1 2027). Owner only, same gate as the other admin APIs.
 *
 * Distinguishes, per the approved spec:
 * - active recurring / prepaid / lifetime supporters, and the total
 * - monthly recurring revenue (recurring only — prepaid and lifetime
 *   payments are NEVER counted as MRR)
 * - one-time (prepaid) revenue, lifetime revenue, voluntary remainder,
 *   and total confirmed revenue
 * - outstanding prepaid time and expirations in the next 30 days
 * - subscription cancellations and a signup conversion rate
 * - lifetime supporters' Lil Louis usage (30d), for evaluating the $100
 *   threshold's long-term sustainability
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const ADMIN_EMAIL = "moorelouis3@gmail.com";
const MONTHLY_PRICE_USD = 5;

export async function GET(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !anonKey || !serviceKey) return NextResponse.json({ error: "Server not configured." }, { status: 500 });
  const token = request.headers.get("authorization")?.replace(/^Bearer /, "") || "";
  if (!token) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const auth = createClient(url, anonKey, { auth: { autoRefreshToken: false, persistSession: false } });
  const { data, error } = await auth.auth.getUser(token);
  if (error || (data.user?.email || "").toLowerCase() !== ADMIN_EMAIL) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }
  const admin = createClient(url, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });

  try {
    const nowIso = new Date().toISOString();
    const in30 = new Date(Date.now() + 30 * 86400000).toISOString();
    const since30 = new Date(Date.now() - 30 * 86400000).toISOString();

    const { data: members } = await admin
      .from("profile_stats")
      .select("user_id, give_tier, give_status, give_membership_kind, give_expires_at")
      .not("give_tier", "is", null);

    let recurring = 0;
    let prepaid = 0;
    let lifetime = 0;
    let expiring30 = 0;
    let outstandingDays = 0;
    const lifetimeIds: string[] = [];
    for (const row of members ?? []) {
      const kind = String(row.give_membership_kind ?? "");
      const expMs = row.give_expires_at ? Date.parse(String(row.give_expires_at)) : 0;
      if (kind === "lifetime") {
        lifetime += 1;
        lifetimeIds.push(String(row.user_id));
      } else if (kind === "prepaid") {
        if (expMs > Date.now()) {
          prepaid += 1;
          outstandingDays += Math.round((expMs - Date.now()) / 86400000);
          if (String(row.give_expires_at) <= in30) expiring30 += 1;
        }
      } else if (String(row.give_status ?? "") !== "canceled") {
        recurring += 1;
      }
    }

    const { data: payments } = await admin
      .from("give_payments")
      .select("kind, amount_cents, months_granted, lifetime, status");
    let oneTimeRevenue = 0;
    let lifetimeRevenue = 0;
    let voluntaryRemainder = 0;
    let subscriptionRevenue = 0;
    let refunded = 0;
    for (const p of payments ?? []) {
      const cents = Number(p.amount_cents) || 0;
      if (p.status !== "confirmed") {
        refunded += cents;
        continue;
      }
      if (p.kind === "subscription") subscriptionRevenue += cents;
      else if (p.lifetime) lifetimeRevenue += cents;
      else {
        oneTimeRevenue += cents;
        voluntaryRemainder += cents - (Number(p.months_granted) || 0) * 500;
      }
    }

    const { count: cancellations } = await admin
      .from("profile_stats")
      .select("user_id", { count: "exact", head: true })
      .eq("give_status", "canceled");
    const { count: totalAccounts } = await admin
      .from("profile_stats")
      .select("user_id", { count: "exact", head: true });

    let lifetimeLouis30d = 0;
    if (lifetimeIds.length > 0) {
      const { count } = await admin
        .from("master_actions")
        .select("id", { count: "exact", head: true })
        .eq("action_type", "louis_chat_request")
        .gte("created_at", since30)
        .in("user_id", lifetimeIds.slice(0, 200));
      lifetimeLouis30d = count ?? 0;
    }

    const totalActive = recurring + prepaid + lifetime;
    return NextResponse.json(
      {
        asOf: nowIso,
        supporters: { recurring, prepaid, lifetime, totalActive },
        revenueUsd: {
          monthlyRecurring: recurring * MONTHLY_PRICE_USD,
          subscriptionPaymentsToDate: subscriptionRevenue / 100,
          oneTimePrepaid: oneTimeRevenue / 100,
          lifetime: lifetimeRevenue / 100,
          voluntaryRemainder: voluntaryRemainder / 100,
          totalConfirmed: (subscriptionRevenue + oneTimeRevenue + lifetimeRevenue) / 100,
          refunded: refunded / 100,
        },
        prepaidOutstanding: { totalDaysRemaining: outstandingDays, expiringNext30Days: expiring30 },
        cancellations: cancellations ?? 0,
        conversion: {
          totalAccounts: totalAccounts ?? 0,
          activeSupporterRate: totalAccounts ? totalActive / totalAccounts : 0,
        },
        lifetimeSupporterLouisQuestions30d: lifetimeLouis30d,
      },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (e) {
    console.error("[GIVE_ADMIN_STATS]", e);
    return NextResponse.json({ error: "Could not read Give stats." }, { status: 502 });
  }
}
