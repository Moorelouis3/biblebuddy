"use client";

import Link from "next/link";
import { TRIVIA_PROGRESS } from "@/lib/clueGame/progress";
import { useEffect, useState, type ReactNode, Fragment } from "react";
import type { DashboardData, DashboardWindow } from "@/lib/adminDashboard";
import AndroidBetaTracker from "./AndroidBetaTracker";
import LanguagesTab from "./LanguagesTab";
import BlogSignupsCard from "./BlogSignupsCard";

/**
 * Owner analytics (rebuilt 2026-09-21 from Louis's desktop + mobile mockups).
 * Only what he actually uses: growth, where people come from, what they do,
 * and whether they come back. The old page lives at /admin/analytics/legacy.
 */

/**
 * Five tabs (Louis, 2026-10-23). Overview was one long scroll through blog,
 * email, community and book analytics; now it holds growth and retention and
 * everything else has its own place.
 *
 * The tab lives in the URL (?tab=blog) so a refresh keeps your place and a
 * link can point at one. Written with replaceState rather than a router push:
 * flipping a tab should not add a history entry per click.
 */
export const TABS = [
  { key: "overview", label: "Overview" },
  { key: "blog", label: "Blog" },
  { key: "email", label: "Email" },
  { key: "guides", label: "Study Guides" },
  { key: "books", label: "Books" },
  { key: "app", label: "App" },
  { key: "features", label: "Features" },
  { key: "match", label: "Bible Buddy Match" },
  { key: "clue", label: "Bible Trivia" },
  { key: "popups", label: "Popups" },
  { key: "languages", label: "Languages" },
] as const;

export type AnalyticsTab = (typeof TABS)[number]["key"];

const isTab = (value: string | null): value is AnalyticsTab =>
  TABS.some((t) => t.key === value);

export const WINDOWS: Array<{ key: DashboardWindow; label: string; short: string }> = [
  { key: "today", label: "Today", short: "Today" },
  { key: "yesterday", label: "Yesterday", short: "Yesterday" },
  { key: "7d", label: "Last 7 days", short: "7 days" },
  { key: "30d", label: "Last 30 days", short: "30 days" },
];

const fmt = (n: number) => new Intl.NumberFormat("en-US").format(Math.round(n));
const pct = (n: number) => `${Math.round(n * 10) / 10}%`;
/**
 * For rates that can legitimately have nobody to measure yet. A retention
 * number with an empty cohort is not 0% - it is "not yet known", and printing
 * 0% reads as "everybody churned".
 */
const pctOrNA = (n: number | null | undefined) => (n === null || n === undefined ? "N/A" : pct(n));

function ago(iso?: string) {
  if (!iso) return "";
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const h = Math.round(mins / 60);
  return `${h}h ago`;
}

// ---------------- small pieces ----------------

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-[#e3e9f2] bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)] ${className}`}>
      {children}
    </section>
  );
}

function CardTitle({ icon, children, right }: { icon: string; children: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef4ff] text-lg">{icon}</span>
        <h2 className="text-[17px] font-black text-[#0b1633]">{children}</h2>
      </div>
      {right}
    </div>
  );
}

function Change({ value, suffix = "vs previous period", points = false }: { value: number; suffix?: string; points?: boolean }) {
  const up = value >= 0;
  return (
    <p className="mt-1 text-xs font-bold text-[#6b7589]">
      <span className={up ? "text-[#16a34a]" : "text-[#dc2626]"}>
        {up ? "▲" : "▼"} {points ? `${Math.abs(value)} pts` : pct(Math.abs(value))}
      </span>{" "}
      <span className="hidden sm:inline">{suffix}</span>
      <span className="sm:hidden">vs prev.</span>
    </p>
  );
}

function Sparkline({ values, color }: { values: number[]; color: string }) {
  const w = 120;
  const h = 40;
  const max = Math.max(1, ...values);
  const step = values.length > 1 ? w / (values.length - 1) : w;
  const pts = values.map((v, i) => `${(i * step).toFixed(1)},${(h - 4 - (v / max) * (h - 8)).toFixed(1)}`).join(" ");
  const id = `spark-${color.replace("#", "")}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-9 w-full shrink-0 sm:h-10 sm:w-28" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${pts} ${w},${h}`} fill={`url(#${id})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Retention against a typical app (Louis, 2026-11-20). Rolling headline per
 * window, with the industry figure beside it, then the Version 1.0 signup
 * months underneath. Data: computeRetentionTracker in lib/adminDashboard.ts.
 */
function RetentionTrackerCard({ tracker }: { tracker: NonNullable<DashboardData["retentionTracker"]> }) {
  return (
    <Card>
      <CardTitle icon="📈">Retention vs a typical app</CardTitle>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {tracker.rolling.map((w) => {
          const ahead = w.percent !== null && w.percent >= w.benchmark;
          return (
            <div key={w.key} className="rounded-2xl border border-[#eef2f8] p-4">
              <p className="text-xs font-bold text-[#64748b]">Active in {w.label.toLowerCase()}</p>
              <p className="mt-1 text-[32px] font-black leading-none text-[#0b1633]">{w.percent === null ? "—" : `${w.percent}%`}</p>
              <p className="mt-2 text-xs font-bold" style={{ color: ahead ? "#15803d" : "#475569" }}>
                Typical app: {w.benchmark}% on {w.benchmarkLabel}
              </p>
              <p className="mt-1 text-[10px] font-semibold text-[#94a3b8]">
                {w.eligible > 0 ? `${w.active} of ${w.eligible} people` : "nobody's window has closed yet"}
              </p>
            </div>
          );
        })}
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-xs">
          <thead>
            <tr className="text-[#64748b]">
              <th className="py-1.5 pr-2 font-bold">Signed up in</th>
              <th className="py-1.5 pr-2 font-bold">People</th>
              {tracker.rolling.map((w) => (
                <th key={w.key} className="py-1.5 pr-2 font-bold">{w.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tracker.months.map((m) => (
              <tr key={m.month} className="border-t border-[#eef2f8]">
                <td className="py-1.5 pr-2 font-bold text-[#0b1633]">{m.label}</td>
                <td className="py-1.5 pr-2 font-semibold">{m.accounts}</td>
                {m.windows.map((w) => (
                  <td key={w.key} className="py-1.5 pr-2 font-black text-[#0b1633]">
                    {w.percent !== null ? `${w.percent}%` : (
                      <span className="font-semibold text-[#94a3b8]">from {w.fillsOn ? new Date(`${w.fillsOn}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }) : "—"}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[11px] font-semibold text-[#94a3b8]">
        Version 1.0 accounts. Top: people whose window ended in the last 30 days. Months fill in once every signup
        in that month has had the full window. Typical app: {tracker.benchmarkSource}.
      </p>
    </Card>
  );
}

function KpiCard({
  icon,
  label,
  value,
  change,
  spark,
  color,
  points,
}: {
  icon: string;
  label: string;
  value: string;
  change: number;
  spark: number[];
  color: string;
  points?: boolean;
}) {
  return (
    <Card className="!p-4 sm:!p-5">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg text-base" style={{ background: `${color}18` }}>
          {icon}
        </span>
        <p className="text-sm font-bold text-[#334155]">{label}</p>
      </div>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[28px] font-black leading-none text-[#0b1633] sm:text-[32px]">{value}</p>
          <Change value={change} points={points} />
        </div>
        <Sparkline values={spark} color={color} />
      </div>
    </Card>
  );
}

function Bar({ value, max, color = "#2563eb" }: { value: number; max: number; color?: string }) {
  const width = max ? Math.max(2, (value / max) * 100) : 0;
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#eef2f8]">
      <div className="h-full rounded-full" style={{ width: `${width}%`, background: color }} />
    </div>
  );
}

function LineChart({ points, height = 170 }: { points: Array<{ label: string; value: number }>; height?: number }) {
  const w = 640;
  const h = height;
  const padL = 28;
  const padB = 22;
  const max = Math.max(5, ...points.map((p) => p.value));
  const niceMax = Math.ceil(max / 10) * 10;
  const x = (i: number) => padL + (i * (w - padL - 8)) / Math.max(1, points.length - 1);
  const y = (v: number) => h - padB - (v / niceMax) * (h - padB - 8);
  const line = points.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const ticks = [0, niceMax / 2, niceMax];
  const labelEvery = Math.ceil(points.length / 7);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="New users per day">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={padL} x2={w - 8} y1={y(t)} y2={y(t)} stroke="#edf1f7" />
          <text x={padL - 6} y={y(t) + 4} textAnchor="end" fontSize="10" fill="#94a3b8">
            {t}
          </text>
        </g>
      ))}
      <polygon points={`${x(0)},${h - padB} ${line} ${x(points.length - 1)},${h - padB}`} fill="#2563eb" fillOpacity="0.08" />
      <polyline points={line} fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinejoin="round" />
      {points.map((p, i) => (
        <g key={p.label}>
          <circle cx={x(i)} cy={y(p.value)} r="3" fill="#fff" stroke="#2563eb" strokeWidth="2">
            <title>{`${p.label}: ${p.value}`}</title>
          </circle>
          {i % labelEvery === 0 ? (
            <text x={x(i)} y={h - 6} textAnchor="middle" fontSize="10" fill="#94a3b8">
              {p.label}
            </text>
          ) : null}
        </g>
      ))}
    </svg>
  );
}

function RetentionChart({ points }: { points: Array<{ day: number; percent: number }> }) {
  const w = 320;
  const h = 130;
  const padL = 30;
  const padB = 20;
  const x = (i: number) => padL + (i * (w - padL - 10)) / Math.max(1, points.length - 1);
  const y = (v: number) => h - padB - (v / 100) * (h - padB - 8);
  const line = points.map((p, i) => `${x(i)},${y(p.percent)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="Share of new users active each day after signing up">
      {[0, 50, 100].map((t) => (
        <g key={t}>
          <line x1={padL} x2={w - 10} y1={y(t)} y2={y(t)} stroke="#edf1f7" />
          <text x={padL - 5} y={y(t) + 3} textAnchor="end" fontSize="9" fill="#94a3b8">
            {t}%
          </text>
        </g>
      ))}
      <polygon points={`${x(0)},${h - padB} ${line} ${x(points.length - 1)},${h - padB}`} fill="#2563eb" fillOpacity="0.08" />
      <polyline points={line} fill="none" stroke="#2563eb" strokeWidth="2" />
      {points.map((p, i) => (
        <g key={p.day}>
          <circle cx={x(i)} cy={y(p.percent)} r="2.6" fill="#2563eb">
            <title>{`Day ${p.day}: ${p.percent}%`}</title>
          </circle>
          <text x={x(i)} y={h - 5} textAnchor="middle" fontSize="9" fill="#94a3b8">
            Day {p.day}
          </text>
        </g>
      ))}
    </svg>
  );
}

const SOURCE_ICON: Record<string, string> = {
  Threads: "@",
  Facebook: "f",
  Instagram: "◎",
  Search: "🔍",
  "AI chat": "✦",
  Pinterest: "P",
  Email: "✉",
  YouTube: "▶",
  "Other websites": "↗",
  "App Store": "📱",
  "Apple or Google sign-in": "🔑",
  "Link from another app": "✎",
  "Typed in or bookmark": "⌨",
  "Returning members": "↺",
};

/** On a phone the lower panels fold into rows; on desktop they are always open. */
function Section({ summary, children, className = "" }: { summary: ReactNode; children: ReactNode; className?: string }) {
  return (
    <>
      <details className={`group rounded-2xl border border-[#e3e9f2] bg-white shadow-[0_4px_18px_rgba(15,23,42,0.04)] lg:hidden ${className}`}>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4">
          {summary}
          <span className="text-xl text-[#2563eb] transition group-open:rotate-90">›</span>
        </summary>
        <div className="border-t border-[#eef2f8] p-4">{children}</div>
      </details>
      <Card className={`hidden lg:block ${className}`}>{children}</Card>
    </>
  );
}

function SectionSummary({ icon, title, line }: { icon: string; title: string; line: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef4ff] text-lg">{icon}</span>
      <div>
        <p className="text-[16px] font-black text-[#0b1633]">{title}</p>
        <p className="text-xs font-semibold text-[#6b7589]">{line}</p>
      </div>
    </div>
  );
}

/**
 * EVERY EMAIL IN ONE LIST, OPENING IN PLACE (rewritten 2026-11-10).
 *
 * Louis: "when I click an email from the current analytics dashboard, it
 * opens an older email page instead of displaying the information in the
 * current interface. This is exactly the problem I want to stop."
 *
 * It used to be two sections - COMING UP and ALREADY SENT - and a row was a
 * link to /admin/campaigns?open=<id>, which threw you out of the page you
 * were reading. Now it is one chronological list with filters, and a row
 * opens underneath itself.
 *
 * The detail comes from /api/admin/campaigns?campaignId=<id>, the endpoint
 * that already served the campaigns page: same body, same numbers, same
 * source of truth, so the expanded view can never disagree with the row above
 * it. That disagreement is what the audit found - two tables, two open counts
 * for one email. See docs/EMAIL_AUDIT.md.
 *
 * Editing and sending stay on /admin/campaigns, reached by a button inside an
 * expanded row. A deliberate split: this screen reads, that one acts, and
 * there is exactly one of each.
 */

const STATE_TONE: Record<string, string> = {
  sent: "bg-[#e7f7ee] text-[#1f6b45]",
  sending: "bg-[#dcfce7] text-[#15803d]",
  armed: "bg-[#eaf1ff] text-[#2f4fa8]",
  missed: "bg-[#fee2e2] text-[#b91c1c]",
  scheduled: "bg-[#fff0e3] text-[#9a5a00]",
  paused: "bg-[#f1f5f9] text-[#64748b]",
  draft: "bg-[#f1f5f9] text-[#64748b]",
};

/**
 * The filter chips. Deliberately five, matching the states Louis actually
 * has: anything else (missed, draft) earns a chip only when a row is in it,
 * rather than standing there permanently saying zero.
 */
