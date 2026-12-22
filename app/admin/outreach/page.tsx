"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

// Church outreach (Louis, 2026-12-20). US churches, one email an hour, replies
// read from Gmail. Everything is in lib/outreach and /api/admin/outreach; the
// Pflege auf Deutsch version this copies is described in
// study-buddy-ship/docs/OUTREACH_AUDIT_2026-12-20.md.

type Church = {
  id: string;
  name: string;
  denomination: string | null;
  contact_name: string | null;
  contact_role: string | null;
  email: string | null;
  phone: string | null;
  website: string | null;
  city: string | null;
  state: string | null;
  status: string;
  send_allowed: boolean;
  excluded_reason: string | null;
  notes: string | null;
  next_follow_up: string | null;
  created_at: string;
};
type Send = {
  id: string;
  church_id: string | null;
  to_email: string;
  token: string;
  is_test: boolean;
  sent_at: string;
  replied_at: string | null;
  reply_category: string | null;
  reply_from: string | null;
  reply_excerpt: string | null;
  reply_unread: boolean;
  draft_text: string | null;
  signed_up_at: string | null;
};
type Settings = {
  auto_send: boolean;
  per_day: number;
  sender_name: string;
  postal_address: string | null;
  test_address: string | null;
  paused_reason: string | null;
  last_run_at: string | null;
  last_report: { sent: number; replies: number; drafts: number; notSending: string | null; paused: string | null; errors: string[] } | null;
};
type Overview = {
  settings: Settings;
  stages: { id: string; label: string }[];
  churches: Church[];
  sends: Send[];
  clicks: Record<string, { sessions: number; first: string }>;
  suppressions: { email: string; reason: string; created_at: string }[];
  gmail: { connected: boolean; email: string | null; connected_at: string | null };
  setup: { notSending: string | null; from: string | null; replyTo: string | null; configurationSet: string | null; gmailClient: boolean; aiReplies: boolean };
};
type Row = Church & { send: Send | null; clicked: boolean; suppressed: string | null };

const BLUE = "#0056FD";
// Louis, 2026-12-20: sent, replied, yes, no, waiting, clicked the link. No
// opens: every open we have ever recorded was a scanner, not a person.
const TABS = [
  ["all", "All"],
  ["sent", "Sent"],
  ["replies", "Replied"],
  ["yes", "Yes"],
  ["no", "No"],
  ["waiting", "Waiting"],
  ["clicked", "Clicked link"],
  ["queue", "Not sent yet"],
  ["held", "Not released"],
] as const;
type Tab = (typeof TABS)[number][0];

function ago(iso: string | null) {
  if (!iso) return "";
  const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 60) return `${m} min ago`;
  if (m < 48 * 60) return `${Math.round(m / 60)} h ago`;
  return `${Math.round(m / 1440)} days ago`;
}
const when = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : "";

