"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

/**
 * Languages (Louis, 2026-11-29): how many people use Bible Buddy in German.
 * Owner only; /api/admin/languages is the real gate. English is the default
 * and is not recorded per account, so "not German" is everyone else.
 */

const ADMIN_EMAIL = "moorelouis3@gmail.com";

type Payload = {
  generatedAt: string;
  accounts: { total: number; german: number; notGerman: number };
  newGerman: { last7: number; last30: number };
  active: { last7: number; last30: number };
  email: { total: number; german: number };
  germanLanding: { events30d: number; visitors30d: number };
  signupsByDay: Array<{ day: string; german: number }>;
};

function Stat({ label, value, note }: { label: string; value: string | number; note?: string }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="text-xs font-bold uppercase tracking-wide text-gray-500">{label}</div>
      <div className="mt-1 text-3xl font-black text-gray-900">{value}</div>
      {note ? <div className="mt-1 text-xs text-gray-500">{note}</div> : null}
    </div>
  );
}

export default function LanguagesPage() {
  const [owner, setOwner] = useState<boolean | null>(null);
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
    void supabase.auth.getUser().then(({ data: u }) => {
      const isOwner = (u.user?.email || "").toLowerCase() === ADMIN_EMAIL;
      setOwner(isOwner);
      if (isOwner) void load();
    });
  }, [load]);

  if (owner === null) return <main className="p-6 text-gray-500">Loading…</main>;
  if (!owner) return <main className="p-6 text-gray-500">Not available.</main>;

  const max = Math.max(1, ...(data?.signupsByDay.map((d) => d.german) ?? [1]));
  const share = data && data.accounts.total ? ((data.accounts.german / data.accounts.total) * 100).toFixed(1) : "0";

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-black text-gray-900">Languages</h1>
        <button
          type="button"
          onClick={() => void load(true)}
          disabled={loading}
          className="rounded-full bg-[#0056FD] px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
        >
          {loading ? "Loading…" : "Refresh"}
        </button>
      </div>
      <p className="mt-1 text-sm text-gray-500">
        German readers: accounts that chose German or opened the app on a German phone. English is the default and is not stored, so everyone else counts as not German.
      </p>

      {error ? <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}

      {data ? (
        <>
          <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="German accounts" value={data.accounts.german} note={`${share}% of ${data.accounts.total} accounts`} />
            <Stat label="New German, 7 days" value={data.newGerman.last7} note={`${data.newGerman.last30} in 30 days`} />
            <Stat label="Active German, 7 days" value={data.active.last7} note={`${data.active.last30} in 30 days`} />
            <Stat label="German email list" value={data.email.german} note={`of ${data.email.total} subscribers`} />
          </section>

          <section className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="/de visitors, 30 days" value={data.germanLanding.visitors30d} note={`${data.germanLanding.events30d} events`} />
            <Stat label="Not German" value={data.accounts.notGerman} />
          </section>

          <section className="mt-8">
            <h2 className="text-sm font-bold uppercase tracking-wide text-gray-500">New German accounts per day, last 30 days</h2>
            <div className="mt-3 flex h-32 items-end gap-1 rounded-2xl border border-gray-200 bg-white p-3">
              {data.signupsByDay.map((d) => (
                <div key={d.day} className="flex flex-1 flex-col items-center justify-end" title={`${d.day}: ${d.german}`}>
                  <div className="w-full rounded-t bg-[#0056FD]" style={{ height: `${(d.german / max) * 100}%`, minHeight: d.german ? 3 : 0 }} />
                </div>
              ))}
            </div>
          </section>

          <p className="mt-6 text-xs text-gray-400">Updated {new Date(data.generatedAt).toLocaleString()}</p>
        </>
      ) : null}
    </main>
  );
}
