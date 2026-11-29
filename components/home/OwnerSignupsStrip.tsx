"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

/**
 * Louis's own stats at the top of his Home dashboard (2026-11-29): new sign-ups
 * in the last 24 hours, 7 days and 30 days, in three columns. Only he sees it;
 * for everyone else this renders nothing and asks the server for nothing.
 * Numbers come from /api/admin/signups, which checks the owner again.
 */

const OWNER_EMAIL = "moorelouis3@gmail.com";

type Signups = { last24h: number; last7d: number; last30d: number };

export default function OwnerSignupsStrip() {
  const [owner, setOwner] = useState(false);
  const [data, setData] = useState<Signups | null>(null);

  useEffect(() => {
    let off = false;
    void supabase.auth.getSession().then(async ({ data: session }) => {
      const user = session.session?.user;
      if (!user || (user.email || "").toLowerCase() !== OWNER_EMAIL) return;
      if (!off) setOwner(true);
      try {
        const res = await fetch("/api/admin/signups", {
          headers: { Authorization: `Bearer ${session.session?.access_token}` },
          cache: "no-store",
        });
        if (res.ok && !off) setData((await res.json()) as Signups);
      } catch {
        // The strip simply stays empty; it is only a convenience.
      }
    });
    return () => {
      off = true;
    };
  }, []);

  if (!owner) return null;

  const columns: Array<[string, number | null]> = [
    ["24 hours", data ? data.last24h : null],
    ["7 days", data ? data.last7d : null],
    ["30 days", data ? data.last30d : null],
  ];

  return (
    <section
      aria-label="Sign-ups"
      className="mb-3 overflow-hidden rounded-3xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] shadow-sm"
    >
      <div className="grid grid-cols-3 divide-x divide-[var(--bb-card-border,#dbe7f4)]">
        {columns.map(([label, value]) => (
          <div key={label} className="px-3 py-3 text-center">
            <p className="text-[10px] font-black uppercase tracking-wide text-[var(--bb-text-muted,#6b7280)]">Sign-ups</p>
            <p className="mt-0.5 text-3xl font-black leading-none text-[var(--bb-text-primary,#111827)]">
              {value === null ? "…" : new Intl.NumberFormat("en-US").format(value)}
            </p>
            <p className="mt-1 text-xs font-bold text-[var(--bb-text-secondary,#4b5563)]">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