async function api(method: "GET" | "POST", body?: unknown, query = "") {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  const r = await fetch(`/api/admin/outreach${query}`, {
    method,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || `Error ${r.status}`);
  return j;
}

type PillTone = "neutral" | "muted" | "accent" | "green" | "red" | "amber";
const PILL_STYLE: Record<PillTone, { background: string; color: string }> = {
  neutral: { background: "var(--bb-surface-soft, #f4f8ff)", color: "var(--bb-text-secondary, #4b5563)" },
  muted: { background: "transparent", color: "var(--bb-text-muted, #9ca3af)" },
  accent: { background: "var(--bb-accent-soft, rgba(0,86,253,0.12))", color: "var(--bb-accent, #0056FD)" },
  green: { background: "rgba(16,185,129,0.16)", color: "#10b981" },
  red: { background: "rgba(239,68,68,0.16)", color: "#ef4444" },
  amber: { background: "rgba(245,158,11,0.18)", color: "#f59e0b" },
};

function Pill({ tone, title, children }: { tone: PillTone; title?: string; children: React.ReactNode }) {
  return (
    <span
      title={title}
      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold${tone === "muted" ? " border" : ""}`}
      style={{ ...PILL_STYLE[tone], ...(tone === "muted" ? { borderColor: "var(--bb-card-border, #dbe7f4)" } : {}) }}
    >
      {children}
    </span>
  );
}

/** One status pill instead of "Not written yet" plus "released". */
function churchStatus(
  r: { status: string; send_allowed: boolean; suppressed: string | null },
  label: (id: string) => string,
): { text: string; tone: PillTone } {
  if (r.suppressed) return { text: r.suppressed === "bounce" ? "Bounced" : r.suppressed === "complaint" ? "Marked as spam" : r.suppressed, tone: "red" };
  if (r.status === "identified") return r.send_allowed ? { text: "In line", tone: "neutral" } : { text: "Held", tone: "muted" };
  if (r.status === "contacted") return { text: "Emailed", tone: "accent" };
  if (r.status === "not_interested" || r.status === "invalid") return { text: label(r.status), tone: "red" };
  if (r.status === "replied") return { text: label(r.status), tone: "amber" };
  return { text: label(r.status), tone: "green" };
}

export default function OutreachPage() {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<Tab>("all");
  const [search, setSearch] = useState("");
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState<string | null>(null);
  const [panel, setPanel] = useState<"none" | "settings" | "import" | "letter">("none");

  const load = useCallback(async () => {
    try {
      setData(await api("GET"));
      setError(null);
    } catch (x) {
      setError(x instanceof Error ? x.message : String(x));
    }
  }, []);

  useEffect(() => {
    // Back from Google via /api/outreach/gmail-callback, which has already
    // finished the connection on the server. This only reports the outcome.
    const params = new URLSearchParams(window.location.search);
    const connected = params.get("gmail") === "connected";
    const gmailError = params.get("gmail_error");
    if (connected || gmailError) window.history.replaceState(null, "", "/admin/outreach");
    void load().then(() => {
      if (connected) setMsg("Gmail connected.");
      if (gmailError) setError(gmailError === "wrong_account" ? "Gmail was not connected: sign in as the outreach inbox account." : `Gmail was not connected (${gmailError}).`);
    });
  }, [load]);

  const act = async (body: Record<string, unknown>, done?: (r: Record<string, unknown>) => string) => {
    setBusy(true);
    setMsg(null);
    try {
      const r = await api("POST", body);
      if (done) setMsg(done(r));
      await load();
      return r;
    } catch (x) {
      setError(x instanceof Error ? x.message : String(x));
      return null;
    } finally {
      setBusy(false);
    }
  };

  const rows: Row[] = useMemo(() => {
    if (!data) return [];
    const lastSend = new Map<string, Send>();
    for (const s of data.sends) if (!s.is_test && s.church_id && !lastSend.has(s.church_id)) lastSend.set(s.church_id, s);
    const sup = new Map(data.suppressions.map((s) => [s.email, s.reason]));
    return data.churches.map((c) => {
      const send = lastSend.get(c.id) || null;
      return {
        ...c,
        send,
        clicked: Boolean(send && data.clicks[send.token]),
        suppressed: c.email ? sup.get(c.email.toLowerCase()) || null : null,
      };
    });
  }, [data]);

  const stats = useMemo(() => {
    const real = (data?.sends || []).filter((s) => !s.is_test);
    const dayAgo = Date.now() - 86400000;
    const replied = real.filter((s) => s.replied_at && s.reply_category !== "bounced" && s.reply_category !== "out_of_office");
    return {
      today: real.filter((s) => new Date(s.sent_at).getTime() > dayAgo).length,
      sent: real.length,
      replies: replied.length,
      unread: real.filter((s) => s.reply_unread).length,
      clicked: rows.filter((r) => r.clicked).length,
      signedUp: real.filter((s) => s.signed_up_at).length,
      yes: rows.filter((r) => ["interested", "call", "pilot", "partner"].includes(r.status)).length,
      no: rows.filter((r) => ["not_interested", "do_not_contact"].includes(r.status)).length,
      bounced: rows.filter((r) => r.status === "invalid" || r.suppressed === "bounce").length,
      waiting: rows.filter((r) => r.send && !r.send.replied_at).length,
      queue: rows.filter((r) => r.send_allowed && r.status === "identified").length,
      held: rows.filter((r) => !r.send_allowed && r.status === "identified").length,
    };
  }, [data, rows]);

  const shown = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows
      .filter((r) => {
        switch (tab) {
          case "sent": return Boolean(r.send);
          case "replies": return Boolean(r.send?.replied_at);
          case "waiting": return Boolean(r.send && !r.send.replied_at);
          case "clicked": return r.clicked;
          case "yes": return ["interested", "call", "pilot", "partner"].includes(r.status);
          case "no": return ["not_interested", "do_not_contact", "invalid"].includes(r.status);
          case "queue": return r.send_allowed && r.status === "identified";
          case "held": return !r.send_allowed && r.status === "identified";
          default: return true;
        }
      })
      .filter((r) => !q || [r.name, r.email, r.city, r.state, r.contact_name, r.denomination].some((v) => (v || "").toLowerCase().includes(q)))
      .sort((a, b) => {
        // Replies first, then emailed, then the rest; newest first within each.
        // (A fresh import is newer than any send, and used to bury them.)
        const rank = (r: Row) => (r.send?.replied_at ? 0 : r.send ? 1 : 2);
        if (rank(a) !== rank(b)) return rank(a) - rank(b);
        const ta = a.send?.replied_at || a.send?.sent_at || a.created_at;
        const tb = b.send?.replied_at || b.send?.sent_at || b.created_at;
        return tb.localeCompare(ta);
      });
  }, [rows, tab, search]);

  if (error && !data) {
    return (
      <div className="mx-auto max-w-3xl p-6">
        <h1 className="text-2xl font-bold">Church outreach</h1>
        <p className="mt-4 rounded-lg bg-red-50 p-4 text-red-800">{error}</p>
      </div>
    );
  }
  if (!data) return <div className="p-6 text-gray-500">Loading…</div>;

  const s = data.settings;
  const label = (id: string) => data.stages.find((x) => x.id === id)?.label || id;

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Church outreach</h1>
          <p className="text-sm text-gray-500">
            US churches, three emails an hour. {s.last_run_at ? `Last run ${ago(s.last_run_at)}.` : "Never run yet."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="rounded-lg border px-3 py-2 text-sm font-semibold" onClick={() => setPanel(panel === "import" ? "none" : "import")}>
            Import CSV
          </button>
          <button className="rounded-lg border px-3 py-2 text-sm font-semibold" onClick={() => setPanel(panel === "letter" ? "none" : "letter")}>
            The letter
          </button>
          <button className="rounded-lg border px-3 py-2 text-sm font-semibold" onClick={() => setPanel(panel === "settings" ? "none" : "settings")}>
            Settings
          </button>
          <button
            disabled={busy}
            className="rounded-lg px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
            style={{ background: BLUE }}
            onClick={() => act({ action: "run_now" }, (r) => `Run done: ${r.sent} sent, ${r.replies} replies${r.notSending ? `. Not sending: ${r.notSending}` : ""}`)}
          >
            Check now
          </button>
        </div>
      </div>

      {/* Louis, 2026-12-22: "a switch at the top that says status: Running / Paused (reason)". */}
      <div className={`mt-4 flex flex-wrap items-center gap-3 rounded-xl border-2 p-4 ${data.setup.notSending ? "border-amber-300 bg-amber-50 text-amber-900" : "border-green-300 bg-green-50 text-green-900"}`}>
        <span className={`h-3 w-3 shrink-0 rounded-full ${data.setup.notSending ? "bg-amber-500" : "animate-pulse bg-green-500"}`} />
        <div className="min-w-0 flex-1">
          <div className="text-lg font-bold">
            Status: {data.setup.notSending ? "Paused" : "Running"}
          </div>
          <div className="text-sm">
            {!data.setup.notSending
              ? `Sending three emails an hour, up to ${s.per_day} a day.`
              : !s.auto_send && !s.paused_reason
                ? "Switched off. Turn it on to start sending again."
                : data.setup.notSending}
            {s.last_run_at && <> Last run {ago(s.last_run_at)}{s.last_report ? `: ${s.last_report.sent} sent` : ""}.</>}
            {!data.gmail.connected && <> Gmail not connected, so replies are not read.</>}
          </div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={s.auto_send}
          aria-label={s.auto_send ? "Pause sending" : "Start sending"}
          disabled={busy}
          onClick={() => act({ action: "settings", auto_send: !s.auto_send }, () => (s.auto_send ? "Paused. No more emails until you switch it back on." : "Running. Emails go out at the next hourly run."))}
          className="flex items-center gap-2 text-sm font-semibold disabled:opacity-50"
        >
          <span className={`relative inline-block h-7 w-12 rounded-full transition-colors ${s.auto_send ? "bg-green-500" : "bg-gray-300"}`}>
            <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${s.auto_send ? "left-[22px]" : "left-0.5"}`} />
          </span>
          {s.auto_send ? "On" : "Off"}
        </button>
      </div>
      {msg && <p className="mt-3 rounded-lg bg-blue-50 p-3 text-sm text-blue-900">{msg}</p>}
      {error && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}

      {panel === "settings" && <SettingsPanel data={data} busy={busy} act={act} />}
      {panel === "import" && <ImportPanel busy={busy} act={act} />}
      {panel === "letter" && <div className="mt-4 rounded-xl border bg-white p-4"><LetterView /></div>}

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {[
          ["Sent", `${stats.sent} · ${stats.today} today`, "sent"],
          ["Replied", `${stats.replies}${stats.sent ? ` (${Math.round((stats.replies / stats.sent) * 100)}%)` : ""}`, "replies"],
          ["Yes", stats.yes, "yes"],
          ["No", `${stats.no}${stats.bounced ? ` · ${stats.bounced} bounced` : ""}`, "no"],
          ["Waiting", stats.waiting, "waiting"],
          ["Clicked link", stats.clicked, "clicked"],
        ].map(([title, value, t]) => (
          <button key={String(title)} onClick={() => setTab(t as Tab)} className="rounded-xl border bg-white p-3 text-left shadow-sm hover:border-blue-400">
            <div className="text-xs text-gray-500">{title}</div>
            <div className="mt-1 text-lg font-bold text-gray-900">{value}</div>
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-gray-500">{stats.queue} released and not sent yet · {stats.held} not released</p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {TABS.map(([id, name]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`rounded-full px-3 py-1 text-sm ${tab === id ? "text-white" : "bg-gray-100 text-gray-700"}`}
            style={tab === id ? { background: BLUE } : undefined}
          >
            {name}
            {id === "replies" && stats.unread > 0 && <span className="ml-1 inline-block h-2 w-2 rounded-full bg-blue-500 align-middle" />}
          </button>
        ))}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search church, city, pastor…"
          className="ml-auto w-full rounded-lg border px-3 py-1.5 text-sm sm:w-64"
        />
      </div>

      {picked.size > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl border p-2 text-sm" style={{ background: "var(--bb-surface-soft, #f4f8ff)", borderColor: "var(--bb-card-border, #dbe7f4)" }}>
          <span>{picked.size} picked</span>
          <button disabled={busy} className="rounded-md px-3 py-1 font-semibold text-white" style={{ background: BLUE }}
            onClick={() => act({ action: "release", ids: [...picked] }, (r) => `${r.released} released for sending.`).then(() => setPicked(new Set()))}>
            Release for sending
          </button>
          <button disabled={busy} className="rounded-md border px-3 py-1" onClick={() => act({ action: "hold", ids: [...picked] }, (r) => `${r.held} held back.`).then(() => setPicked(new Set()))}>
            Hold back
          </button>
          <button className="ml-auto text-gray-500" onClick={() => setPicked(new Set())}>Clear</button>
        </div>
      )}

      {/* The church list as theme-coloured cards with pills (Louis, 2026-12-20:
          "very bad and hard to read"). Colours come from the active Bible cover. */}
      <div className="mt-3 flex items-center gap-3 px-1 text-xs" style={{ color: "var(--bb-text-muted, #6b7280)" }}>
        <input
          type="checkbox"
          aria-label="Pick all shown"
          checked={shown.length > 0 && shown.every((r) => picked.has(r.id))}
          onChange={(e) => setPicked(e.target.checked ? new Set(shown.map((r) => r.id)) : new Set())}
        />
        <span>{shown.length > 500 ? `Showing 500 of ${shown.length}. Search to narrow it down.` : `${shown.length} ${shown.length === 1 ? "church" : "churches"}`}</span>
      </div>
      <div className="mt-2 space-y-2">
        {shown.slice(0, 500).map((r) => {
          const status = churchStatus(r, label);
          const reply = r.send?.reply_category ? r.send.reply_category.replace(/_/g, " ") : null;
          return (
            <div
              key={r.id}
              role="button"
              tabIndex={0}
              onClick={() => setOpen(r.id)}
              onKeyDown={(e) => { if (e.key === "Enter") setOpen(r.id); }}
              className="flex cursor-pointer flex-wrap items-center gap-3 rounded-2xl border px-4 py-3 transition hover:-translate-y-0.5 hover:shadow-md"
              style={{ background: "var(--bb-card, #ffffff)", borderColor: "var(--bb-card-border, #dbe7f4)" }}
            >
              <span onClick={(e) => e.stopPropagation()}>
                <input
                  type="checkbox"
                  aria-label={`Pick ${r.name}`}
                  checked={picked.has(r.id)}
                  onChange={(e) => {
                    const next = new Set(picked);
                    if (e.target.checked) next.add(r.id);
                    else next.delete(r.id);
                    setPicked(next);
                  }}
                />
              </span>
              <div className="min-w-[14rem] flex-1">
                <div className="flex items-center gap-2 font-bold" style={{ color: "var(--bb-text-primary, #111827)" }}>
                  {r.send?.reply_unread && <span className="inline-block h-2 w-2 shrink-0 rounded-full" style={{ background: "var(--bb-accent, #0056FD)" }} title="Unread reply" />}
                  <span className="truncate">{r.name}</span>
                </div>
                <div className="truncate text-xs" style={{ color: "var(--bb-text-muted, #6b7280)" }}>{r.email}</div>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-1.5">
                {(r.city || r.state) && <Pill tone="neutral">📍 {[r.city, r.state].filter(Boolean).join(", ")}</Pill>}
                <Pill tone={status.tone}>{status.text}</Pill>
                {r.send && <Pill tone="neutral" title={ago(r.send.sent_at)}>✉️ {when(r.send.sent_at)}</Pill>}
                {reply && <Pill tone={/not|\bno\b|unsub|stop/i.test(reply) ? "red" : /yes|interest/i.test(reply) ? "green" : "accent"}>💬 {reply}</Pill>}
                {r.clicked && <Pill tone="accent">🔗 Clicked link</Pill>}
                {r.send?.signed_up_at && <Pill tone="green">✓ In the app</Pill>}
              </div>
            </div>
          );
        })}
        {shown.length === 0 && (
          <div className="rounded-2xl border p-6 text-center text-sm" style={{ background: "var(--bb-card, #ffffff)", borderColor: "var(--bb-card-border, #dbe7f4)", color: "var(--bb-text-muted, #6b7280)" }}>
            {data.churches.length ? "Nothing here." : "No churches yet. Import a CSV to start."}
          </div>
        )}
      </div>

      {open && <Profile id={open} stages={data.stages} onClose={() => setOpen(null)} onChanged={load} />}
    </div>
  );
}

