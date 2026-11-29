import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

/**
 * Where sign-ups started, with the blog broken out (Louis, 2026-11-29: "we
 * gotta track sign ups better from the blog and the promos").
 *
 * Two different questions, kept apart:
 * - Blog-first: the first page of ours the person ever opened was a blog post
 *   (signup_source_detail carries "page:/blog/..."), whatever channel they
 *   then signed up through.
 * - Blog-converted: they signed up through a blog promo or button
 *   (signup_source "Blog", detail "blog:<post>:<promo>").
 * A third number matters as much: sign-ups that began INSIDE the app ("/app").
 * Someone who reads a post, installs the app and signs up there cannot be
 * traced back to the post, so a big in-app share means blog sign-ups are
 * under-counted, not that the blog does nothing.
 *
 * Owner only, like every admin route.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const ADMIN_EMAIL = "moorelouis3@gmail.com";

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
    const days = Math.min(90, Math.max(7, Number(request.nextUrl.searchParams.get("days")) || 30));
    const since = new Date(Date.now() - days * 86400000).toISOString();
    const ids: string[] = [];
    for (let page = 1; page <= 30; page += 1) {
      const { data: users, error: listError } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
      if (listError) throw new Error(listError.message);
      for (const user of users?.users ?? []) if (user.created_at >= since) ids.push(user.id);
      if ((users?.users.length ?? 0) < 1000) break;
    }

    type Row = { signup_source: string | null; signup_source_detail: string | null };
    const rows: Row[] = [];
    for (let i = 0; i < ids.length; i += 100) {
      const { data: part, error: rowError } = await admin
        .from("profile_stats")
        .select("signup_source, signup_source_detail")
        .in("user_id", ids.slice(i, i + 100));
      if (rowError) throw new Error(rowError.message);
      rows.push(...((part ?? []) as Row[]));
    }

    const entryOf = (r: Row) => (r.signup_source_detail || "").match(/page:(\S+)/)?.[1] ?? null;
    let blogFirst = 0;
    let blogConverted = 0;
    let inApp = 0;
    let noEntry = 0;
    const byPost = new Map<string, { first: number; converted: number }>();
    const bump = (slug: string, key: "first" | "converted") => {
      const cur = byPost.get(slug) ?? { first: 0, converted: 0 };
      cur[key] += 1;
      byPost.set(slug, cur);
    };
    for (const r of rows) {
      const entry = entryOf(r);
      if (!entry) noEntry += 1;
      if (entry && entry.startsWith("/app")) inApp += 1;
      if (entry && entry.startsWith("/blog/")) {
        blogFirst += 1;
        bump(entry.replace("/blog/", "").split(/[?#]/)[0], "first");
      }
      const detail = r.signup_source_detail || "";
      if ((r.signup_source || "").toLowerCase() === "blog" || detail.startsWith("blog:")) {
        blogConverted += 1;
        const post = detail.match(/^blog:([^:\s]+)/)?.[1];
        if (post && post !== "unknown") bump(post, "converted");
      }
    }
    const topPosts = [...byPost.entries()]
      .map(([slug, v]) => ({ slug, ...v }))
      .sort((a, b) => b.first + b.converted - (a.first + a.converted))
      .slice(0, 10);

    return NextResponse.json(
      { days, signups: rows.length, blogFirst, blogConverted, inApp, noEntry, topPosts },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
