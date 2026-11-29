"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

/**
 * Sign-ups and the blog, at the top of the analytics Blog tab (Louis,
 * 2026-11-29). Fetches its own numbers from /api/admin/blog-signups (owner
 * only). Always the last 30 days.
 */

type Payload = {
  days: number;
  signups: number;
  blogFirst: number;
  blogConverted: number;
  inApp: number;
  noEntry: number;
  topPosts: Array<{ slug: string; first: number; converted: number }>;
};

const fmt = (n: number) => new Intl.NumberFormat("en-US").format(n);
const pct = (n: number, of: number) => (of ? `${Math.round((n / of) * 100)}%` : "0%");

export default function BlogSignupsCard() {
  const [data, setData] = useState<Payload | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let off = false;
    void (async () => {
      try {
        const { data: session } = await supabase.auth.getSession();
        const res = await fetch("/api/admin/blog-signups", {
          headers: { Authorization: `Bearer ${session.session?.access_token}` },
          cache: "no-store",
        });
        const body = await res.json();
        if (!res.ok) throw new Error(body.error || "Could not load.");
        if (!off) setData(body as Payload);
      } catch (e) {
        if (!off) setError((e as Error).message);
      }
    })();
    return () => {
      off = true;
    };
  }, []);

  return (
    <section className="rounded-2xl border border-[#e3e9f2] bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)]">
      <h2 className="text-sm font-black uppercase tracking-wide text-[#64748b]">Sign-ups and the blog, last 30 days</h2>
      {error ? <p className="mt-3 text-sm font-bold text-red-600">{error}</p> : null}
      {!data && !error ? <p className="mt-3 text-sm font-bold text-[#64748b]">Loading…</p> : null}
      {data ? (
        <>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(
              [
                ["Sign-ups", fmt(data.signups), "all channels"],
                ["Started on a blog post", fmt(data.blogFirst), `${pct(data.blogFirst, data.signups)} of sign-ups`],
                ["Signed up via a blog button", fmt(data.blogConverted), `${pct(data.blogConverted, data.signups)} of sign-ups`],
                ["Started inside the app", fmt(data.inApp), `${pct(data.inApp, data.signups)}, cannot be traced`],
              ] as const
            ).map(([label, value, note]) => (
              <div key={label} className="rounded-xl bg-[#f8fafc] p-3">
                <p className="text-[11px] font-black uppercase tracking-wide text-[#64748b]">{label}</p>
                <p className="mt-1 text-2xl font-black text-[#0b1633]">{value}</p>
                <p className="mt-0.5 text-xs font-bold text-[#475569]">{note}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs font-semibold leading-5 text-[#64748b]">
            Someone who reads a post, installs the app and signs up there shows as &ldquo;started inside the app&rdquo;, so the
            blog is under-counted by that much.
          </p>
          {data.topPosts.length ? (
            <div className="mt-4">
              <p className="text-xs font-black uppercase tracking-wide text-[#64748b]">Posts that brought sign-ups</p>
              <ul className="mt-2 divide-y divide-[#eef2f7] text-sm">
                {data.topPosts.map((p) => (
                  <li key={p.slug} className="flex items-center justify-between gap-3 py-1.5">
                    <span className="min-w-0 truncate font-bold text-[#0b1633]">{p.slug}</span>
                    <span className="shrink-0 text-xs font-bold text-[#475569]">
                      {p.first} started here · {p.converted} via button
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </>
      ) : null}
    </section>
  );
}