type Act = (body: Record<string, unknown>, done?: (r: Record<string, unknown>) => string) => Promise<Record<string, unknown> | null>;

function SettingsPanel({ data, busy, act }: { data: Overview; busy: boolean; act: Act }) {
  const s = data.settings;
  const [postal, setPostal] = useState(s.postal_address || "");
  const [name, setName] = useState(s.sender_name);
  const [perDay, setPerDay] = useState(s.per_day);
  const [test, setTest] = useState(s.test_address || "");
  const ok = (v: boolean) => (v ? "✓" : "✗");
  return (
    <div className="mt-4 grid gap-4 rounded-xl border bg-white p-4 sm:grid-cols-2">
      <div className="space-y-3 text-sm">
        <h2 className="font-bold">Setup</h2>
        <p>{ok(Boolean(data.setup.from))} Sends from: {data.setup.from || "OUTREACH_FROM_ADDRESS not set"}</p>
        <p>{ok(Boolean(data.setup.replyTo))} Replies go to: {data.setup.replyTo || "OUTREACH_REPLY_TO not set"}</p>
        <p>{ok(Boolean(data.setup.configurationSet))} Own SES configuration set: {data.setup.configurationSet || "not set"}</p>
        <p>
          {ok(data.gmail.connected)} Gmail: {data.gmail.connected ? `${data.gmail.email}, connected ${ago(data.gmail.connected_at)}` : "not connected"}
          {data.setup.gmailClient ? (
            <button
              disabled={busy}
              className="ml-2 rounded-md border px-2 py-0.5"
              onClick={async () => {
                const r = await act({ action: "gmail_url" });
                if (r?.url) window.location.href = String(r.url);
              }}
            >
              {data.gmail.connected ? "Reconnect" : "Connect Gmail"}
            </button>
          ) : (
            <span className="ml-1 text-gray-500">(GMAIL_CLIENT_ID not set)</span>
          )}
        </p>
        <p>{ok(data.setup.aiReplies)} AI sorting and draft answers {data.setup.aiReplies ? "on" : "off (keyword sorting only)"}</p>
        {s.last_report && (
          <div className="rounded-lg bg-gray-50 p-2 text-xs text-gray-600">
            Last run: {s.last_report.sent} sent, {s.last_report.replies} replies, {s.last_report.drafts} drafts.
            {s.last_report.notSending && <> Not sending: {s.last_report.notSending}</>}
            {s.last_report.errors?.length > 0 && <div className="mt-1 text-red-700">{s.last_report.errors.join(" · ")}</div>}
          </div>
        )}
      </div>
      <div className="space-y-3 text-sm">
        <h2 className="font-bold">Sending</h2>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={s.auto_send} disabled={busy}
            onChange={(e) => act({ action: "settings", auto_send: e.target.checked }, () => (e.target.checked ? "Auto-send is on." : "Auto-send is off."))} />
          <b>Auto-send</b> (three emails an hour)
        </label>
        {s.paused_reason && <p className="text-red-700">Paused: {s.paused_reason}</p>}
        <label className="block">Sender name<input className="mt-1 w-full rounded-lg border px-2 py-1" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label className="block">Per day (max 72)<input type="number" className="mt-1 w-full rounded-lg border px-2 py-1" value={perDay} onChange={(e) => setPerDay(Number(e.target.value))} /></label>
        <label className="block">
          Postal address (required by US law, shown under every email)
          <textarea className="mt-1 w-full rounded-lg border px-2 py-1" rows={3} value={postal} onChange={(e) => setPostal(e.target.value)} />
        </label>
        <label className="block">Test address<input className="mt-1 w-full rounded-lg border px-2 py-1" value={test} onChange={(e) => setTest(e.target.value)} placeholder="your own address" /></label>
        <div className="flex gap-2">
          <button disabled={busy} className="rounded-lg px-3 py-1.5 font-semibold text-white" style={{ background: BLUE }}
            onClick={() => act({ action: "settings", postal_address: postal, sender_name: name, per_day: perDay, test_address: test }, () => "Saved.")}>
            Save
          </button>
          <button disabled={busy} className="rounded-lg border px-3 py-1.5" onClick={() => act({ action: "test_send" }, (r) => `Test sent to ${r.to}.`)}>
            Send me a test
          </button>
        </div>
      </div>
    </div>
  );
}