const FILTERS: Array<{ key: string; label: string; match: (state: string) => boolean }> = [
  { key: "all", label: "All", match: () => true },
  { key: "scheduled", label: "Scheduled", match: (s) => s === "scheduled" || s === "armed" },
  { key: "sending", label: "Sending", match: (s) => s === "sending" },
  { key: "sent", label: "Sent", match: (s) => s === "sent" },
  { key: "paused", label: "Paused", match: (s) => s === "paused" },
  { key: "missed", label: "Missed", match: (s) => s === "missed" },
  { key: "draft", label: "Draft", match: (s) => s === "draft" },
];

/** Always offered; the rest appear only when something is in them. */
const ALWAYS_SHOWN = new Set(["all", "scheduled", "sending", "sent", "paused"]);

type CampaignDetail = {
  campaign_id: string;
  subject: string | null;
  html: string | null;
  status: string | null;
  scheduled_for: string | null;
  kind: string | null;
  target_groups: string[] | null;
  previewText: string | null;
  from: string | null;
  stats: {
    sent: number | null;
    failed: number | null;
    opens: number | null;
    clicks: number | null;
    bounces: number | null;
    complaints: number | null;
    open_rate: number | null;
    click_rate: number | null;
    started_at: string | null;
    completed_at: string | null;
  } | null;
  links: Array<{ url: string; clicks: number }> | null;
  arrivals: number | null;
};

/**
 * The simple game view (Louis, 2026-11-22: "simple: how many different people
 * are playing a day, 7 days, 30 days, how many boards are finished"): one row
 * per number, four fixed windows, nothing else.
 */
