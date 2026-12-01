"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

/**
 * Daily author reflections and AI-assisted replies for live studies (Louis,
 * 2026-12-01). Lives on the comment-replies admin page, next to the other
 * thing that answers comments, instead of becoming a dashboard of its own.
 *
 * Review all days at once, edit any one, approve the set (or one day), and
 * publish what has opened. Nothing is published unattended until the cron is
 * switched on (AUTHOR_REFLECTIONS_PUBLISH=1); the panel says whether it is.
 */

type Item = {
  day: number;
  title: string;
  question: string;
  text: string;
  status: "draft" | "approved";
  publishedAt?: string | null;
  publishError?: string | null;
};
type StudySet = { devotionalId: string; title: string; items: Item[] };
type Payload = {
  studies: StudySet[];
  publishingEnabled: boolean;
  aiRepliesEnabled: boolean;
  aiUsage: { replied: number; leftForLouis: number; estimatedUsd: number };
};

export default function AuthorReflectionsPanel() {
  const [data, setData] = useState<Payload | null>(null);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  const call = useCallback(async (method: "GET" | "POST", body?: Record<string, unknown>) => {
    const { data: session } = await supabase.auth.getSession();
    const res = await fetch("/api/admin/author-reflections", {
      method,
      headers: { Authorization: `Bearer ${session.session?.access_token}`, "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Failed");
    return json;
  }, []);

  const load = useCallback(async () => {
    try {
      setData((await call("GET")) as Payload);
    } catch (e) {
      setNote((e as Error).message);
    }
  }, [call]);

  useEffect(() => {
    void load();
  }, [load]);

  async function act(body: Record<string, unknown>, done?: string) {
    setBusy(true);
    setNote("");
    try {
      const out = await call("POST", body);
      if (out.report) {
        const r = out.report as { published: number[]; notYetOpen: number[]; notApproved: number[]; failed: unknown[] };
        setNote(`Published days: ${r.published.join(", ") || "none"}. Not open yet: ${r.notYetOpen.length}. Not approved: ${r.notApproved.length}. Failed: ${r.failed.length}.`);
      } else if (done) setNote(done);
      await load();
    } catch (e) {
      setNote((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (!data) return <section style={{ marginTop: 32 }}>{note || "Loading author reflections…"}</section>;

  return (
    <section style={{ marginTop: 40, borderTop: "2px solid #ddd", paddingTop: 24 }}>
      <h2 style={{ fontSize: 20, fontWeight: 800 }}>Live studies: author reflections and AI replies</h2>
      <p style={{ fontSize: 13, color: "#555", marginTop: 6 }}>
        Unattended publishing is <b>{data.publishingEnabled ? "ON" : "OFF"}</b>. AI replies to participants are{" "}
        <b>{data.aiRepliesEnabled ? "ON" : "OFF"}</b>. AI replies so far: {data.aiUsage.replied} written,{" "}
        {data.aiUsage.leftForLouis} left for you, about ${data.aiUsage.estimatedUsd.toFixed(4)} spent.
      </p>
      {note ? <p style={{ marginTop: 8, fontWeight: 700 }}>{note}</p> : null}

      {data.studies.map((study) => {
        const approved = study.items.filter((i) => i.status === "approved").length;
        const published = study.items.filter((i) => i.publishedAt).length;
        return (
          <div key={study.devotionalId} style={{ marginTop: 20 }}>
            <h3 style={{ fontSize: 17, fontWeight: 800 }}>
              {study.title}: {study.items.length} days, {approved} approved, {published} published
            </h3>
            <div style={{ display: "flex", gap: 8, margin: "10px 0" }}>
              <button disabled={busy} onClick={() => act({ action: "approve_all", devotionalId: study.devotionalId }, "All approved.")}>
                Approve all
              </button>
              <button disabled={busy} onClick={() => act({ action: "publish_now", devotionalId: study.devotionalId })}>
                Publish approved days that are open now
              </button>
            </div>
            {study.items.map((item) => {
              const key = `${study.devotionalId}:${item.day}`;
              const text = drafts[key] ?? item.text;
              const changed = text !== item.text;
              return (
                <div key={key} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 10, marginTop: 8 }}>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>
                    Day {item.day}: {item.title}{" "}
                    <span style={{ color: item.publishedAt ? "#0a7" : item.status === "approved" ? "#06c" : "#999" }}>
                      {item.publishedAt ? "PUBLISHED" : item.status === "approved" ? "approved" : "draft"}
                    </span>
                    {item.publishError ? <span style={{ color: "#c00" }}> failed: {item.publishError}</span> : null}
                  </div>
                  <div style={{ fontSize: 13, color: "#555", margin: "4px 0" }}>Question: {item.question}</div>
                  <textarea
                    value={text}
                    disabled={Boolean(item.publishedAt)}
                    onChange={(e) => setDrafts((d) => ({ ...d, [key]: e.target.value }))}
                    rows={7}
                    style={{ width: "100%", fontSize: 14, lineHeight: 1.5 }}
                  />
                  <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                    {changed ? (
                      <button
                        disabled={busy}
                        onClick={async () => {
                          await act({ action: "edit", devotionalId: study.devotionalId, day: item.day, text }, "Saved (approve again).");
                          setDrafts((d) => {
                            const next = { ...d };
                            delete next[key];
                            return next;
                          });
                        }}
                      >
                        Save edit
                      </button>
                    ) : null}
                    {!item.publishedAt && item.status === "draft" && !changed ? (
                      <button disabled={busy} onClick={() => act({ action: "approve", devotionalId: study.devotionalId, day: item.day })}>
                        Approve
                      </button>
                    ) : null}
                    {!item.publishedAt && item.status === "approved" ? (
                      <button disabled={busy} onClick={() => act({ action: "unapprove", devotionalId: study.devotionalId, day: item.day })}>
                        Unapprove
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </section>
  );
}