type Preview = {
  accepted: number;
  refusedCount: number;
  missingColumns: string[];
  sample: { name: string; email: string; city: string | null; state: string | null }[];
  refused: { line: number; reason: string; name: string; email: string | null }[];
};

function ImportPanel({ busy, act }: { busy: boolean; act: Act }) {
  const [csv, setCsv] = useState("");
  const [preview, setPreview] = useState<Preview | null>(null);
  return (
    <div className="mt-4 space-y-3 rounded-xl border bg-white p-4 text-sm">
      <h2 className="font-bold">Import churches</h2>
      <p className="text-gray-600">
        A CSV with at least <b>name</b> and <b>email</b>. Also read: pastor/contact, role, denomination, phone, website, address, city,
        state, zip, country, source, notes. Only US churches are taken. Nothing is sent until you release churches.
      </p>
      <input
        type="file"
        accept=".csv,text/csv"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (f) {
            setCsv(await f.text());
            setPreview(null);
          }
        }}
      />
      <textarea className="w-full rounded-lg border p-2 font-mono text-xs" rows={4} value={csv} onChange={(e) => { setCsv(e.target.value); setPreview(null); }} placeholder="…or paste the CSV here" />
      <div className="flex gap-2">
        <button disabled={busy || !csv} className="rounded-lg border px-3 py-1.5" onClick={async () => setPreview((await act({ action: "preview_import", csv })) as unknown as Preview)}>
          Preview
        </button>
        {preview && preview.accepted > 0 && preview.missingColumns.length === 0 && (
          <button disabled={busy} className="rounded-lg px-3 py-1.5 font-semibold text-white" style={{ background: BLUE }}
            onClick={async () => { await act({ action: "import", csv }, (r) => `${r.inserted} churches imported (held, not released).`); setPreview(null); setCsv(""); }}>
            Import {preview.accepted}
          </button>
        )}
      </div>
      {preview && (
        <div className="space-y-2">
          {preview.missingColumns.length > 0 && <p className="text-red-700">Missing columns: {preview.missingColumns.join(", ")}</p>}
          <p>{preview.accepted} will be imported, {preview.refusedCount} refused.</p>
          {preview.sample.length > 0 && (
            <ul className="list-disc pl-5 text-gray-600">
              {preview.sample.map((c) => <li key={c.email}>{c.name}, {c.email}, {[c.city, c.state].filter(Boolean).join(", ")}</li>)}
            </ul>
          )}
          {preview.refused.length > 0 && (
            <details>
              <summary className="cursor-pointer text-gray-600">Refused rows</summary>
              <ul className="mt-1 max-h-48 overflow-auto pl-5 text-xs text-gray-600">
                {preview.refused.map((r) => <li key={r.line}>Line {r.line}: {r.name || "(no name)"} {r.email || ""}: {r.reason}</li>)}
              </ul>
            </details>
          )}
        </div>
      )}
    </div>
  );
}