function HeadlineTable({ rows }: { rows: Array<{ label: string; hint: string; today: number; week: number; month: number; allTime: number }> }) {
  return (
    <Card>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] border-separate border-spacing-y-2 text-sm">
          <thead>
            <tr className="text-right text-xs font-bold text-[#64748b]">
              <th className="pb-1 text-left font-bold" />
              <th className="pb-1 font-bold">Today</th>
              <th className="pb-1 font-bold">7 days</th>
              <th className="pb-1 font-bold">30 days</th>
              <th className="pb-1 font-bold">Since launch</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} title={r.hint}>
                <td className="pr-3 align-middle">
                  <p className="font-black text-[#0b1633]">{r.label}</p>
                  <p className="text-[11px] font-semibold leading-snug text-[#8a94a6]">{r.hint}</p>
                </td>
                <td className="pl-3 text-right align-middle text-2xl font-black text-[#0b1633]">{fmt(r.today)}</td>
                <td className="pl-3 text-right align-middle text-2xl font-black text-[#0b1633]">{fmt(r.week)}</td>
                <td className="pl-3 text-right align-middle text-2xl font-black text-[#0b1633]">{fmt(r.month)}</td>
                <td className="pl-3 text-right align-middle text-lg font-black text-[#64748b]">{fmt(r.allTime)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

/** Players, most active first (Louis, 2026-11-22: "the people who have played, with how much they played, in order of most active"). */
function ActivePlayers({ players, columns }: { players: Array<{ userId: string; name: string; a: number; b: number; c: number; last: string }>; columns: [string, string, string?] }) {
  return (
    <Card>
      <CardTitle icon="🏆">Most active players</CardTitle>
      {players.length ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[440px] border-separate border-spacing-y-1 text-sm">
            <thead>
              <tr className="text-right text-xs font-bold text-[#64748b]">
                <th className="pb-1 text-left font-bold">#</th>
                <th className="pb-1 text-left font-bold">Player</th>
                <th className="pb-1 font-bold">{columns[0]}</th>
                <th className="pb-1 font-bold">{columns[1]}</th>
                {columns[2] ? <th className="pb-1 font-bold">{columns[2]}</th> : null}
                <th className="pb-1 font-bold">Last played</th>
              </tr>
            </thead>
            <tbody>
              {players.map((p, i) => (
                <tr key={p.userId}>
                  <td className="pr-2 font-black text-[#94a3b8]">{i + 1}</td>
                  <td className="pr-3 font-black text-[#0b1633]">{p.name}</td>
                  <td className="pl-3 text-right font-black">{fmt(p.a)}</td>
                  <td className="pl-3 text-right font-black">{fmt(p.b)}</td>
                  {columns[2] ? <td className="pl-3 text-right font-black">{fmt(p.c)}</td> : null}
                  <td className="pl-3 text-right text-xs font-bold text-[#64748b]">{new Date(p.last).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-sm font-semibold text-[#64748b]">Nobody yet.</p>
      )}
    </Card>
  );
}

/** The "More detail" half of a game tab: figure tables and breakdown bars, since launch and for the period. */
function GameDetail({
  sections,
  breakdowns,
}: {
  sections: Array<{ key: string; icon: string; title: string; figures: Array<{ label: string; hint: string; allTime: number; period: number; unit?: string }> }>;
  breakdowns: Array<{ title: string; rows: Array<{ label: string; allTime: number; period: number }> }>;
}) {
  return (
    <div className="space-y-4">
      {sections.map((section) => (
        <Card key={section.key}>
          <CardTitle icon={section.icon}>{section.title}</CardTitle>
          <table className="w-full border-separate border-spacing-y-1.5 text-sm">
            <thead>
              <tr className="text-left text-xs font-bold text-[#64748b]">
                <th className="pb-1 font-bold">What</th>
                <th className="pb-1 text-right font-bold">Since launch</th>
                <th className="pb-1 text-right font-bold">This period</th>
              </tr>
            </thead>
            <tbody>
              {section.figures.map((f) => {
                const show = (n: number) => (f.unit === "percent" ? `${n}%` : fmt(n));
                return (
                  <tr key={f.label} title={f.hint}>
                    <td className="pr-3">
                      <p className="font-black text-[#0b1633]">{f.label}</p>
                      {f.hint ? <p className="text-[11px] font-semibold text-[#8a94a6]">{f.hint}</p> : null}
                    </td>
                    <td className="pl-3 text-right font-black">{show(f.allTime)}</td>
                    <td className="pl-3 text-right font-black">{show(f.period)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      ))}
      {breakdowns.map((b) => {
        const widest = Math.max(1, ...b.rows.map((r) => r.allTime));
        return (
          <Card key={b.title}>
            <CardTitle icon="📊">{b.title}</CardTitle>
            {b.rows.length ? (
              <table className="w-full border-separate border-spacing-y-1.5 text-sm">
                <tbody>
                  {b.rows.map((r) => (
                    <tr key={r.label}>
                      <td className="pr-3 font-bold text-[#0b1633]">{r.label}</td>
                      <td className="w-[30%]">
                        <Bar value={r.allTime} max={widest} />
                      </td>
                      <td className="pl-3 text-right font-black">{fmt(r.allTime)}</td>
                      <td className="pl-3 text-right font-black text-[#64748b]">{fmt(r.period)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-sm font-semibold text-[#64748b]">Nothing recorded yet.</p>
            )}
          </Card>
        );
      })}
    </div>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-xl bg-white px-3 py-2">
      <p className="text-[10px] font-black uppercase tracking-wide text-[#94a3b8]">{label}</p>
      <p className="text-base font-black text-[#0f172a]">{value}</p>
      {note ? <p className="text-[10px] font-semibold text-[#94a3b8]">{note}</p> : null}
    </div>
  );
}

/**
 * The expanded half of a row. One fetch, and it says plainly when a number is
 * not available rather than printing a zero that looks like a measurement.
 */
function EmailDetail({ row }: { row: DashboardData["emailList"][number] }) {
  const [detail, setDetail] = useState<CampaignDetail | null>(null);
  // Seeded from the row rather than reset inside the effect. Opening a
  // different email remounts this component (it is keyed by the row), so
  // there is no stale state to clear, and setting state synchronously in an
  // effect body is a cascading render React rightly complains about. The
  // retry button below does the resetting, which is an event, not an effect.
  const [loading, setLoading] = useState(Boolean(row.campaignId));
  const [failed, setFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!row.campaignId) return;
    let cancelled = false;

    void (async () => {
      const response = await fetch(`/api/admin/campaigns?campaignId=${encodeURIComponent(row.campaignId as string)}`, {
        cache: "no-store",
      });
      if (cancelled) return;
      if (!response.ok) throw new Error(`campaign ${response.status}`);
      const body = (await response.json()) as { campaign?: CampaignDetail };
      if (cancelled) return;
      setDetail(body.campaign ?? null);
      setLoading(false);
    })().catch(() => {
      // supabase-js and fetch both fail quietly in their own ways, so this
      // says so on screen instead of leaving a skeleton turning forever.
      if (cancelled) return;
      setFailed(true);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [row.campaignId, reloadKey]);

  if (!row.campaignId) {
    return (
      <div className="rounded-xl bg-[#f8fafc] px-3 py-4 text-sm font-semibold text-[#64748b]">
        This one was sent through Systeme, before Bible Buddy sent its own email. The numbers above are
        everything kept for it — there is no saved copy of the email itself to show.
      </div>
    );
  }

  if (loading) {
    return <div className="h-24 animate-pulse rounded-xl bg-[#f1f5f9]" />;
  }

  if (failed || !detail) {
    return (
      <div role="alert" className="rounded-xl bg-[#f8fafc] px-3 py-4 text-center">
        <p className="text-sm font-semibold text-[#64748b]">Couldn&rsquo;t load this email.</p>
        <button
          type="button"
          onClick={() => {
            setFailed(false);
            setLoading(true);
            setReloadKey((k) => k + 1);
          }}
          className="mt-2 inline-flex min-h-[36px] items-center justify-center rounded-lg bg-[#0056fd] px-4 text-sm font-black shadow-sm transition active:scale-[0.98]"
          style={{ color: "#ffffff" }}
        >
          Try Again
        </button>
      </div>
    );
  }

  const s = detail.stats;
  const num = (v: number | null | undefined) => (v == null ? "—" : v.toLocaleString());
  const rateOf = (part: number | null | undefined, whole: number | null | undefined) =>
    part == null || !whole ? "—" : `${Math.round((part / whole) * 1000) / 10}%`;

  const when = (iso: string | null | undefined) =>
    iso
      ? new Date(iso).toLocaleString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
        })
      : "—";

  return (
    <div className="grid gap-3 rounded-xl bg-[#f8fafc] p-3">
      <div className="grid gap-1">
        <p className="text-sm font-black leading-snug text-[#0f172a]">{detail.subject || row.subject}</p>
        <p className="text-[11px] font-semibold text-[#64748b]">
          {detail.from ? `From ${detail.from}` : "Sender not recorded"}
          {detail.previewText ? ` · “${detail.previewText}”` : ""}
        </p>
        <p className="text-[11px] font-semibold text-[#94a3b8]">
          {row.automated
            ? `Automation · running${s?.started_at ? ` since ${when(s.started_at)}` : ""} · ${
                detail.target_groups?.length ? detail.target_groups.join(", ") : "everyone due"
              }`
            : row.state === "sent"
              ? `Sent ${when(s?.completed_at || row.when)}`
              : row.state === "paused"
                ? `Paused${detail.scheduled_for ? ` · was due ${when(detail.scheduled_for)}` : ""}`
                : row.state === "missed"
                  ? `Its date passed on ${when(detail.scheduled_for)} and nothing went out`
                  : `Due ${when(detail.scheduled_for)} · ${
                      detail.target_groups?.length ? detail.target_groups.join(", ") : "everyone"
                    }`}
        </p>
      </div>

      {row.state === "sent" || row.automated || (s?.sent ?? 0) > 0 ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Stat label="Recipients" value={num(s?.sent ?? row.recipients)} />
          <Stat label="Opens" value={num(s?.opens ?? row.opens)} note={rateOf(s?.opens, s?.sent) + " — scanners included"} />
          <Stat
            label="Clicks"
            value={row.clicks == null ? "not counted" : num(row.clicks)}
            note={row.clicks == null ? "SES stopped counting on 9 Nov" : rateOf(row.clicks, s?.sent)}
          />
          <Stat
            label="Arrived on site"
            value={row.arrivals == null ? "—" : num(row.arrivals)}
            note={row.arrivals == null ? "only from 9 Nov onward" : "distinct readers"}
          />
        </div>
      ) : null}

      {(s?.bounces ?? 0) > 0 || (s?.failed ?? 0) > 0 || (s?.complaints ?? 0) > 0 ? (
        <p className="text-[11px] font-semibold text-[#b91c1c]">
          {num(s?.bounces)} bounced · {num(s?.failed)} failed · {num(s?.complaints)} marked it spam
        </p>
      ) : null}

      {detail.links === null ? (
        <p className="text-[11px] font-semibold text-[#94a3b8]">
          Per-link clicks are not recorded for this one. SES click tracking was turned off on 9 November so
          that email links open the app instead of Chrome.
        </p>
      ) : detail.links.length ? (
        <div className="grid gap-1">
          <p className="text-[10px] font-black uppercase tracking-wide text-[#94a3b8]">Links people clicked</p>
          {detail.links.map((l) => (
            <div key={l.url} className="flex items-center gap-2 text-[11px]">
              <span className="min-w-0 flex-1 truncate font-semibold text-[#475569]">{l.url}</span>
              <span className="shrink-0 font-black text-[#0f172a]">{l.clicks}</span>
            </div>
          ))}
        </div>
      ) : null}

      {detail.html ? (
        <div className="grid gap-1">
          <p className="text-[10px] font-black uppercase tracking-wide text-[#94a3b8]">
            The email itself, as it was sent
          </p>
          <iframe
            title={`Preview of ${detail.subject || row.subject}`}
            // The saved body, rendered as HTML rather than flattened to text.
            // sandbox with no permissions: no scripts, no forms, no top-level
            // navigation, so a preview can never do anything but look like an
            // email. An admin screen rendering stored HTML is exactly where
            // that matters.
            sandbox=""
            className="h-[360px] w-full rounded-lg border border-[#e2e8f0] bg-white"
            srcDoc={`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.6;color:#1f2937;margin:0;padding:16px;max-width:600px}img{max-width:100%;height:auto}a{color:#0056fd}</style></head><body>${detail.html}</body></html>`}
          />
        </div>
      ) : (
        <p className="text-[11px] font-semibold text-[#94a3b8]">No saved copy of this email to preview.</p>
      )}

      <div>
        <Link
          href={`/admin/campaigns?open=${encodeURIComponent(detail.campaign_id)}`}
          className="inline-flex min-h-[36px] items-center justify-center rounded-lg border border-[#cbd5e1] bg-white px-4 text-xs font-black text-[#0f172a] transition hover:bg-[#f1f5f9]"
        >
          Edit, schedule or send →
        </Link>
      </div>
    </div>
  );
}

type EmailRowData = DashboardData["emailList"][number];

const rowKey = (r: EmailRowData) => r.campaignId || `${r.subject}-${r.when}`;

const dateLabel = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "—";

/** The date and what KIND of date it is, never mixed silently. */
const whenNote = (r: EmailRowData) =>
  r.automated
    ? "running"
    : r.whenKind === "scheduled"
      ? "due"
      : r.whenKind === "sent"
        ? "sent"
        : r.whenKind === "started"
          ? "started"
          : "";

/* Column headings on wide screens only. On a phone the row reads as a card
   and headings over four tiny numbers help nobody. */
function EmailHeadings() {
  return (
    <div className="hidden items-center gap-3 border-b border-[#e2e8f0] pb-1.5 text-[10px] font-black uppercase tracking-wide text-[#94a3b8] lg:flex">
      <span className="min-w-0 flex-1">Email</span>
      <span className="w-20 shrink-0">Status</span>
      <span className="w-20 shrink-0 text-right">Date</span>
      <span className="w-20 shrink-0 text-right">Recipients</span>
      <span className="w-16 shrink-0 text-right">Opens</span>
      <span className="w-16 shrink-0 text-right">Clicks</span>
    </div>
  );
}

function EmailRow({ r, isOpen, onToggle }: { r: EmailRowData; isOpen: boolean; onToggle: () => void }) {
  const id = rowKey(r);
  return (
    <div className="border-b border-[#eef2f7] last:border-b-0">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className={`-mx-2 flex w-[calc(100%+1rem)] items-center gap-3 rounded-lg px-2 py-2.5 text-left text-sm transition hover:bg-[#f8fafc] ${
          isOpen ? "bg-[#f8fafc]" : ""
        }`}
      >
        <span className="min-w-0 flex-1">
          <span className="block truncate font-bold text-[#0f172a]">{r.subject}</span>
          <span className="mt-0.5 flex items-center gap-1.5 lg:hidden">
            <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${STATE_TONE[r.state] ?? STATE_TONE.draft}`}>
              {r.state}
            </span>
            <span className="text-[10px] font-semibold text-[#94a3b8]">
              {dateLabel(r.when)} {whenNote(r)} · {(r.recipients ?? 0).toLocaleString()} sent
            </span>
          </span>
        </span>

        {r.automated ? (
          <span className="hidden shrink-0 rounded-full bg-[#eef2ff] px-2 py-0.5 text-[10px] font-black text-[#4338ca] lg:inline">
            Automated
          </span>
        ) : null}

        <span className={`hidden w-20 shrink-0 rounded-full px-2 py-0.5 text-center text-[11px] font-black lg:inline ${STATE_TONE[r.state] ?? STATE_TONE.draft}`}>
          {r.state}
        </span>
        <span className="hidden w-20 shrink-0 text-right text-[11px] font-bold text-[#64748b] lg:inline">
          {dateLabel(r.when)}
          <span className="ml-1 font-semibold text-[#94a3b8]">{whenNote(r)}</span>
        </span>
        <span className="hidden w-20 shrink-0 text-right text-[11px] font-semibold text-[#475569] lg:inline">
          {r.recipients == null ? "—" : r.recipients.toLocaleString()}
        </span>
        <span className="hidden w-16 shrink-0 text-right text-[11px] font-semibold text-[#475569] lg:inline">
          {r.opens == null ? "—" : r.opens.toLocaleString()}
        </span>
        {/* A dash, not a zero. Clicks stopped being counted on 9 Nov and
            printing 0 would read as "nobody clicked". */}
        <span className="hidden w-16 shrink-0 text-right text-[11px] font-semibold text-[#475569] lg:inline">
          {r.clicks == null ? "—" : r.clicks.toLocaleString()}
        </span>
      </button>

      {/* Keyed by the row, so opening a different email mounts a fresh one
          rather than showing the last one's numbers while the new request is
          still in the air. */}
      {isOpen ? (
        <div className="pb-3">
          <EmailDetail key={id} row={r} />
        </div>
      ) : null}
    </div>
  );
}

/**
 * Louis, 2026-11-10: "i dont wanna see them in the damn email analytics page
 * its just sent emails at the top!!! and sending under or in a drop down
 * menu!!!"
 *
 * So the page IS the sent emails. Everything that has not gone out - the
 * scheduled ones, the paused ones, the automations - sits behind one closed
 * button underneath. It is still one list off one source; what changed is
 * that the thing he opens this page to read is the thing he sees first,
 * instead of being outnumbered two to one by emails that have not happened.
 */
/**
 * The five-day welcome funnel, read as a funnel.
 *
 * Louis, 2026-11-11: "track the 5 emails at the top. And then under that ...
 * the weekly emails, the new ones that we're doing for each devotional."
 *
 * This asks a different question from the list below it. A campaign asks "how
 * did that send do"; a funnel asks "where do people stop", which is why the
 * waiting column is here and not there.
 *
 * It states plainly that clicks are not measurable rather than printing a 0
 * that reads as "nobody clicked". Every welcome CTA currently points at the App
 * Store, which reports nothing back to us, and SES click tracking has been off
 * since 9 November because rewriting links broke them opening the app.
 */
function WelcomeFunnel({ funnel }: { funnel?: DashboardData["welcomeFunnel"] }) {
  if (!funnel) return null;

  if (!funnel.available) {
    return (
      <div className="mb-4 rounded-xl border border-[#fde68a] bg-[#fffbeb] px-3 py-2.5">
        <p className="text-[11px] font-black text-[#92400e]">
          Welcome funnel columns are not on this database yet — run
          supabase/migrations/20261111_email_buckets.sql
        </p>
      </div>
    );
  }

  const armedCount = funnel.steps.filter((s) => s.armed).length;
  const totalSent = funnel.steps.reduce((n, s) => n + s.sent, 0);

  return (
    <div className="mb-5">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-[12px] font-black text-[#0f172a]">Welcome funnel · 5 emails</p>
        <p className="text-[11px] font-bold text-[#64748b]">
          {armedCount === 0
            ? "nothing armed — nobody receives these yet"
            : `${armedCount} of 5 armed · ${fmt(totalSent)} sent · ${fmt(funnel.bucket1)} in the funnel`}
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#e2e8f0]">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#f8fafc] text-[10px] font-black uppercase tracking-wide text-[#64748b]">
              <th className="px-3 py-2">Day</th>
              <th className="px-2 py-2">Status</th>
              <th className="px-2 py-2 text-right">Sent</th>
              <th className="px-2 py-2 text-right">Opens</th>
              <th className="px-2 py-2 text-right">Visits</th>
              <th className="px-2 py-2 text-right">Bounced</th>
              <th className="px-2 py-2 text-right">Waiting</th>
            </tr>
          </thead>
          <tbody>
            {funnel.steps.map((s) => (
              <tr key={s.campaignId} className="border-t border-[#f1f5f9] text-[12px]">
                <td className="px-3 py-2">
                  <span className="font-black text-[#0f172a]">Day {s.step}</span>
                  <span className="ml-2 text-[11px] font-semibold text-[#64748b]">
                    {s.subject ?? "not installed"}
                  </span>
                </td>
                <td className="px-2 py-2">
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-black ${
                      s.armed ? "bg-[#dcfce7] text-[#166534]" : "bg-[#f1f5f9] text-[#64748b]"
                    }`}
                  >
                    {s.armed ? "armed" : "paused"}
                  </span>
                </td>
                <td className="px-2 py-2 text-right font-black text-[#0f172a]">{fmt(s.sent)}</td>
                <td className="px-2 py-2 text-right text-[#334155]">
                  {s.sent === 0 ? "—" : `${fmt(s.opens)}`}
                  {s.openRate !== null && s.sent > 0 ? (
                    <span className="ml-1 text-[10px] font-semibold text-[#94a3b8]">{s.openRate}%</span>
                  ) : null}
                </td>
                {/*
                  Visits, not clicks, and "n/a" rather than 0 where a click
                  could not have been counted by anyone. A 0 here would read as
                  "nobody was interested" when it means "this email has no link
                  of ours in it" - the App Store is its only CTA and Apple
                  reports nothing back.
                */}
                <td className="px-2 py-2 text-right text-[#334155]">
                  {!s.measurable ? (
                    <span className="text-[10px] font-black text-[#b45309]" title="App Store only — no link we can count">
                      n/a
                    </span>
                  ) : s.sent === 0 ? (
                    "—"
                  ) : (
                    fmt(s.arrivals)
                  )}
                </td>
                <td className="px-2 py-2 text-right text-[#334155]">{s.sent === 0 ? "—" : fmt(s.bounces)}</td>
                <td className="px-2 py-2 text-right text-[#334155]">{s.waiting ? fmt(s.waiting) : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-2 space-y-1">
        <p className="text-[11px] font-semibold text-[#64748b]">
          <span className="font-black text-[#0f172a]">Opens include scanners.</span> Every open on
          record is a proxy fetch as often as a person, so treat the rate as a ceiling.
        </p>
        {funnel.steps.some((s) => !s.measurable) ? (
          <p className="text-[11px] font-semibold text-[#b45309]">
            <span className="font-black">
              Day {funnel.steps.filter((s) => !s.measurable).map((s) => s.step).join(", ")} shows n/a
              because it has no link of ours to count.
            </span>{" "}
            Its only CTA is the App Store, which reports nothing back to us — so an Android reader
            has nowhere to go either. Pair it with <code>mybiblebuddy.net</code>, the way every other
            day does, and both are fixed.
          </p>
        ) : null}
        <p className="text-[11px] font-semibold text-[#64748b]">
          <span className="font-black text-[#0f172a]">Visits are the honest signal.</span> SES click
          tracking is off on purpose since 9 Nov — it rewrote links through awstrack.me and they
          stopped opening the app. A visit is counted when a reader lands on the site from the email.
        </p>
        <p className="text-[11px] font-semibold text-[#64748b]">
          {fmt(funnel.bucket2)} subscribers are in the broadcast audience ·{" "}
          {fmt(funnel.bucket1)} are in the funnel · the single welcome this replaced sent{" "}
          {fmt(funnel.retiredWelcomeSends)}.
        </p>
      </div>
    </div>
  );
}

function EmailList({ emails }: { emails?: DashboardData["emailList"] }) {
  // One open at a time, which is what keeps the page short enough to scan.
  const [openId, setOpenId] = useState<string | null>(null);
  const [showRest, setShowRest] = useState(false);
  const [restFilter, setRestFilter] = useState("all");

  if (!emails || !emails.length) {
    return <p className="text-sm font-semibold text-[#94a3b8]">No emails yet.</p>;
  }

  const sent = emails.filter((e) => e.state === "sent");
  const rest = emails.filter((e) => e.state !== "sent");

  const restFilters = FILTERS.filter((f) => f.key !== "sent");
  const counts = new Map<string, number>();
  for (const f of restFilters) counts.set(f.key, rest.filter((e) => f.match(e.state)).length);
  const chips = restFilters.filter((f) => ALWAYS_SHOWN.has(f.key) || (counts.get(f.key) ?? 0) > 0);
  const active = restFilters.find((f) => f.key === restFilter) ?? restFilters[0];
  const restRows = rest.filter((e) => active.match(e.state));

  // "16 scheduled, 22 paused, 5 automated" - says what is behind the button
  // before it is opened, so it is not a mystery drawer.
  const summary = (
    [
      [counts.get("scheduled") ?? 0, "scheduled"],
      [rest.filter((e) => e.automated).length, "automated"],
      [counts.get("paused") ?? 0, "paused"],
      [counts.get("missed") ?? 0, "missed"],
      [counts.get("draft") ?? 0, "draft"],
    ] as Array<[number, string]>
  )
    .filter(([n]) => n > 0)
    .map(([n, label]) => `${n} ${label}`)
    .join(", ");

  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <div className="mt-1">
      <EmailHeadings />

      {sent.length === 0 ? (
        <p className="py-4 text-sm font-semibold text-[#94a3b8]">Nothing sent yet.</p>
      ) : (
        sent.map((r) => (
          <EmailRow key={rowKey(r)} r={r} isOpen={openId === rowKey(r)} onToggle={() => toggle(rowKey(r))} />
        ))
      )}

      {rest.length > 0 ? (
        <div className="mt-3 border-t border-[#e2e8f0] pt-3">
          <button
            type="button"
            aria-expanded={showRest}
            onClick={() => setShowRest((v) => !v)}
            className="flex w-full items-center justify-between rounded-lg bg-[#f8fafc] px-3 py-2 text-left transition hover:bg-[#f1f5f9]"
          >
            <span className="text-[12px] font-black text-[#475569]">
              Not sent yet
              <span className="ml-2 font-semibold text-[#94a3b8]">{summary}</span>
            </span>
            <span className="text-[11px] font-black text-[#94a3b8]">{showRest ? "Hide ▴" : "Show ▾"}</span>
          </button>

          {showRest ? (
            <div className="mt-3">
              <div className="mb-3 flex flex-wrap gap-1.5">
                {chips.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setRestFilter(f.key)}
                    className={`rounded-full px-3 py-1 text-[11px] font-black transition ${
                      restFilter === f.key
                        ? "bg-[#0f172a] text-white"
                        : "bg-[#f1f5f9] text-[#475569] hover:bg-[#e2e8f0]"
                    }`}
                  >
                    {f.label} {counts.get(f.key) ?? 0}
                  </button>
                ))}
              </div>

              <EmailHeadings />

              {restRows.length === 0 ? (
                <p className="py-4 text-sm font-semibold text-[#94a3b8]">Nothing with that status.</p>
              ) : (
                restRows.map((r) => (
                  <EmailRow key={rowKey(r)} r={r} isOpen={openId === rowKey(r)} onToggle={() => toggle(rowKey(r))} />
                ))
              )}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export default function AnalyticsDashboardView({
  data: d,
  windowKey,
  onWindow,
  onRefresh,
  loading,
  refreshing,
  error,
}: {
  data: (DashboardData & { snapshotAt?: string }) | null;
  windowKey: DashboardWindow;
  onWindow: (w: DashboardWindow) => void;
  onRefresh: () => void;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
}) {
  const windowLabel = WINDOWS.find((w) => w.key === windowKey)?.label || "";

  // Read once on mount rather than from useSearchParams, which would force
  // this page into a Suspense boundary for a value that only matters here.
  const [tab, setTabState] = useState<AnalyticsTab>("overview");
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("tab");
    if (isTab(fromUrl)) setTabState(fromUrl);
  }, []);
  const setTab = (next: AnalyticsTab) => {
    setTabState(next);
    const url = new URL(window.location.href);
    if (next === "overview") url.searchParams.delete("tab");
    else url.searchParams.set("tab", next);
    window.history.replaceState(null, "", url.toString());
  };

  return (
    <div className="bb-cv-page bb-analytics-page min-h-screen bg-[#f5f8fc] px-4 pb-28 pt-5 text-[#0b1633] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <header className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="flex items-center gap-2 whitespace-nowrap text-[21px] font-black sm:text-[32px]">
                <span className="text-[#2563eb]">📖</span> Bible Buddy <span className="text-[#cbd5e1]">|</span> Analytics
              </h1>
              <p className="mt-1 text-sm font-medium text-[#64748b]">
                Growth, engagement, and retention at a glance.{" "}
                {/* The two pages answer different questions: this one is how
                    much happened, Product Health is whether it worked. */}
                <a href="/admin/product-health" className="font-bold text-[#0056FD] underline">
                  Product Health →
                </a>
              </p>
            </div>
            <button
              type="button"
              onClick={onRefresh}
              disabled={refreshing}
              aria-label="Refresh with live numbers"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#dbe3ee] bg-white text-lg lg:hidden"
            >
              <span className={refreshing ? "animate-spin" : ""}>↻</span>
            </button>
          </div>
          <div className="flex flex-col items-stretch gap-1.5 lg:items-end">
            <div className="flex items-center gap-2">
              <div className="grid flex-1 grid-cols-4 rounded-xl border border-[#dbe3ee] bg-white p-1 text-sm font-bold lg:flex-none">
                {WINDOWS.map((w) => (
                  <button
                    key={w.key}
                    type="button"
                    onClick={() => onWindow(w.key)}
                    className={`rounded-lg px-3 py-2 transition ${
                      windowKey === w.key ? "bg-[#2563eb] text-white shadow" : "text-[#334155] hover:bg-[#f1f5fb]"
                    }`}
                  >
                    <span className="lg:hidden">{w.short}</span>
                    <span className="hidden lg:inline">{w.label}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onRefresh}
                disabled={refreshing}
                aria-label="Refresh with live numbers"
                className="hidden h-11 w-11 items-center justify-center rounded-xl border border-[#dbe3ee] bg-white text-lg lg:flex"
              >
                <span className={refreshing ? "animate-spin" : ""}>↻</span>
              </button>
            </div>
            <p className="text-xs font-semibold text-[#64748b]">
              Berlin time · {refreshing ? "Refreshing…" : d?.snapshotAt ? `Updated ${ago(d.snapshotAt)}` : ""} ·{" "}
              <Link href="/admin/analytics/legacy" className="underline">
                old page
              </Link>
            </p>
          </div>
        </header>

        <nav
          aria-label="Analytics sections"
          className="mt-5 -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0"
        >
          <div className="inline-flex min-w-full gap-1 rounded-xl border border-[#dbe3ee] bg-white p-1 text-sm font-bold sm:min-w-0">
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                aria-current={tab === t.key ? "page" : undefined}
                className={`whitespace-nowrap rounded-lg px-3 py-2 transition sm:px-4 ${
                  tab === t.key ? "bg-[#2563eb] text-white shadow" : "text-[#334155] hover:bg-[#f1f5fb]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </nav>

        {error ? (
          <p className="mt-6 rounded-xl border border-[#fecaca] bg-[#fef2f2] p-4 text-sm font-bold text-[#b91c1c]">{error}</p>
        ) : null}

        {loading && !d ? (
          <p className="mt-10 text-center text-sm font-bold text-[#64748b]">Loading {windowLabel.toLowerCase()}…</p>
        ) : d ? (
          <div className={`mt-6 space-y-5 transition ${loading ? "opacity-50" : ""}`}>
            {tab === "overview" ? (
              <>
            {/* Sign-ups in the last 24 hours / 7 days / 30 days (Louis, 2026-11-29).
                Always counted back from now, not from the window below. Guarded:
                saved snapshots from before this strip have no signupWindows. */}
            {d.signupWindows ? (
              <Card className="!p-0 overflow-hidden">
                <div className="grid grid-cols-3 divide-x divide-[#e3e9f2]">
                  {(
                    [
                      ["Last 24 hours", d.signupWindows.last24h],
                      ["Last 7 days", d.signupWindows.last7d],
                      ["Last 30 days", d.signupWindows.last30d],
                    ] as const
                  ).map(([label, value]) => (
                    <div key={label} className="px-3 py-4 text-center sm:px-5 sm:py-5">
                      <p className="text-[11px] font-black uppercase tracking-wide text-[#64748b]">Sign-ups</p>
                      <p className="mt-1 text-[34px] font-black leading-none text-[#0b1633] sm:text-[40px]">{fmt(value)}</p>
                      <p className="mt-1.5 text-xs font-bold text-[#475569]">{label}</p>
                    </div>
                  ))}
                </div>
              </Card>
            ) : null}

            {/* Total users - all-time, so it sits above the window-scoped
                cards. Guarded: saved snapshots written before this card
                existed have no totalUsers, and the page reads a snapshot
                before it recomputes. */}
            {d.totalUsers ? (
            <Card className="!p-4 sm:!p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-xl"
                    style={{ background: "#0ea5e918" }}
                  >
                    👥
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-black uppercase tracking-wide text-[#64748b]">Total users</p>
                    <p className="text-[34px] font-black leading-none text-[#0b1633] sm:text-[40px]">
                      {fmt(d.totalUsers.value)}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  <span className="rounded-full bg-[#16a34a14] px-3 py-1.5 text-xs font-black text-[#15803d]">
                    {fmt(d.totalUsers.registered)} registered
                  </span>
                  <span className="rounded-full bg-[#64748b14] px-3 py-1.5 text-xs font-black text-[#475569]">
                    {fmt(d.totalUsers.guests)} guest
                  </span>
                  <span className="rounded-full bg-[#2563eb14] px-3 py-1.5 text-xs font-black text-[#1d4ed8]">
                    +{fmt(d.totalUsers.newInWindow)} {windowLabel.toLowerCase()}
                  </span>
                </div>
              </div>
            </Card>
            ) : null}

            {/* KPI cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              <KpiCard icon="👤" label="New users" value={fmt(d.topCards.newUsers.value)} change={d.topCards.newUsers.change} spark={d.topCards.newUsers.spark} color="#16a34a" />
              <KpiCard icon="👁" label="Visitors" value={fmt(d.topCards.visitors.value)} change={d.topCards.visitors.change} spark={d.topCards.visitors.spark} color="#2563eb" />
              <KpiCard icon="📄" label="Blog views" value={fmt(d.topCards.blogViews.value)} change={d.topCards.blogViews.change} spark={d.topCards.blogViews.spark} color="#7c3aed" />
              <KpiCard icon="%" label="Sign-up rate" value={pct(d.topCards.signupRate.value)} change={d.topCards.signupRate.change} spark={d.topCards.signupRate.spark} color="#e11d48" points />
            </div>

            {/* Retention against a typical app, rolling (Louis, 2026-11-20) */}
            {d.retentionTracker ? <RetentionTrackerCard tracker={d.retentionTracker} /> : null}

            {/* Over time + funnel */}
            <div className="grid gap-5 lg:grid-cols-[1.9fr_1fr]">
              <Card>
                <CardTitle
                  icon="👥"
                  right={
                    <div className="text-right">
                      <p className="text-[11px] font-bold text-[#64748b]">Total new users, 30 days</p>
                      <p className="text-xl font-black">
                        {fmt(d.newUsersOverTime.total)}{" "}
                        <span className={`text-xs ${d.newUsersOverTime.change >= 0 ? "text-[#16a34a]" : "text-[#dc2626]"}`}>
                          {d.newUsersOverTime.change >= 0 ? "▲" : "▼"} {pct(Math.abs(d.newUsersOverTime.change))}
                        </span>
                      </p>
                    </div>
                  }
                >
                  New users over time
                </CardTitle>
                <LineChart
                  points={d.newUsersOverTime.points.map((p) => ({
                    label: new Date(`${p.day}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
                    value: p.value,
                  }))}
                />
              </Card>

              <Card>
                <CardTitle icon="⏷">Sign-up funnel</CardTitle>
                <div className="space-y-3.5">
                  {d.funnel.map((step, i) => {
                    const top = d.funnel[0].value || 1;
                    const prev = i > 0 ? d.funnel[i - 1].value : 0;
                    return (
                      <div key={step.label}>
                        {i > 0 ? (
                          <p className="mb-1 text-[11px] font-bold text-[#94a3b8]">↓ {prev ? pct((step.value / prev) * 100) : "0%"} of the step above</p>
                        ) : null}
                        <div className="flex items-center justify-between text-sm font-bold">
                          <span>{step.label}</span>
                          <span>
                            {fmt(step.value)} <span className="ml-2 text-xs text-[#64748b]">{pct((step.value / top) * 100)}</span>
                          </span>
                        </div>
                        <div className="mt-1.5">
                          <Bar value={step.value} max={top} color={i === 0 ? "#2563eb" : "#3b82f6"} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                {windowKey === "today" || windowKey === "yesterday" ? (
                  <p className="mt-3 text-[11px] font-semibold text-[#94a3b8]">
                    &quot;Returned next day&quot; only counts people whose next day has already happened.
                  </p>
                ) : null}
              </Card>
            </div>

            {/* Study paths / sources / returning */}
            <div className="grid gap-5 lg:grid-cols-3">
              <Card>
                <CardTitle icon="📖">Study paths picked</CardTitle>
                <div className="space-y-3">
                  {d.studyPaths.paths.map((p) => (
                    <div key={p.label} className="grid grid-cols-[1fr_1.1fr_auto_auto] items-center gap-3 text-sm font-bold">
                      <span>{p.label}</span>
                      <Bar value={p.value} max={d.studyPaths.total} />
                      <span className="w-8 text-right">{fmt(p.value)}</span>
                      <span className="w-10 text-right text-xs text-[#64748b]">{pct(d.studyPaths.total ? (p.value / d.studyPaths.total) * 100 : 0)}</span>
                    </div>
                  ))}
                </div>
                {d.studyPaths.devotionals.length ? (
                  <div className="mt-5 border-t border-[#eef2f8] pt-4">
                    <p className="mb-2 text-sm font-black">Devotional breakdown</p>
                    {d.studyPaths.devotionals.map((dv) => (
                      <div key={dv.title} className="flex justify-between py-1 text-sm">
                        <span className="text-[#334155]">{dv.title}</span>
                        <span className="font-bold">{dv.value}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </Card>

              <Section summary={<SectionSummary icon="🔗" title="Traffic sources" line={`Top source: ${d.trafficSources[0]?.source || "—"} (${d.trafficSources[0]?.newUsers ?? 0} new users)`} />}>
                <div className="hidden lg:block">
                  <CardTitle icon="🔗">Traffic sources</CardTitle>
                </div>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-[11px] font-bold uppercase tracking-wide text-[#94a3b8]">
                      <th className="pb-2">Source</th>
                      <th className="pb-2 text-right">Visitors</th>
                      <th className="pb-2 text-right">New users</th>
                      <th className="pb-2 text-right">Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.trafficSources.map((s) => (
                      <Fragment key={s.source}>
                        <tr className="border-t border-[#f1f4f9]">
                          <td className="py-1.5 font-semibold">
                            <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded bg-[#f1f5fb] text-[11px] font-black text-[#475569]">
                              {SOURCE_ICON[s.source] || "·"}
                            </span>
                            {s.source}
                          </td>
                          <td className="py-1.5 text-right">{fmt(s.visitors)}</td>
                          <td className="py-1.5 text-right font-bold">{fmt(s.newUsers)}</td>
                          <td className="py-1.5 text-right text-[#64748b]">{s.rate === null ? "—" : pct(s.rate)}</td>
                        </tr>
                        {/* Search by engine, AI chat by assistant, Other websites by site. */}
                        {(s.breakdown || []).map((b) => (
                          <tr key={`${s.source}:${b.label}`} className="text-xs text-[#64748b]">
                            <td className="py-1 pl-9">{b.label}</td>
                            <td className="py-1 text-right">{fmt(b.visitors)}</td>
                            <td className="py-1 text-right font-bold">{fmt(b.newUsers)}</td>
                            <td className="py-1 text-right">{b.rate === null ? "—" : pct(b.rate)}</td>
                          </tr>
                        ))}
                      </Fragment>
                    ))}
                  </tbody>
                </table>
                <p className="mt-4 mb-2 text-sm font-black">First page they landed on (new users)</p>
                <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  {d.firstLandingPages.map((l) => (
                    <div key={l.page}>
                      <div className="flex justify-between text-xs font-bold">
                        <span>{l.page}</span>
                        <span>{pct(l.percent)}</span>
                      </div>
                      <div className="mt-1">
                        <Bar value={l.percent} max={100} />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] font-semibold text-[#94a3b8]">
                  &quot;—&quot; means some of that source&apos;s clicks arrive without saying where they came from, so the rate can&apos;t be worked out.
                </p>
              </Section>

              <Card>
                <CardTitle icon="🔁">Returning people</CardTitle>
                <div className="grid grid-cols-3 divide-x divide-[#eef2f8] text-center">
                  <div className="px-2">
                    <p className="text-xs font-bold text-[#64748b]">Active today</p>
                    <p className="mt-1 text-2xl font-black sm:text-3xl">{fmt(d.returning.activeToday)}</p>
                    <p className="mt-1 text-[10px] font-semibold text-[#94a3b8]">
                      {fmt(d.returning.studiedToday)} finished something
                    </p>
                  </div>
                  <div className="px-2">
                    <p className="text-xs font-bold text-[#64748b]">Next-day return</p>
                    <p className="mt-1 text-2xl font-black sm:text-3xl">{pctOrNA(d.returning.nextDayReturn)}</p>
                    <p className="mt-1 text-[10px] font-semibold text-[#94a3b8]">
                      {d.returning.nextDayEligible > 0
                        ? `${fmt(d.returning.nextDayReturned)} of ${fmt(d.returning.nextDayEligible)} ${windowKey === "today" ? "from yesterday came back today" : windowKey === "yesterday" ? "from the day before came back" : "came back the next day"}`
                        : "no signups the day before"}
                    </p>
                  </div>
                  <div className="px-2">
                    <p className="text-xs font-bold text-[#64748b]">Still here after 7 days</p>
                    <p className="mt-1 text-2xl font-black sm:text-3xl">{pctOrNA(d.returning.activeAfter7)}</p>
                    <p className="mt-1 text-[10px] font-semibold text-[#94a3b8]">
                      {pctOrNA(d.returning.onDay7)} on day 7 exactly
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-sm font-black">User retention</p>
                <p className="text-[11px] font-semibold text-[#94a3b8]">
                  Of the {fmt(d.returning.cohortSize)} people who signed up 7 to 37 days ago, the share active on each
                  exact day after signing up. &quot;Still here after 7 days&quot; above counts anyone active on day 7 or
                  later, so it is always the higher number.
                </p>
                <RetentionChart points={d.returning.retention} />
              </Card>
            </div>
              </>
            ) : null}

            {tab === "blog" ? (
              // Stacked rather than two columns: the article table is wide and
              // was unreadable squeezed into a third of the row.
              <div className="space-y-5">
              <BlogSignupsCard />
              <Section summary={<SectionSummary icon="📝" title="Blog performance" line={`${fmt(d.blog.views)} views (${d.blog.change >= 0 ? "+" : "−"}${pct(Math.abs(d.blog.change))})`} />}>
                <div className="hidden lg:block">
                  <CardTitle icon="📝">Blog performance</CardTitle>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-3xl font-black">
                      {fmt(d.blog.views)} <span className="text-sm font-bold text-[#64748b]">views ({windowLabel.toLowerCase()})</span>
                    </p>
                    <Change value={d.blog.change} />
                  </div>
                  <div className="rounded-xl bg-[#eef4ff] px-4 py-2.5">
                    <p className="text-lg font-black text-[#2563eb]">{fmt(d.blog.newUsers)} new users</p>
                    <p className="text-xs font-semibold text-[#475569]">came in through a blog post</p>
                  </div>
                </div>
                {d.blog.readers !== undefined ? (
                  <>
                    {d.blog.spark?.length ? (
                      <div className="mt-3">
                        <Sparkline values={d.blog.spark} color="#2563eb" />
                      </div>
                    ) : null}
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {[
                        ["Readers", fmt(d.blog.readers), `${d.blog.viewsPerReader} posts each`],
                        ["Posts read", fmt(d.blog.postsRead), `of ${fmt(d.blog.totalPosts)} published`],
                        ["New posts", fmt(d.blog.published), windowLabel.toLowerCase()],
                        ["Promo clicks", pct(d.blog.promo.ctr), `${fmt(d.blog.promo.clicks)} clicks`],
                      ].map(([label, value, note]) => (
                        <div key={label as string} className="rounded-xl bg-[#f5f8fc] px-3 py-2">
                          <p className="text-[11px] font-bold text-[#64748b]">{label}</p>
                          <p className="text-lg font-black">{value}</p>
                          <p className="text-[11px] font-semibold text-[#64748b]">{note}</p>
                        </div>
                      ))}
                    </div>
                  </>
                ) : null}
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 text-sm font-black">Top posts</p>
                    <ol className="space-y-1.5 text-sm">
                      {d.blog.topPosts.slice(0, 6).map((p, i) => (
                        <li key={p.slug} className="flex justify-between gap-3">
                          <Link href={`/blog/${p.slug}`} className="truncate text-[#334155] hover:text-[#2563eb]">
                            <span className="mr-1.5 text-[#94a3b8]">{i + 1}</span>
                            {p.title}
                          </Link>
                          <span className="shrink-0 font-bold">{fmt(p.views)}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div>
                    <p className="mb-2 text-sm font-black">Where blog readers came from</p>
                    <div className="space-y-2">
                      {d.blog.sources.slice(0, 6).map((s) => (
                        <div key={s.source} className="grid grid-cols-[92px_1fr_auto] items-center gap-2 text-xs font-bold">
                          <span className="truncate">{s.source}</span>
                          <Bar value={s.percent} max={100} color="#2563eb" />
                          <span className="w-9 text-right">{pct(s.percent)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl bg-[#f5f8fc] px-4 py-3 text-sm">
                  <span className="text-xs font-bold text-[#64748b]">Promo banners</span>
                  <span className="font-black">{fmt(d.blog.promo.impressions)} views</span>
                  <span className="font-black">{fmt(d.blog.promo.clicks)} clicks</span>
                  <span className="font-black">{pct(d.blog.promo.ctr)} click rate</span>
                </div>
              </Section>
                <Card>
                  <CardTitle icon="🔎">Article detail</CardTitle>
                  <p className="text-[11px] font-semibold text-[#94a3b8]">
                    Views are page loads. &quot;Readers&quot; counts distinct browser sessions, not people: blog views
                    carry no user id, so one person on a phone and a laptop is two readers, and a signup cannot be
                    traced back to the article that produced it.
                  </p>
                  {([
                    ["Most read", d.blog.topPosts],
                    ["Least read", d.blog.bottomPosts],
                  ] as const).map(([heading, posts]) => (
                    <div key={heading} className="mt-4">
                      <p className="mb-2 text-sm font-black">{heading}</p>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[460px] text-left text-xs">
                          <thead>
                            <tr className="text-[11px] font-bold uppercase tracking-wide text-[#64748b]">
                              <th className="py-1.5 pr-2 font-bold">Article</th>
                              <th className="py-1.5 pr-2 font-bold">Category</th>
                              <th className="py-1.5 pr-2 font-bold">Published</th>
                              <th className="py-1.5 pr-2 text-right font-bold">Views</th>
                              <th className="py-1.5 text-right font-bold">Readers</th>
                            </tr>
                          </thead>
                          <tbody>
                            {posts.length ? (
                              posts.map((p) => (
                                <tr key={p.slug} className="border-t border-[#eef2f8]">
                                  <td className="max-w-[220px] truncate py-1.5 pr-2">
                                    <Link href={p.path} className="font-semibold text-[#334155] hover:text-[#2563eb]">
                                      {p.title}
                                    </Link>
                                  </td>
                                  <td className="py-1.5 pr-2 text-[#64748b]">{p.category || "—"}</td>
                                  <td className="py-1.5 pr-2 text-[#64748b]">{p.publishedAt || "—"}</td>
                                  <td className="py-1.5 pr-2 text-right font-bold">{fmt(p.views)}</td>
                                  <td className="py-1.5 text-right font-bold">{fmt(p.readers)}</td>
                                </tr>
                              ))
                            ) : (
                              <tr>
                                <td colSpan={5} className="py-3 text-center text-[#94a3b8]">
                                  No articles in this period.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </Card>

                <Section summary={<SectionSummary icon="📚" title="Content progress" line={`${fmt(d.content.published)} / ${fmt(d.content.total)} chapter articles`} />}>
                  <div className="hidden lg:block">
                    <CardTitle icon="📚">Content progress</CardTitle>
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#64748b]">Chapter articles published</p>
                      <p className="text-xl font-black">
                        {fmt(d.content.published)} / {fmt(d.content.total)}
                      </p>
                    </div>
                    {d.content.next ? (
                      <div className="text-right">
                        <p className="text-xs font-bold text-[#64748b]">Next</p>
                        <p className="font-black">{d.content.next}</p>
                      </div>
                    ) : null}
                  </div>
                  <div className="mt-2">
                    <Bar value={d.content.published} max={d.content.total} color="#16a34a" />
                  </div>
                </Section>
              </div>
            ) : null}

            {tab === "email" ? (
              <div className="grid gap-5">
                {/* One chronological list of every email, opening in
                    place (Louis, 2026-11-10). It used to be two
                    sections and a link that threw you out to
                    /admin/campaigns. Editing still lives there, behind
                    a button inside an expanded row. */}
                <Section
                  summary={
                    <SectionSummary
                      icon="🗓"
                      title="All email"
                      line={`${d.emailList?.length ?? 0} emails · ${d.emailList?.filter((e) => e.state === "sent").length ?? 0} sent`}
                    />
                  }
                >
                  <div className="hidden lg:block">
                    <CardTitle icon="🗓">All email</CardTitle>
                  </div>

                  {/* The welcome funnel first, because it is the thing that
                      runs continuously and it reads as a funnel rather than as
                      five separate sends. The campaign list underneath is the
                      other question: how did one broadcast do. */}
                  <WelcomeFunnel funnel={d.welcomeFunnel} />

                  <EmailList emails={d.emailList} />

                  {/* The two email screens that are genuinely a different
                      job, linked from here so they are reachable rather than
                      orphaned - and so nobody builds a third one because they
                      could not find them.

                      The OLD day 1-8 funnel is history: days 2-8 stopped on
                      2026-09-09 and its senders were deleted on 2026-11-10
                      (docs/EMAIL_FUNNEL_RETIRED.md). Its 30,764 recorded sends
                      stay, and /admin/email-analytics is the only screen that
                      can read them, which is why that page stays.

                      That is NOT the funnel in the table above. A new
                      five-email welcome went live on 2026-11-11 and is a live
                      sender - welcome-1..welcome-5, walked one step a day by
                      /api/cron/welcome-email. Do not read the link below as
                      describing it. */}
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-[#eef2f7] pt-3">
                    <Link
                      href="/admin/email-analytics"
                      className="rounded-lg bg-[#f1f5f9] px-3 py-1.5 text-[11px] font-black text-[#475569] transition hover:bg-[#e2e8f0]"
                    >
                      Old day 1–8 funnel (history) →
                    </Link>
                    <Link
                      href="/admin/email-broadcasts"
                      className="rounded-lg bg-[#f1f5f9] px-3 py-1.5 text-[11px] font-black text-[#475569] transition hover:bg-[#e2e8f0]"
                    >
                      Write the studies email →
                    </Link>
                    <Link
                      href="/admin/campaigns"
                      className="rounded-lg bg-[#f1f5f9] px-3 py-1.5 text-[11px] font-black text-[#475569] transition hover:bg-[#e2e8f0]"
                    >
                      Schedule &amp; send →
                    </Link>
                  </div>
                </Section>

                <Section
                  summary={<SectionSummary icon="✉️" title="Email" line={d.email ? `${fmt(d.email.opens)} opens · ${fmt(d.email.clicks)} clicks` : "No email recorded"} />}
                >
                  <div className="hidden lg:block">
                    <CardTitle icon="✉️">Email</CardTitle>
                  </div>
                  {d.email ? (
                    <>
                      <p className="text-xs font-bold text-[#64748b]">
                        Last send ·{" "}
                        {d.email.lastSendAt
                          ? new Date(d.email.lastSendAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })
                          : "N/A"}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#94a3b8]">
                        Newest campaign started{" "}
                        {new Date(d.email.sentAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })} ·
                        stats refreshed {d.email.statsCheckedAt ? ago(d.email.statsCheckedAt) : "never"}
                      </p>
                      <p className="mt-1 font-black">&ldquo;{d.email.subject}&rdquo;</p>
                      <div className="mt-3 grid grid-cols-4 gap-2 text-center">
                        {[
                          ["Sent", d.email.sent],
                          ["Opens", d.email.opens],
                          ["Clicks", d.email.clicks],
                          ["New users", d.email.newUsers],
                        ].map(([label, value]) => (
                          <div key={label as string}>
                            <p className="text-[11px] font-bold text-[#64748b]">{label}</p>
                            <p className="text-lg font-black">{fmt(value as number)}</p>
                          </div>
                        ))}
                      </div>
                      <p className="mt-2 text-[11px] font-semibold text-[#94a3b8]">
                        Opens are unreliable: every open on record has been a proxy or scanner fetching the pixel, and
                        Apple Mail pre-fetches it too. Clicks are the number to trust.
                      </p>
                    </>
                  ) : (
                    <p className="text-sm text-[#64748b]">No email recorded yet.</p>
                  )}
                  {d.emails?.sends?.length ? (
                    <div className="mt-4 border-t border-[#e8eef7] pt-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-black">Every send</p>
                        <p className="text-xs font-bold text-[#64748b]">
                          Last 30 days: {fmt(d.emails.last30.count)} emails · {pct(d.emails.last30.openRate)} opened
                        </p>
                      </div>
                      <div className="mt-2 overflow-x-auto">
                        <table className="w-full min-w-[420px] text-left text-xs">
                          <thead>
                            <tr className="text-[11px] font-bold uppercase tracking-wide text-[#64748b]">
                              <th className="py-1.5 pr-2 font-bold">Sent</th>
                              <th className="py-1.5 pr-2 font-bold">Subject</th>
                              <th className="py-1.5 pr-2 text-right font-bold">To</th>
                              <th className="py-1.5 pr-2 text-right font-bold">Opened</th>
                              <th className="py-1.5 pr-2 text-right font-bold">Clicked</th>
                              <th className="py-1.5 text-right font-bold">Visits</th>
                            </tr>
                          </thead>
                          <tbody>
                            {d.emails.sends.map((s) => (
                              <tr key={s.id} className="border-t border-[#eef2f8] align-top">
                                <td className="whitespace-nowrap py-1.5 pr-2 font-bold text-[#64748b]">
                                  {new Date(s.sentAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                                </td>
                                <td className="py-1.5 pr-2 font-semibold text-[#334155]">{s.subject}</td>
                                <td className="py-1.5 pr-2 text-right font-bold">{fmt(s.sent)}</td>
                                <td className="py-1.5 pr-2 text-right font-bold">
                                  {fmt(s.opens)} <span className="font-semibold text-[#64748b]">({pct(s.openRate)})</span>
                                </td>
                                <td className="py-1.5 pr-2 text-right font-bold">
                                  {fmt(s.clicks)} <span className="font-semibold text-[#64748b]">({pct(s.clickRate)})</span>
                                </td>
                                <td className="py-1.5 text-right font-bold">{fmt(s.visits)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : null}
                </Section>
              </div>
            ) : null}

            {tab === "guides" ? (
              <div className="space-y-5">
                <Card>
                  <CardTitle icon="📖">Every study on the shelf</CardTitle>
                  <p className="text-[11px] font-semibold text-[#94a3b8]">
                    The {d.studyGuides.length} studies in the Library, read from the same rows it renders from -
                    published, in shelf order. Retired studies are not shown: none has had any activity in 30 days.
                  </p>
                  <div className="mt-4 space-y-4">
                    {d.studyGuides.map((g) => {
                      const writtenPct = g.totalDays ? Math.round((g.daysWritten / g.totalDays) * 100) : 0;
                      const peak = Math.max(1, ...g.dayReach.map((p) => p.users));
                      return (
                        <div key={g.id} className="rounded-xl border border-[#e8eef7] p-3 sm:p-4">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <p className="text-sm font-black sm:text-base">{g.title}</p>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${
                                g.isOpen ? "bg-[#dcfce7] text-[#166534]" : "bg-[#fef3c7] text-[#92400e]"
                              }`}
                            >
                              {g.isOpen ? "Open" : g.startLabel || "Not open"}
                            </span>
                          </div>

                          <div className="mt-3 grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
                            {[
                              ["Started", fmt(g.started)],
                              ["Finished a day", fmt(g.participants)],
                              ["Active this period", fmt(g.activeInWindow)],
                              ["Completed it", g.completionRate === null ? "N/A" : `${fmt(g.completed)} · ${pct(g.completionRate)}`],
                            ].map(([label, value]) => (
                              <div key={label}>
                                <p className="text-[10px] font-bold text-[#64748b]">{label}</p>
                                <p className="text-base font-black sm:text-lg">{value}</p>
                              </div>
                            ))}
                          </div>

                          <p className="mt-3 text-[11px] font-bold text-[#64748b]">
                            Written: {fmt(g.daysWritten)} of {fmt(g.totalDays)} days ({writtenPct}%)
                            {g.daysWritten < g.totalDays ? " — finish rate is N/A until it is fully written" : ""}
                          </p>
                          <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#eef2f8]">
                            <div className="h-full rounded-full bg-[#2563eb]" style={{ width: `${writtenPct}%` }} />
                          </div>

                          {g.dayReach.some((p) => p.users > 0) ? (
                            <>
                              <p className="mt-3 text-[11px] font-bold text-[#64748b]">How far people get</p>
                              <div className="mt-1 flex items-end gap-[2px]" style={{ height: 44 }}>
                                {g.dayReach.map((p) => (
                                  <div
                                    key={p.day}
                                    title={`Day ${p.day}: ${p.users}`}
                                    className="flex-1 rounded-t-sm bg-[#93c5fd]"
                                    style={{ height: `${Math.max(2, (p.users / peak) * 100)}%` }}
                                  />
                                ))}
                              </div>
                              <p className="mt-1 text-[10px] font-semibold text-[#94a3b8]">
                                Day 1 to {g.dayReach.length} · peak {fmt(peak)} on a single day
                              </p>
                            </>
                          ) : (
                            <p className="mt-3 text-[11px] font-semibold text-[#94a3b8]">
                              No completed days recorded yet.
                            </p>
                          )}

                          <p className="mt-2 text-[10px] font-semibold text-[#94a3b8]">
                            Last activity: {g.lastActivityAt ? ago(g.lastActivityAt) : "none recorded"}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </Card>

                <div className="grid gap-5 lg:grid-cols-2">
              <Section summary={<SectionSummary icon="⚡" title="Popular activities" line={d.popularActivities[0] ? `${d.popularActivities[0].label}: ${fmt(d.popularActivities[0].value)}` : "Nothing yet"} />}>
                <div className="hidden lg:block">
                  <CardTitle icon="⚡">Popular activities</CardTitle>
                </div>
                <div className="space-y-2.5">
                  {d.popularActivities.map((a) => (
                    <div key={a.label} className="grid grid-cols-[1fr_0.9fr_auto] items-center gap-3 text-sm">
                      <span className="font-semibold text-[#334155]">{a.label}</span>
                      <Bar value={a.value} max={d.popularActivities[0]?.value || 1} />
                      <span className="w-10 text-right font-bold">{fmt(a.value)}</span>
                    </div>
                  ))}
                </div>
              </Section>
                <Section summary={<SectionSummary icon="👥" title="Community" line={`${fmt(d.community.proverbsTotal)} in Proverbs · ${fmt(d.community.proverbsJoined)} joined this period`} />}>
                  <div className="hidden lg:block">
                    <CardTitle icon="👥">Community</CardTitle>
                  </div>
                  <p className="text-xs font-black text-[#334155]">Wisdom of Proverbs</p>
                  <div className="mt-2 grid grid-cols-4 gap-2 text-center">
                    {[
                      ["Total joined", d.community.proverbsTotal],
                      ["Joined", d.community.proverbsJoined],
                      ["Started, didn't finish", d.community.incompleteJoins],
                      ["Group posts", d.community.groupPosts],
                    ].map(([label, value]) => (
                      <div key={label as string}>
                        <p className="text-[11px] font-bold leading-tight text-[#64748b]">{label}</p>
                        <p className="mt-1 text-lg font-black">{fmt(value as number)}</p>
                      </div>
                    ))}
                  </div>
                  {/* Sign-up popups for studies that have not started (the
                      popup coordinator). Whole campaign, not the window. */}
                  {(d.studySignups || []).map((s) => (
                    <div key={s.popupId} className="mt-4 border-t border-[#e2e8f0] pt-3">
                      <p className="text-xs font-black text-[#334155]">
                        {s.title} · sign-up popup{s.startDate ? ` · starts ${s.startDate}` : ""}
                      </p>
                      <div className="mt-2 grid grid-cols-3 gap-2 text-center sm:grid-cols-6">
                        {[
                          ["Signed up, total", fmt(s.totalSignedUp)],
                          ["Saw the popup", fmt(s.shown)],
                          ["Closed it", fmt(s.dismissed)],
                          ["Tapped Sign Me Up", fmt(s.taps)],
                          ["Registered from it", fmt(s.registered)],
                          ["Conversion", pctOrNA(s.conversion)],
                        ].map(([label, value]) => (
                          <div key={label}>
                            <p className="text-[11px] font-bold leading-tight text-[#64748b]">{label}</p>
                            <p className="mt-1 text-lg font-black">{value}</p>
                          </div>
                        ))}
                      </div>
                      <p className="mt-2 text-[11px] font-semibold text-[#64748b]">
                        People, counted since the popup went on. Conversion is registered ÷ saw it. A tap that did not end in a saved sign-up is not a registration.
                      </p>
                    </div>
                  ))}
                </Section>
              </div>
              </div>
            ) : null}

            {tab === "app" ? (
              <>
            {d.appStore ? (
              <Section
                summary={
                  <SectionSummary
                    icon="📱"
                    title="The iPhone app"
                    line={`${fmt(d.appStore.taps)} taps · ${d.appStore.downloadsWaiting ? "downloads pending" : `${fmt(d.appStore.downloads)} downloads`} · ${fmt(d.appStore.appUsers)} using it`}
                  />
                }
              >
                <div className="hidden lg:block">
                  <CardTitle
                    icon="📱"
                    right={
                      <a
                        href="https://apps.apple.com/app/id6822155944"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-[#2563eb]"
                      >
                        Open App Store listing →
                      </a>
                    }
                  >
                    The iPhone app
                  </CardTitle>
                </div>

                {/* Three numbers that are easy to confuse, so they are
                    labelled with what they actually mean rather than with
                    the jargon. */}
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl bg-[#eef4ff] px-4 py-3">
                    <p className="text-xs font-bold text-[#2d4f8a]">Tapped &ldquo;get the app&rdquo;</p>
                    <p className="text-2xl font-black">{fmt(d.appStore.taps)}</p>
                    <p className="text-xs font-semibold text-[#64748b]">on our site and in the app</p>
                    <Change value={d.appStore.tapsChange} />
                  </div>

                  <div className="rounded-xl bg-[#f0fbf4] px-4 py-3">
                    <p className="text-xs font-bold text-[#1f7a4c]">Actually downloaded</p>
                    {d.appStore.downloadsWaiting ? (
                      /* Apple runs about a day behind, so Today and Yesterday
                         have no report of their own yet. Showing the newest day
                         Apple HAS, with its date on it, beats a dash that never
                         resolves - the number exists, it just isn't this
                         window's. */
                      <>
                        <p className="text-2xl font-black text-[#94a3b8]">
                          {d.appStore.downloadsLatest ? fmt(d.appStore.downloadsLatest.units) : "—"}
                        </p>
                        <p className="text-xs font-semibold text-[#64748b]">
                          {!d.appStore.configured
                            ? "App Store Connect key not installed"
                            : d.appStore.downloadsLatest
                              ? `Apple's latest day, ${d.appStore.downloadsLatest.date} — not this period`
                              : "Apple publishes this about a day late"}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-2xl font-black">{fmt(d.appStore.downloads)}</p>
                        <p className="text-xs font-semibold text-[#64748b]">counted by Apple</p>
                      </>
                    )}
                  </div>

                  <div className="rounded-xl bg-[#fff7e8] px-4 py-3">
                    <p className="text-xs font-bold text-[#8a6124]">Taps that became downloads</p>
                    <p className="text-2xl font-black">
                      {d.appStore.tapToDownload === null ? "—" : `${d.appStore.tapToDownload}%`}
                    </p>
                    <p className="text-xs font-semibold text-[#64748b]">
                      {d.appStore.tapToDownload === null ? "needs both numbers" : "ratio, not a funnel"}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#f5f0ff] px-4 py-3">
                    <p className="text-xs font-bold text-[#5b3fa8]">People using the app</p>
                    <p className="text-2xl font-black">{fmt(d.appStore.appUsers)}</p>
                    <p className="text-xs font-semibold text-[#64748b]">
                      {fmt(d.appStore.appSessions)} opens in {windowLabel.toLowerCase()}
                    </p>
                    <Change value={d.appStore.appUsersChange} />
                  </div>
                </div>

                {/* The Android closed beta, while it is running. Its own
                    strip rather than rows in the placement chart: the
                    numbers that matter are a funnel (page -> group -> Play),
                    and the twelve that decide whether Bible Buddy can be
                    listed publicly are not in our data at all. */}
                {d.appStore.android.betaOpen ? (
                  <div className="mt-5 rounded-xl border border-[#cfe0b4] bg-[#f3f8ec] px-4 py-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-xs font-bold text-[#4d7c0f]">Android closed beta</p>
                      <p className="text-xs font-semibold text-[#64748b]">
                        needs {d.appStore.android.testersNeeded} testers for 14 days
                      </p>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <div>
                        <p className="text-xl font-black">{fmt(d.appStore.android.pageViews)}</p>
                        <p className="text-xs font-semibold text-[#64748b]">opened the page</p>
                        <Change value={d.appStore.android.pageViewsChange} />
                      </div>
                      <div>
                        <p className="text-xl font-black">{fmt(d.appStore.android.joinedGroup)}</p>
                        <p className="text-xs font-semibold text-[#64748b]">tapped step 1</p>
                        <Change value={d.appStore.android.joinedGroupChange} />
                      </div>
                      <div>
                        <p className="text-xl font-black">{fmt(d.appStore.android.wentToPlay)}</p>
                        <p className="text-xs font-semibold text-[#64748b]">tapped step 2</p>
                        <Change value={d.appStore.android.wentToPlayChange} />
                      </div>
                      <div>
                        <p className="text-xl font-black">
                          {fmt(d.appStore.android.landingTaps + d.appStore.android.popupTaps)}
                        </p>
                        <p className="text-xs font-semibold text-[#64748b]">
                          got there ({fmt(d.appStore.android.popupTaps)} from the popup)
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-xs font-semibold leading-5 text-[#64748b]">
                      Step 2 is as far as we can see &mdash; Play never tells us who
                      installed. The real tester count is in Play Console under
                      Closed testing.
                    </p>

                    {/* Which is why the number below is typed in by hand. Its own
                        component because it loads and writes its own data - the
                        main dashboard query should not wait on it. */}
                    <AndroidBetaTracker />
                  </div>
                ) : null}

                {d.appStore.tapsByPlacement.length ? (
                  <div className="mt-4">
                    <p className="mb-2 text-xs font-bold text-[#64748b]">Where people tapped</p>
                    <div className="space-y-2">
                      {d.appStore.tapsByPlacement.map((p) => (
                        <div key={p.placement} className="flex items-center gap-3">
                          <span className="w-56 shrink-0 truncate text-sm font-semibold">{p.placement}</span>
                          <Bar
                            value={p.count}
                            max={Math.max(...d.appStore.tapsByPlacement.map((x) => x.count))}
                            color="#2563eb"
                          />
                          <span className="w-12 shrink-0 text-right text-sm font-black">{fmt(p.count)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="mt-4 text-sm font-semibold text-[#64748b]">
                    No taps yet in {windowLabel.toLowerCase()}.
                  </p>
                )}

                {d.appStore.downloadDays.length ? (
                  <div className="mt-5">
                    <p className="mb-2 text-xs font-bold text-[#64748b]">Downloads per day</p>
                    <LineChart points={d.appStore.downloadDays.map((x) => ({ label: x.date.slice(5), value: x.units }))} />
                  </div>
                ) : null}

                <p className="mt-4 text-xs font-semibold leading-5 text-[#64748b]">
                  A tap is not a download and a download is not a user. Apple can only
                  ever tell us totals, so &ldquo;people using the app&rdquo; is the one
                  number here that can answer whether the app keeps people coming back.
                </p>
              </Section>
            ) : null}
              </>
            ) : null}

            {tab === "books" ? (
              <>
            {d.books ? (
              <Section
                summary={
                  <SectionSummary
                    icon="📖"
                    title="Wisdom of Proverbs books"
                    line={`${fmt(d.books.pageVisitors)} visited · ${fmt(d.books.amazonClicks)} Amazon clicks`}
                  />
                }
              >
                <div className="hidden lg:block">
                  <CardTitle icon="📖" right={<Link href="/books/wisdom-of-proverbs" className="text-xs font-bold text-[#2563eb]">Open books page →</Link>}>
                    Wisdom of Proverbs books
                  </CardTitle>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl bg-[#f5f8fc] px-4 py-3">
                    <p className="text-xs font-bold text-[#64748b]">Books page visitors</p>
                    <p className="text-2xl font-black">{fmt(d.books.pageVisitors)}</p>
                    <p className="text-xs font-semibold text-[#64748b]">{fmt(d.books.pageViews)} page views</p>
                    <Change value={d.books.pageViewsChange} />
                  </div>
                  <div className="rounded-xl bg-[#fff7e8] px-4 py-3">
                    <p className="text-xs font-bold text-[#8a6124]">Hardcover clicks</p>
                    <p className="text-2xl font-black">{fmt(d.books.hardcoverClicks)}</p>
                    <p className="text-xs font-semibold text-[#64748b]">{fmt(d.books.hardcoverPeople)} people · $29.99</p>
                  </div>
                  <div className="rounded-xl bg-[#fff7e8] px-4 py-3">
                    <p className="text-xs font-bold text-[#8a6124]">Paperback clicks</p>
                    <p className="text-2xl font-black">{fmt(d.books.paperbackClicks)}</p>
                    <p className="text-xs font-semibold text-[#64748b]">{fmt(d.books.paperbackPeople)} people · $19.99</p>
                  </div>
                  <div className="rounded-xl bg-[#eef4ff] px-4 py-3">
                    <p className="text-xs font-bold text-[#64748b]">Went to Amazon</p>
                    <p className="text-2xl font-black">{pct(d.books.clickRate)}</p>
                    <p className="text-xs font-semibold text-[#64748b]">
                      {fmt(d.books.amazonPeople)} of {fmt(d.books.pageVisitors)} visitors
                    </p>
                    <Change value={d.books.amazonClicksChange} suffix="clicks vs previous period" />
                  </div>
                </div>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 text-sm font-black">Where book page visitors came from</p>
                    {d.books.sources.length ? (
                      <div className="space-y-2">
                        {d.books.sources.slice(0, 6).map((s) => (
                          <div key={s.source} className="grid grid-cols-[140px_1fr_auto] items-center gap-2 text-xs font-bold">
                            <span className="truncate">{s.source}</span>
                            <Bar value={s.views} max={d.books.sources[0]?.views || 1} color="#b8862e" />
                            <span className="w-9 text-right">{fmt(s.views)}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-[#64748b]">No visits in this period yet.</p>
                    )}
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="mb-2 font-black">What sends people there</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl bg-[#f5f8fc] px-4 py-3">
                      <span className="text-xs font-bold text-[#64748b]">Event-page banner</span>
                      <span className="font-black">{fmt(d.books.bannerViews)} views</span>
                      <span className="font-black">{fmt(d.books.bannerClicks)} clicks</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl bg-[#f5f8fc] px-4 py-3">
                      <span className="text-xs font-bold text-[#64748b]">&ldquo;New Book Live!&rdquo; popup</span>
                      <span className="font-black">{fmt(d.books.popupViews)} views</span>
                      <span className="font-black">{fmt(d.books.popupClicks)} clicks</span>
                      <span className="font-black">{fmt(d.books.popupDismissed)} closed</span>
                    </div>
                    <p className="text-xs text-[#64748b]">
                      Clicks are people tapping an Amazon button. Actual sales happen on Amazon and show in KDP.
                    </p>
                  </div>
                </div>
              </Section>
            ) : null}
              </>
            ) : null}

            {/* Popups (2026-11-15, Louis: "it should be called pop-ups, and it
                should have every pop-up there"). Every popup Bible Buddy has,
                one collapsed row each: the ones the popup coordinator shows
                (lib/popups/catalog.ts) and the older ones that still run by
                themselves. Tap a row for its numbers. Built in
                lib/adminDashboard.ts (popupSystem). */}
            {tab === "popups" ? (
              d.popupSystem ? (
                <>
                  {/* The completed day popup: ONE section for every study
                      (Louis, 2026-11-15). Numbers are lib/adminDashboard.ts
                      (dayCompletePopup). */}
                  {d.dayCompletePopup ? (
                    <div className="rounded-2xl border border-[#e3e9f2] bg-white p-4 shadow-[0_4px_18px_rgba(15,23,42,0.04)] sm:p-5">
                      <CardTitle icon="✅">Completed day popup</CardTitle>
                      <p className="mb-3 text-xs font-semibold text-[#64748b]">
                        The one popup everybody sees when they finish a study day, every study added together. Counted in times it was
                        shown, since {d.dayCompletePopup.since}. Not tied to the period chosen above.
                      </p>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[560px] text-left text-sm">
                          <thead>
                            <tr className="text-[11px] font-black uppercase tracking-wide text-[#64748b]">
                              <th className="py-2 pr-3"> </th>
                              <th className="px-2 py-2 text-right">Shown</th>
                              <th className="px-2 py-2 text-right">People</th>
                              <th className="px-2 py-2 text-right">Next day</th>
                              <th className="px-2 py-2 text-right">Bookshelf</th>
                              <th className="px-2 py-2 text-right">Closed it</th>
                              <th className="px-2 py-2 text-right">Amazon</th>
                              <th className="px-2 py-2 text-right">Did nothing</th>
                            </tr>
                          </thead>
                          <tbody>
                            {d.dayCompletePopup.rows.map((row) => (
                              <tr key={row.label} className="border-t border-[#e2e8f0]">
                                <td className="py-2.5 pr-3 font-black">{row.label}</td>
                                <td className="px-2 py-2.5 text-right font-black">{fmt(row.shown)}</td>
                                <td className="px-2 py-2.5 text-right font-semibold text-[#475569]">{fmt(row.people)}</td>
                                <td className="px-2 py-2.5 text-right font-semibold">{fmt(row.nextDay)}</td>
                                <td className="px-2 py-2.5 text-right font-semibold">{fmt(row.bookshelf)}</td>
                                <td className="px-2 py-2.5 text-right font-semibold">{fmt(row.closed)}</td>
                                <td className="px-2 py-2.5 text-right font-black text-[#6d28d9]">{fmt(row.amazon)}</td>
                                <td className="px-2 py-2.5 text-right font-semibold text-[#94a3b8]">{fmt(row.didNothing)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {/* Offer coverage: did every finish get the popup? Only
                          Bible in One Year stores a finished day, so only it
                          has a denominator (lib/adminDashboard.ts). Older
                          snapshots lack these fields, hence the guard. */}
                      {d.dayCompletePopup.rows[0] && "bibleYearFinishedDays" in d.dayCompletePopup.rows[0] ? (
                        <div className="mt-4 overflow-x-auto">
                          <table className="w-full min-w-[560px] text-left text-sm">
                            <thead>
                              <tr className="text-[11px] font-black uppercase tracking-wide text-[#64748b]">
                                <th className="py-2 pr-3"> </th>
                                <th className="px-2 py-2 text-right">Bible in One Year days finished</th>
                                <th className="px-2 py-2 text-right">By people</th>
                                <th className="px-2 py-2 text-right">Popup shown</th>
                                <th className="px-2 py-2 text-right">Coverage</th>
                                <th className="px-2 py-2 text-right">Study popups shown</th>
                              </tr>
                            </thead>
                            <tbody>
                              {d.dayCompletePopup.rows.map((row) => (
                                <tr key={row.label} className="border-t border-[#e2e8f0]">
                                  <td className="py-2.5 pr-3 font-black">{row.label}</td>
                                  <td className="px-2 py-2.5 text-right font-semibold">{fmt(row.bibleYearFinishedDays ?? 0)}</td>
                                  <td className="px-2 py-2.5 text-right font-semibold text-[#475569]">{fmt(row.bibleYearFinishedPeople ?? 0)}</td>
                                  <td className="px-2 py-2.5 text-right font-semibold">{fmt(row.bibleYearShown ?? 0)}</td>
                                  <td className="px-2 py-2.5 text-right font-black">
                                    {row.bibleYearCoverage === null || row.bibleYearCoverage === undefined ? "-" : `${row.bibleYearCoverage}%`}
                                  </td>
                                  <td className="px-2 py-2.5 text-right font-semibold">{fmt(row.studyShown ?? 0)}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : null}
                      <p className="mt-3 text-xs font-semibold leading-relaxed text-[#64748b]">
                        Coverage is popups shown for each Bible in One Year day finished. A study day has no stored finish (all four
                        parts done), so studies show popups only; the feed&apos;s &quot;Completed Day N&quot; is the Overview being
                        ticked, not the whole day. Design previews are left out.
                      </p>
                      <p className="mt-3 text-xs font-semibold leading-relaxed text-[#64748b]">
                        Amazon is a tap on Buy on Amazon, not a sale. It opens in a new tab, so the same person can also start the next
                        day. Did nothing means the popup was shown and nothing was pressed. The book was on{" "}
                        {fmt(d.dayCompletePopup.rows[2]?.bookShown ?? 0)} of the popups so far; a study with no book on Amazon shows the
                        popup without it.
                      </p>
                    </div>
                  ) : null}
                  <div className="rounded-2xl border border-[#e3e9f2] bg-white p-4 shadow-[0_4px_18px_rgba(15,23,42,0.04)] sm:p-5">
                    <CardTitle icon="💬">The popup system</CardTitle>
                    <p className="mb-3 text-xs font-semibold text-[#64748b]">
                      People, not taps, since {d.popupSystem.since} when the new system went on. One popup per visit, 20 hours apart,
                      three a week. Not tied to the period chosen above.
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-center sm:grid-cols-5">
                      {[
                        ["Saw a popup", fmt(d.popupSystem.sawAny)],
                        ["Clicked", fmt(d.popupSystem.tappedAny)],
                        ["Skipped", fmt(d.popupSystem.skippedAny)],
                        ["Blocked", fmt(d.popupSystem.blockedAny)],
                        ["Clicked ÷ saw", pctOrNA(d.popupSystem.tapRate)],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-xl bg-[#f8fafc] px-2 py-3">
                          <p className="text-[11px] font-bold leading-tight text-[#64748b]">{label}</p>
                          <p className="mt-1 text-lg font-black">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  {[
                    { heading: `The popup system · every popup · ${d.popupSystem.rows.length}`, list: d.popupSystem.rows },
                    { heading: `Earlier numbers, from before they moved in, and retired popups · ${(d.popupSystem.older || []).length}`, list: d.popupSystem.older || [] },
                  ].map((group) => (
                    <div key={group.heading}>
                      <p className="mb-2 px-1 text-[11px] font-black uppercase tracking-wide text-[#64748b]">{group.heading}</p>
                      <div className="overflow-hidden rounded-2xl border border-[#e3e9f2] bg-white shadow-[0_4px_18px_rgba(15,23,42,0.04)]">
                        {group.list.map((row) => (
                          <details key={row.id} className="group border-t border-[#eef2f7] first:border-t-0">
                            <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-black text-[#0f172a]">{row.title}</span>
                                <span className="block truncate text-[11px] font-semibold text-[#94a3b8]">{row.kind}</span>
                              </span>
                              <span
                                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-black ${
                                  row.status.startsWith("On") ? "bg-[#e8fbf3] text-[#0f5d45]" : "bg-[#f1f5f9] text-[#64748b]"
                                }`}
                              >
                                {row.status}
                              </span>
                              <span className="hidden shrink-0 text-right text-xs font-bold text-[#334155] sm:block">
                                {fmt(row.shown)} saw · {fmt(row.taps)} clicked
                              </span>
                              <span className="shrink-0 text-[#94a3b8] transition group-open:rotate-180" aria-hidden="true">
                                ▾
                              </span>
                            </summary>
                            <div className="border-t border-[#eef2f7] bg-[#fbfcfe] px-4 py-4">
                              <p className="text-sm font-semibold text-[#475569]">{row.about}</p>
                              <div className="mt-3 grid grid-cols-3 gap-2 text-center sm:grid-cols-6">
                                {[
                                  ["Saw it", fmt(row.shown)],
                                  ["Clicked", fmt(row.taps)],
                                  ["Click rate", pctOrNA(row.tapRate)],
                                  ["Skipped", fmt(row.skipped)],
                                  ["Blocked", row.blocked === null ? "–" : fmt(row.blocked)],
                                  ["Signed up", row.registered === null ? "–" : fmt(row.registered)],
                                ].map(([label, value]) => (
                                  <div key={label} className="rounded-xl bg-white px-2 py-3 shadow-[0_1px_4px_rgba(15,23,42,0.06)]">
                                    <p className="text-[11px] font-bold leading-tight text-[#64748b]">{label}</p>
                                    <p className="mt-1 text-lg font-black">{value}</p>
                                  </div>
                                ))}
                              </div>
                              <p className="mt-3 text-[11px] font-semibold text-[#94a3b8]">
                                People, counted since {row.since}. Skipped is Maybe later or the ✕. Blocked is &ldquo;Don&apos;t show
                                again&rdquo;, which only some popups offer. Signed up only applies to a study sign-up.
                              </p>
                            </div>
                          </details>
                        ))}
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <p className="px-1 text-sm font-semibold text-[#64748b]">No popup numbers yet.</p>
              )
            ) : null}

            {/* Features (2026-11-13): is the newest thing being found, tried
                and returned to. One block per recently launched feature, all
                asking the same questions in the same order. The numbers come
                from lib/newFeaturesReport.ts. */}
            {/* Bible Clue (2026-11-22): the game in full - who opens it, solo,
                multiplayer, invites and the accounts they bring in, Feed
                challenges, coming back. Numbers from lib/clueGameReport.ts; the
                Features tab keeps its short summary beside the other games. */}
            {/* Bible Buddy Match (2026-11-22): the simple numbers first (players and
                boards finished: today, 7 days, 30 days, since launch), where players
                are on the trail, then everything else folded under More detail.
                Numbers from lib/matchGameReport.ts. */}
            {tab === "match" ? (
              d.matchGame ? (
                <>
                  <p className="px-1 text-sm font-semibold text-[#64748b]">
                    Live since {d.matchGame.launched}.{" "}
                    <Link href="/bible-study-games/match" className="font-bold text-[#2563eb]">
                      Open the game →
                    </Link>
                  </p>
                  <HeadlineTable rows={d.matchGame.headline} />
                  <ActivePlayers players={d.matchGame.players} columns={["Boards won", "Boards played", "Minutes"]} />
                  <Card>
                    <CardTitle icon="🗺️" right={<span className="text-xs font-bold text-[#64748b]">{fmt(d.matchGame.finishedEverything)} finished every board</span>}>
                      Where players are now
                    </CardTitle>
                    {d.matchGame.onBoard.some((b) => b.players) ? (
                      <table className="w-full border-separate border-spacing-y-1 text-sm">
                        <tbody>
                          {d.matchGame.onBoard.map((b) => (
                            <tr key={b.label}>
                              <td className="pr-3 font-bold text-[#0b1633]">{b.label}</td>
                              <td className="w-[45%]">
                                <Bar value={b.players} max={Math.max(1, ...d.matchGame!.onBoard.map((x) => x.players))} color="#16a34a" />
                              </td>
                              <td className="pl-3 text-right font-black">{fmt(b.players)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <p className="text-sm font-semibold text-[#64748b]">Nobody yet: players appear here once they open the latest version of the game.</p>
                    )}
                  </Card>
                  <details className="rounded-2xl">
                    <summary className="cursor-pointer px-1 py-2 text-sm font-black text-[#2563eb]">More detail (every board, where they play, power-ups, time)</summary>
                    <div className="mt-2">
                      <GameDetail sections={d.matchGame.sections} breakdowns={d.matchGame.breakdowns} />
                    </div>
                  </details>
                </>
              ) : (
                <Card>
                  <p className="text-sm font-semibold text-[#64748b]">The Bible Buddy Match numbers did not load this time. Every other tab is unaffected.</p>
                </Card>
              )
            ) : null}

            {/* The Question Writer's progress (Louis, 2026-11-23: "how can i track this"). */}
            {tab === "clue" ? (
              <div className="rounded-2xl border border-[#e2e8f0] bg-white p-4">
                <p className="text-sm font-black text-[#0f172a]">Question Writer: 15 Easy / 15 Medium / 15 Hard per chapter</p>
                <p className="mt-1 text-2xl font-black text-[#0f172a]">
                  {TRIVIA_PROGRESS.done.toLocaleString()} of {TRIVIA_PROGRESS.total.toLocaleString()} chapters done
                  <span className="ml-2 text-base text-[#64748b]">({Math.floor((TRIVIA_PROGRESS.done / TRIVIA_PROGRESS.total) * 100)}%)</span>
                </p>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-[#e2e8f0]">
                  <div className="h-full rounded-full bg-[#0056FD]" style={{ width: `${(TRIVIA_PROGRESS.done / TRIVIA_PROGRESS.total) * 100}%` }} />
                </div>
                <p className="mt-2 text-sm font-semibold text-[#64748b]">
                  {TRIVIA_PROGRESS.complete
                    ? "Every chapter is done. The Easy / Medium / Hard choice is back on in the game."
                    : `Next: ${TRIVIA_PROGRESS.next}. Runs every hour, 7 chapters a run. Until every chapter is done, games mix all levels; the Easy / Medium / Hard choice comes back by itself after the last one.`}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#94a3b8]">As of the last build. Books finished: {TRIVIA_PROGRESS.booksDone.length ? TRIVIA_PROGRESS.booksDone.join(", ") : "none yet"}.</p>
              </div>
            ) : null}
            {tab === "clue" ? (
              d.clueGame ? (
                <>
                  <p className="px-1 text-sm font-semibold text-[#64748b]">
                    Live since {d.clueGame.launched}. &ldquo;Since launch&rdquo; is all time; the second column follows the period
                    chosen above.{" "}
                    <Link href="/bible-study-games/clue" className="font-bold text-[#2563eb]">
                      Open the game →
                    </Link>
                  </p>
                  <HeadlineTable rows={d.clueGame.headline} />
                  <ActivePlayers players={d.clueGame.players} columns={["Games finished", "Games played"]} />
                  <details className="rounded-2xl">
                    <summary className="cursor-pointer px-1 py-2 text-sm font-black text-[#2563eb]">More detail</summary>
                    <div className="mt-2 space-y-4">
                  {d.clueGame.sections.map((section) => (
                    <Section key={section.key} summary={<SectionSummary icon={section.icon} title={section.title} line={section.line} />}>
                      <div className="hidden lg:block">
                        <CardTitle icon={section.icon}>{section.title}</CardTitle>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[420px] border-separate border-spacing-y-1.5 text-sm">
                          <thead>
                            <tr className="text-left text-xs font-bold text-[#64748b]">
                              <th className="pb-1 font-bold">What</th>
                              <th className="pb-1 text-right font-bold">Since launch</th>
                              <th className="pb-1 text-right font-bold">This period</th>
                            </tr>
                          </thead>
                          <tbody>
                            {section.figures.map((f) => {
                              const show = (n: number) => (f.unit === "percent" ? pct(n) : f.unit === "average" ? String(n) : fmt(n));
                              return (
                                <tr key={f.label} title={f.hint}>
                                  <td className="pr-3 align-middle">
                                    <p className="font-black text-[#0b1633]">{f.label}</p>
                                    <p className="text-[11px] font-semibold leading-snug text-[#8a94a6]">{f.hint}</p>
                                  </td>
                                  <td className="whitespace-nowrap pl-3 text-right align-middle text-lg font-black">{show(f.allTime)}</td>
                                  <td className="whitespace-nowrap pl-3 text-right align-middle text-lg font-black">{show(f.period)}</td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </Section>
                  ))}
                  {d.clueGame.breakdowns.map((b) => {
                    const widest = Math.max(1, ...b.rows.map((r) => r.allTime));
                    return (
                      <Section key={b.title} summary={<SectionSummary icon="📊" title={b.title} line={b.rows.length ? b.rows.slice(0, 2).map((r) => `${r.label} ${fmt(r.allTime)}`).join(" · ") : "Nothing yet"} />}>
                        <div className="hidden lg:block">
                          <CardTitle icon="📊">{b.title}</CardTitle>
                        </div>
                        {b.rows.length ? (
                          <table className="w-full border-separate border-spacing-y-1.5 text-sm">
                            <thead>
                              <tr className="text-left text-xs font-bold text-[#64748b]">
                                <th className="pb-1 font-bold" />
                                <th className="w-[38%] pb-1" aria-hidden="true" />
                                <th className="pb-1 text-right font-bold">Since launch</th>
                                <th className="pb-1 text-right font-bold">This period</th>
                              </tr>
                            </thead>
                            <tbody>
                              {b.rows.map((r) => (
                                <tr key={r.label}>
                                  <td className="pr-3 font-black text-[#0b1633]">{r.label}</td>
                                  <td>
                                    <Bar value={r.allTime} max={widest} />
                                  </td>
                                  <td className="pl-3 text-right font-black">{fmt(r.allTime)}</td>
                                  <td className="pl-3 text-right font-black">{fmt(r.period)}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        ) : (
                          <p className="text-sm font-semibold text-[#64748b]">Nothing recorded yet.</p>
                        )}
                      </Section>
                    );
                  })}
                    </div>
                  </details>
                </>
              ) : (
                <Card>
                  <p className="text-sm font-semibold text-[#64748b]">The Bible Trivia numbers did not load this time. Every other tab is unaffected.</p>
                </Card>
              )
            ) : null}

            {tab === "languages" ? <LanguagesTab /> : null}

            {tab === "features" ? (
              <>
                {d.newFeatures ? (
                  <>
                    <p className="px-1 text-sm font-semibold text-[#64748b]">
                      Every figure is people, not taps. &ldquo;Since launch&rdquo; is all time; the second column follows the
                      period chosen above.
                    </p>
                    {d.newFeatures.features.map((feature) => {
                      const top = feature.steps[0]?.allTime || 0;
                      const widest = Math.max(1, ...feature.steps.map((s) => s.allTime));
                      return (
                        <Section
                          key={feature.key}
                          summary={
                            <SectionSummary
                              icon={feature.icon}
                              title={feature.title}
                              line={feature.steps
                                .slice(0, 2)
                                .map((s) => `${fmt(s.allTime)} ${s.label.toLowerCase()}`)
                                .join(" · ")}
                            />
                          }
                        >
                          <div className="hidden lg:block">
                            <CardTitle
                              icon={feature.icon}
                              right={
                                <Link href={feature.href} className="text-xs font-bold text-[#2563eb]">
                                  Open it →
                                </Link>
                              }
                            >
                              {feature.title}
                            </CardTitle>
                          </div>
                          <p className="mb-3 text-xs font-semibold text-[#64748b]">Live since {feature.launched}</p>

                          <div className="overflow-x-auto">
                            <table className="w-full min-w-[420px] border-separate border-spacing-y-1.5 text-sm">
                              <thead>
                                <tr className="text-left text-xs font-bold text-[#64748b]">
                                  <th className="pb-1 font-bold">Step</th>
                                  <th className="w-[38%] pb-1 font-bold" aria-hidden="true" />
                                  <th className="pb-1 text-right font-bold">Since launch</th>
                                  <th className="pb-1 text-right font-bold">This period</th>
                                </tr>
                              </thead>
                              <tbody>
                                {feature.steps.map((s, index) => (
                                  <tr key={s.label} title={s.hint}>
                                    <td className="pr-3 align-middle">
                                      <p className="font-black text-[#0b1633]">{s.label}</p>
                                      <p className="text-[11px] font-semibold leading-snug text-[#8a94a6]">{s.hint}</p>
                                    </td>
                                    <td className="align-middle">
                                      <Bar value={s.allTime} max={widest} color={index === 0 ? "#94a3b8" : "#2563eb"} />
                                    </td>
                                    <td className="whitespace-nowrap pl-3 text-right align-middle">
                                      <span className="text-lg font-black">{fmt(s.allTime)}</span>
                                      {/* A later step can be bigger than the first: a verse
                                          can be saved from the Daily Verse without ever
                                          opening the Bible Memory screen. A percentage
                                          over 100 would only confuse, so it is left off. */}
                                      {index > 0 && top > 0 && s.allTime <= top ? (
                                        <span className="ml-1.5 text-xs font-bold text-[#64748b]">{pct((s.allTime / top) * 100)}</span>
                                      ) : null}
                                    </td>
                                    <td className="whitespace-nowrap pl-3 text-right align-middle text-lg font-black">{fmt(s.period)}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          {top > 0 ? (
                            <p className="mt-1 text-[11px] font-semibold text-[#8a94a6]">
                              Percentages are of the first step ({fmt(top)} people).
                            </p>
                          ) : (
                            <p className="mt-1 text-[11px] font-semibold text-[#8a94a6]">
                              Nobody has been counted at the first step yet, so no percentages are shown.
                            </p>
                          )}

                          {feature.breakdowns.some((b) => b.rows.length) ? (
                            <div className="mt-4 grid gap-5 sm:grid-cols-2">
                              {feature.breakdowns
                                .filter((b) => b.rows.length)
                                .map((b) => (
                                  <div key={b.title}>
                                    <p className="mb-2 text-sm font-black">{b.title}</p>
                                    <div className="space-y-2">
                                      {b.rows.map((row) => (
                                        <div key={row.label} className="grid grid-cols-[150px_1fr_auto] items-center gap-2 text-xs font-bold">
                                          <span className="truncate" title={row.label}>
                                            {row.label}
                                          </span>
                                          <Bar value={row.value} max={Math.max(1, ...b.rows.map((r) => r.value))} color="#7c3aed" />
                                          <span className="whitespace-nowrap text-right">
                                            {fmt(row.value)}
                                            {/* "1 time", "1 verse", "1 person" - not "1 times". */}
                                            {b.unit
                                              ? ` ${row.value === 1 ? (b.unit === "people" ? "person" : b.unit.replace(/s$/, "")) : b.unit}`
                                              : ""}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                            </div>
                          ) : null}
                        </Section>
                      );
                    })}
                  </>
                ) : (
                  <Card>
                    <p className="text-sm font-bold text-[#0b1633]">The feature numbers did not load.</p>
                    <p className="mt-1 text-sm text-[#64748b]">
                      The rest of the dashboard is unaffected. Press Refresh to try again; if this stays, the snapshot was
                      saved before this tab existed.
                    </p>
                  </Card>
                )}
              </>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
