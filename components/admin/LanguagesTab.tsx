"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

/**
 * The Languages tab of the analytics dashboard (Louis, 2026-11-29): how many
 * people use Bible Buddy in German. It fetches its own numbers from
 * /api/admin/languages (owner only), so the rest of the dashboard's snapshot is
 * untouched. English is the default and is not stored per account, so
 * "not German" means everyone else.
 */

type Payload = {
  generatedAt: string;
  accounts: { total: number; german: number; notGerman: number };
  newGerman: { last7: number; last30: number };
  active: { last7: number; last30: number };
  email: { total: number; german: number };
  germanLanding: { events30d: number; visitors30d: number };
  signupsByDay: Array<{ day: string; german: number }>;
};

const fmt = (n: number) => new Intl.NumberFormat("en-US").format(Math.round(n));

function Stat({ label, value, note }: { label: string; value: string | number; note?: string }) {
  return (
    <div className="rounded-2xl border border-[#e3e9f2] bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)]">
      <div className="text-xs font-bold uppercase tracking-wide text-[#64748b]">{label}</div>
      <div className="mt-1 text-3xl font-black text-[#0b1633]">{value}</div>
      {note ? <div className="mt-1 text-xs text-[#64748b]">{note}</div> : null}
    </div>
  );
}

export default function LanguagesTab() {
  const [data, setData] = useState<Payload | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = useCallback(async (refresh = false) => {
    setLoading(true);
    setError("");
    try {
      const { data: session } = await supabase.auth.getSession();
      const token = session.session?.access_token;
      const response = await fetch(`/api/admin/languages${refresh ? "?refresh=1" : ""}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Could not load.");
      setData(body as Payload);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const max = Math.max(1, ...(data?.signupsByDay.map((d) => d.german) ?? [1]));
  const share = data && data.accounts.total ? ((data.accounts.german / data.accounts.total) * 100).toFixed(1) : "0";

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3 px-1">
        <p className="text-sm font-semibold text-[#64748b]">
          German readers are accounts that chose German or opened the app on a German phone. English is the default and is
          not stored, so everyone else counts as not German. This tab counts from 29 Nov 2026, when German went live.
        </p>
        <button
          type="button"
          onClick={() => void load(true)}
          disabled={loading}
          className="shrink-0 rounded-full bg-[#2563eb] px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
        >
          {loading ? "Loading…" : "Refresh"}
        </button>
      </div>

      {error ? <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}

      {data ? (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat label="German accounts" value={fmt(data.accounts.german)} note={`${share}% of ${fmt(data.accounts.total)} accounts`} />
            <Stat label="New German, 7 days" value={fmt(data.newGerman.last7)} note={`${fmt(data.newGerman.last30)} in 30 days`} />
            <Stat label="Active German, 7 days" value={fmt(data.active.last7)} note={`${fmt(data.active.last30)} in 30 days`} />
            <Stat label="German email list" value={fmt(data.email.german)} note={`of ${fmt(data.email.total)} subscribers`} />
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat label="/de visitors, 30 days" value={fmt(data.germanLanding.visitors30d)} note={`${fmt(data.germanLanding.events30d)} events`} />
            <Stat label="Not German" value={fmt(data.accounts.notGerman)} />
          </div>

          <section className="rounded-2xl border border-[#e3e9f2] bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)]">
            <h2 className="text-sm font-bold uppercase tracking-wide text-[#64748b]">New German accounts per day, last 30 days</h2>
            <div className="mt-3 flex h-32 items-end gap-1">
              {data.signupsByDay.map((d) => (
                <div key={d.day} className="flex flex-1 flex-col items-center justify-end" title={`${d.day}: ${d.german}`}>
                  <div className="w-full rounded-t bg-[#2563eb]" style={{ height: `${(d.german / max) * 100}%`, minHeight: d.german ? 3 : 0 }} />
                </div>
              ))}
            </div>
          </section>

          <p className="px-1 text-xs text-[#94a3b8]">Updated {new Date(data.generatedAt).toLocaleString()}</p>
        </>
      ) : null}
    </div>
  );
}