type Letter = { from: string; replyTo: string; to: string; church: string; subject: string; html: string; sentAt?: string; version?: string; hold?: string | null };

/**
 * The letter, rendered by the same code that sends it. With no sendId it is
 * what the next church gets; with one it is the email that church was sent,
 * with its own link (Louis, 2026-12-20: "I don't see the letter").
 */
function LetterView({ sendId }: { sendId?: string }) {
  const [letter, setLetter] = useState<Letter | null>(null);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => {
    api("POST", sendId ? { action: "preview", send_id: sendId } : { action: "preview" })
      .then((r) => setLetter(r as unknown as Letter))
      .catch((x) => setErr(x instanceof Error ? x.message : String(x)));
  }, [sendId]);
  if (err) return <p className="text-sm text-red-700">{err}</p>;
  if (!letter) return <p className="text-sm text-gray-500">Loading the letter…</p>;
  return (
    <div className="space-y-1 text-sm">
      <p className="font-bold">{sendId ? `The email sent ${letter.sentAt ? when(letter.sentAt) : ""}` : "The letter, exactly as the next church gets it"}</p>
      {letter.hold && <p className="rounded-lg border border-amber-300 bg-amber-50 p-2 font-semibold text-amber-900">Not sending yet. {letter.hold}</p>}
      {letter.version && <p><b>Letter:</b> {letter.version}</p>}
      <p><b>From:</b> {letter.from} · <b>Replies to:</b> {letter.replyTo}</p>
      <p><b>To:</b> {letter.to}{letter.church ? ` (${letter.church})` : ""}</p>
      <p><b>Subject:</b> {letter.subject}</p>
      <iframe title="Church letter" srcDoc={letter.html} sandbox="" className="mt-2 h-[640px] w-full rounded-lg border bg-white" />
    </div>
  );
}

function Profile({ id, stages, onClose, onChanged }: { id: string; stages: { id: string; label: string }[]; onClose: () => void; onChanged: () => void }) {
  const [p, setP] = useState<{ church: Church; events: { id: number; at: string; kind: string; detail: string }[]; sends: Send[] } | null>(null);
  const [note, setNote] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [shownSend, setShownSend] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setP(await api("GET", undefined, `?church=${id}`));
    } catch (x) {
      setErr(x instanceof Error ? x.message : String(x));
    }
  }, [id]);
  useEffect(() => {
    api("GET", undefined, `?church=${id}`).then(setP).catch((x) => setErr(x instanceof Error ? x.message : String(x)));
  }, [id]);

  const save = async (body: Record<string, unknown>) => {
    try {
      await api("POST", body);
      await load();
      onChanged();
    } catch (x) {
      setErr(x instanceof Error ? x.message : String(x));
    }
  };

  // Opening an unread reply marks it read.
  useEffect(() => {
    const unread = p?.sends.find((s) => s.reply_unread);
    if (unread) void api("POST", { action: "mark_read", send_id: unread.id }).then(onChanged).catch(() => {});
  }, [p, onChanged]);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30" onClick={onClose}>
      <div className="h-full w-full max-w-lg overflow-y-auto bg-white p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <button className="float-right text-gray-500" onClick={onClose}>Close</button>
        {err && <p className="rounded bg-red-50 p-2 text-sm text-red-800">{err}</p>}
        {!p ? <p className="text-gray-500">Loading…</p> : (
          <div className="space-y-4 text-sm">
            <div>
              <h2 className="text-xl font-bold">{p.church.name}</h2>
              <p className="text-gray-600">{[p.church.denomination, p.church.city, p.church.state].filter(Boolean).join(" · ")}</p>
            </div>
            <div className="space-y-1 rounded-lg bg-gray-50 p-3">
              {p.church.contact_name && <p>{p.church.contact_name}{p.church.contact_role ? `, ${p.church.contact_role}` : ""}</p>}
              {p.church.email && <p><a className="text-blue-700" href={`mailto:${p.church.email}`}>{p.church.email}</a></p>}
              {p.church.phone && <p>{p.church.phone}</p>}
              {p.church.website && <p><a className="text-blue-700" href={p.church.website.startsWith("http") ? p.church.website : `https://${p.church.website}`} target="_blank" rel="noreferrer">{p.church.website}</a></p>}
            </div>
            <label className="block">
              Stage
              <select className="mt-1 w-full rounded-lg border px-2 py-1" value={p.church.status} onChange={(e) => save({ action: "update_church", id, status: e.target.value })}>
                {stages.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </label>
            <label className="block">
              Follow up on
              <input type="date" className="mt-1 w-full rounded-lg border px-2 py-1" value={p.church.next_follow_up || ""} onChange={(e) => save({ action: "update_church", id, next_follow_up: e.target.value })} />
            </label>
            {p.sends.map((s) => (
              <div key={s.id} className="rounded-lg border p-3">
                <p className="text-xs text-gray-500">Emailed {when(s.sent_at)} to {s.to_email}{s.signed_up_at ? " · created an account" : ""}</p>
                <button className="mt-1 text-xs font-semibold text-blue-700" onClick={() => setShownSend(shownSend === s.id ? null : s.id)}>
                  {shownSend === s.id ? "Hide the email" : "See the email we sent"}
                </button>
                {shownSend === s.id && <div className="mt-2"><LetterView sendId={s.id} /></div>}
                {s.replied_at && (
                  <div className="mt-2">
                    <p className="font-semibold">Reply {when(s.replied_at)} · {s.reply_category?.replace(/_/g, " ")}</p>
                    <p className="text-xs text-gray-500">{s.reply_from}</p>
                    <p className="mt-1 whitespace-pre-wrap">{s.reply_excerpt}</p>
                    <AnswerBox send={s} onSent={async () => { await load(); onChanged(); }} />
                  </div>
                )}
              </div>
            ))}
            <div>
              <textarea className="w-full rounded-lg border p-2" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a note…" />
              <button className="mt-1 rounded-lg border px-3 py-1" disabled={!note.trim()} onClick={async () => { await save({ action: "note", id, text: note }); setNote(""); }}>
                Add note
              </button>
            </div>
            <div>
              <h3 className="font-bold">Timeline</h3>
              <ul className="mt-1 space-y-1">
                {p.events.map((e) => (
                  <li key={e.id} className="text-gray-700"><span className="text-xs text-gray-400">{when(e.at)} · {e.kind === "answered" ? "you replied" : e.kind}</span><br />{e.detail}</li>
                ))}
                {p.events.length === 0 && <li className="text-gray-400">Nothing yet.</li>}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Write back to a church from here (Louis, 2026-12-20). It goes out through
 * Amazon from the outreach address, in the same thread, never from Gmail.
 */
function AnswerBox({ send, onSent }: { send: Send; onSent: () => Promise<void> }) {
  const [text, setText] = useState(send.draft_text || "");
  const [state, setState] = useState<"idle" | "sending" | "sent" | string>("idle");
  return (
    <div className="mt-3">
      <textarea
        className="w-full rounded-lg border p-2"
        rows={5}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write back…"
      />
      <div className="mt-1 flex items-center gap-2">
        <button
          disabled={!text.trim() || state === "sending"}
          className="rounded-lg px-3 py-1.5 font-semibold text-white disabled:opacity-50"
          style={{ background: BLUE }}
          onClick={async () => {
            setState("sending");
            try {
              await api("POST", { action: "answer", send_id: send.id, text });
              setText("");
              setState("sent");
              await onSent();
            } catch (x) {
              setState(x instanceof Error ? x.message : String(x));
            }
          }}
        >
          {state === "sending" ? "Sending…" : "Send reply"}
        </button>
        {state === "sent" && <span className="text-green-700">Sent.</span>}
        {!["idle", "sending", "sent"].includes(state) && <span className="text-red-700">{state}</span>}
      </div>
    </div>
  );
}
