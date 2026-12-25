import { randomBytes } from "crypto";
import { Resolver } from "dns/promises";
import type { SupabaseClient } from "@supabase/supabase-js";
import { sendEmail, sesSendingEnabled } from "@/lib/email/sesSender";
import { unsubscribeUrl } from "@/lib/email/unsubscribeLink";
import {
  CURRENT_LETTER, churchLink, REPLY_CATEGORIES, keywordSort, letterHtml, letterSubject, letterText,
  stageAfterReply, type ReplyCategory,
} from "./churches";
import {
  accessToken, addressOf, createDraft, getMessage, header, recentReplyIds, replyText, type GmailMessage,
} from "./gmail";

/**
 * One outreach run (Louis, 2026-12-20). Called every hour by
 * /api/cron/church-outreach and by the "Run now" button.
 *
 *   1. Replies first, so a church that said no or unsubscribe is never
 *      written to again in the same run.
 *   2. The safety brake: three SPAM COMPLAINTS from outreach in a day switch
 *      auto-send off. Bounces do not (Louis, 2026-12-21: "don't pause my
 *      emails, some emails are old"); a bounced address is suppressed and
 *      never written to again. Amazon reviews the WHOLE account around 5%
 *      bounces, so the share is worth watching.
 *   3. Then up to PER_RUN new emails, to released churches in random order.
 *
 * Nothing sends unless: auto-send is on, the postal address is filled in,
 * SES is configured, and OUTREACH_FROM_ADDRESS is set. There is deliberately
 * no fallback to the welcome-email address.
 */

// Louis, 2026-12-20: three an hour, 72 a day; the SES account already sends
// thousands a week, so no warm-up. The daily limit in Settings is the real cap.
export const PER_RUN = 3;
const COMPLAINT_BRAKE = 3;
/** How the old brake, which also counted bounces, worded its pause. */
const OLD_BOUNCE_PAUSE = /^\d+ bounces or spam complaints in 24 hours/;

export type Settings = {
  auto_send: boolean;
  per_day: number;
  sender_name: string;
  postal_address: string | null;
  test_address: string | null;
  paused_reason: string | null;
};

export type RunReport = {
  at: string;
  sent: number;
  replies: number;
  drafts: number;
  paused: string | null;
  notSending: string | null;
  errors: string[];
};

export function outreachSender() {
  return {
    from: process.env.OUTREACH_FROM_ADDRESS || "",
    replyTo: process.env.OUTREACH_REPLY_TO || "",
    configurationSet: process.env.SES_OUTREACH_CONFIGURATION_SET || undefined,
  };
}

/** Why nothing would be sent right now, or null when sending can happen. */
export function whyNotSending(s: Settings): string | null {
  const sender = outreachSender();
  if (!s.auto_send) return s.paused_reason ? `Paused: ${s.paused_reason}` : "Auto-send is off.";
  if (!s.postal_address?.trim()) return "The postal address is empty (the law requires one).";
  if (!sesSendingEnabled()) return "Amazon SES is not configured.";
  if (!sender.from) return "OUTREACH_FROM_ADDRESS is not set.";
  if (!sender.replyTo) return "OUTREACH_REPLY_TO is not set.";
  if (CURRENT_LETTER.hold) return CURRENT_LETTER.hold;
  return null;
}

async function event(db: SupabaseClient, churchId: string | null, kind: string, detail: string) {
  if (!churchId) return;
  await db.from("outreach_events").insert({ church_id: churchId, kind, detail: detail.slice(0, 2000) });
}

// ------------------------------------------------------------------ sending

/** One letter to one address. Used by the run and by the test button. */
export async function sendLetter(
  db: SupabaseClient,
  s: Settings,
  to: { email: string; churchId: string | null; churchName: string | null; contactName: string | null },
  test: boolean,
) {
  const sender = outreachSender();
  if (!sender.from || !sender.replyTo) throw new Error("OUTREACH_FROM_ADDRESS and OUTREACH_REPLY_TO must be set.");
  if (!s.postal_address?.trim()) throw new Error("Fill in the postal address first.");
  // Second lock, beside whyNotSending: a letter on hold can only go to Louis as a test.
  if (!test && CURRENT_LETTER.hold) throw new Error(CURRENT_LETTER.hold);
  const token = randomBytes(12).toString("hex");
  const campaignId = `church-${token}`;
  const unsub = unsubscribeUrl(to.email);
  const opts = {
    churchName: to.churchName,
    contactName: to.contactName,
    link: churchLink(token),
    unsubscribeUrl: unsub,
    postalAddress: s.postal_address.trim(),
    test,
  };
  const subject = letterSubject(test);
  const result = await sendEmail({
    to: to.email,
    subject,
    html: letterHtml(opts),
    text: letterText(opts),
    unsubscribeUrl: unsub,
    campaignId,
    tags: { campaign: "church-outreach" },
    from: `${s.sender_name} <${addressOf(sender.from)}>`,
    replyTo: sender.replyTo,
    configurationSet: sender.configurationSet,
  });
  if (!result.sent) throw new Error(`Not sent: ${result.reason}${"detail" in result && result.detail ? ` (${result.detail})` : ""}`);
  const { error } = await db.from("outreach_sends").insert({
    church_id: to.churchId,
    to_email: to.email.toLowerCase(),
    subject,
    template: CURRENT_LETTER.id,
    token,
    ses_message_id: result.messageId,
    is_test: test,
  });
  if (error) throw new Error(`Sent, but not recorded: ${error.message}`);
  return { token, messageId: result.messageId };
}

/**
 * Can this address receive mail at all? (Louis, 2026-12-23.) 17 of the first
 * 148 letters bounced, and the bounces count against the same email account
 * that sends the welcome emails, so an address is looked up before it is
 * written to: its domain must have a mail server (MX), or at least an address
 * record, which mail servers fall back to. "no" is certain (the domain does not
 * exist, or says it takes no mail); a slow or failed lookup is "unknown" and
 * the church simply waits for the next run.
 */
export type MailCheck = "yes" | "no" | "unknown";
export async function canReceiveMail(email: string, resolver: Pick<Resolver, "resolveMx" | "resolve4" | "resolve6"> = mailResolver()): Promise<MailCheck> {
  const m = /^[^\s@]+@([a-z0-9-]+(\.[a-z0-9-]+)+)$/i.exec(email.trim());
  if (!m) return "no";
  const domain = m[1].toLowerCase();
  const gone = (e: unknown) => ["ENOTFOUND", "ENODATA", "ENONAME"].includes((e as { code?: string })?.code || "");
  try {
    const mx = await resolver.resolveMx(domain);
    if (!mx.length) return "no";
    // RFC 7505 "null MX": the domain says outright that it takes no mail.
    return mx.every((r) => !r.exchange || r.exchange === ".") ? "no" : "yes";
  } catch (e) {
    if (!gone(e)) return "unknown";
  }
  for (const look of [resolver.resolve4.bind(resolver), resolver.resolve6.bind(resolver)]) {
    try {
      if ((await look(domain)).length) return "yes";
    } catch (e) {
      if (!gone(e)) return "unknown";
    }
  }
  return "no";
}

function mailResolver() {
  const r = new Resolver({ timeout: 4000, tries: 2 });
  return r;
}

/** The next church that may be written to, or null. Addresses that cannot receive mail are set aside on the way. */
export async function nextChurch(db: SupabaseClient, problems: string[] = [], check: (email: string) => Promise<MailCheck> = canReceiveMail) {
  const { data: candidates, error } = await db
    .from("outreach_churches")
    .select("id, name, email, contact_name")
    .eq("send_allowed", true)
    .eq("status", "identified")
    .is("excluded_reason", null)
    .not("email", "is", null)
    // Random order, fixed per church (Louis, 2026-12-20): imports are A-Z by
    // city, so created_at order left late-alphabet churches and later cities
    // waiting weeks. send_order is random() at insert.
    .order("send_order", { ascending: true })
    .limit(50);
  if (error) throw new Error(`churches: ${error.message}`);
  if (!candidates?.length) return null;
  const emails = candidates.map((c) => String(c.email).toLowerCase());
  const [{ data: suppressed, error: e1 }, { data: sent, error: e2 }] = await Promise.all([
    db.from("email_suppressions").select("email").in("email", emails),
    db.from("outreach_sends").select("church_id, to_email").eq("is_test", false).in("to_email", emails),
  ]);
  // Fail closed: if we cannot prove an address is safe, send nothing.
  if (e1 || e2) throw new Error(`checks: ${(e1 || e2)!.message}`);
  const blocked = new Set([...(suppressed || []).map((r) => r.email), ...(sent || []).map((r) => r.to_email)]);
  const sentChurch = new Set((sent || []).map((r) => r.church_id));
  let looked = 0;
  for (const c of candidates) {
    if (blocked.has(String(c.email).toLowerCase()) || sentChurch.has(c.id)) continue;
    if (looked++ >= 10) return null;
    const ok = await check(String(c.email));
    if (ok === "yes") return c;
    if (ok === "no") {
      const reason = `No mail server for ${String(c.email).split("@")[1] || c.email}, so it would bounce (checked before sending).`;
      // Both together: the database refuses a reason on a church that is still
      // released. Until 2026-12-25 only the reason was sent, the refusal went
      // unseen, and the same church was looked up again before every letter.
      const { error: e3 } = await db
        .from("outreach_churches")
        .update({ excluded_reason: reason, send_allowed: false, updated_at: new Date().toISOString() })
        .eq("id", c.id);
      if (e3) problems.push(`could not set aside ${c.email}: ${e3.message}`);
      else await event(db, c.id, "skipped", reason);
    }
  }
  return null;
}

/**
 * Louis answers a reply from the dashboard (Louis, 2026-12-20: "I don't like
 * that we can't send replies like in Pflege"). It goes out through SES from
 * the outreach address, threaded under the church's message, so the church
 * never sees his personal Gmail. Their next reply comes back to the
 * Reply-To and is read like any other.
 */
export async function sendAnswer(db: SupabaseClient, s: Settings, sendId: string, text: string) {
  const sender = outreachSender();
  if (!sender.from || !sender.replyTo) throw new Error("OUTREACH_FROM_ADDRESS and OUTREACH_REPLY_TO must be set.");
  const { data: row, error } = await db.from("outreach_sends").select("*").eq("id", sendId).maybeSingle();
  if (error || !row) throw new Error("That email is gone.");
  const to = row.reply_from ? addressOf(row.reply_from) : row.to_email;
  // Thread it: the Message-ID of their reply, read from Gmail.
  let inReplyTo = "";
  let subject = row.subject.replace(/^\[TEST\] /, "");
  if (row.reply_gmail_id) {
    const { data: g } = await db.from("outreach_gmail").select("refresh_token").eq("id", 1).maybeSingle();
    if (g?.refresh_token) {
      try {
        const m = await getMessage(await accessToken(g.refresh_token), row.reply_gmail_id);
        inReplyTo = header(m, "Message-ID");
        subject = header(m, "Subject") || subject;
      } catch {
        // Unthreaded is fine; the answer still goes.
      }
    }
  }
  if (!/^re:/i.test(subject)) subject = `Re: ${subject}`;
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#1f2937">${text
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>")}</div>`;
  const result = await sendEmail({
    to,
    subject,
    html,
    text,
    // A personal answer to someone who wrote to us, not marketing.
    transactional: true,
    tags: { campaign: "church-outreach-answer" },
    from: `${s.sender_name} <${addressOf(sender.from)}>`,
    replyTo: sender.replyTo,
    configurationSet: sender.configurationSet,
    inReplyTo: inReplyTo || undefined,
  });
  if (!result.sent) throw new Error(`Not sent: ${result.reason}${"detail" in result && result.detail ? ` (${result.detail})` : ""}`);
  await db.from("outreach_sends").update({ reply_unread: false, draft_text: null }).eq("id", sendId);
  await event(db, row.church_id, "answered", text);
  return { to };
}

// ------------------------------------------------------------------ replies

const FREEMAIL = /@(gmail|yahoo|hotmail|outlook|aol|icloud|me|live|msn|comcast|att|verizon|sbcglobal|bellsouth|protonmail)\./i;

type SendRow = {
  id: string;
  church_id: string | null;
  to_email: string;
  is_test: boolean;
  sent_at: string;
  subject: string;
};

/** AI sorting and a draft answer. Off unless OUTREACH_AI_REPLIES=1 (OpenAI is Lil Louis only by default). */
async function aiSort(churchName: string | null, text: string): Promise<{ category: ReplyCategory; draft: string | null } | null> {
  if (process.env.OUTREACH_AI_REPLIES !== "1" || !process.env.OPENAI_API_KEY) return null;
  const r = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      max_tokens: 600,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `You sort replies from US churches to an email by Louis Moore, founder of Bible Buddy (a free Bible study app: every chapter explained, reading plans, small-group study guides, Bible trivia). He offered it free to their members and help running a study guide with a small group.
Answer only with JSON: {"category": "...", "draft": "..."}.
category is exactly one of: ${REPLY_CATEGORIES.join(", ")}.
draft: Louis's answer, warm and plain, 3-6 sentences, no hype, never invent facts or prices (the app is free), ends with "Grace and peace,\\nLouis". interested: thank them and offer a short call, asking for two times that suit them. question: answer honestly; what you do not know, Louis offers to find out. not_interested: thank them briefly, ask nothing. out_of_office, unsubscribe, bounced: draft is null.`,
        },
        { role: "user", content: `Church: ${churchName || "unknown"}\n\nReply:\n${text}` },
      ],
    }),
  }).catch(() => null);
  if (!r || !r.ok) return null;
  try {
    const j = JSON.parse((await r.json()).choices[0].message.content);
    const category = (REPLY_CATEGORIES as readonly string[]).includes(j.category) ? (j.category as ReplyCategory) : "other";
    const draft = typeof j.draft === "string" && j.draft.trim() ? j.draft.trim() : null;
    return { category, draft };
  } catch {
    return null;
  }
}

async function readReplies(db: SupabaseClient, at: string, report: RunReport) {
  const replyTo = outreachSender().replyTo;
  if (!replyTo) return;
  const ids = await recentReplyIds(at, replyTo);
  if (!ids.length) return;
  const { data: seen } = await db.from("outreach_seen_messages").select("gmail_id").in("gmail_id", ids);
  const seenIds = new Set((seen || []).map((r) => r.gmail_id));
  const fresh = ids.filter((id) => !seenIds.has(id)).slice(0, 40);
  if (!fresh.length) return;

  const since = new Date(Date.now() - 120 * 86400000).toISOString();
  const { data: sends } = await db
    .from("outreach_sends")
    .select("id, church_id, to_email, is_test, sent_at, subject")
    .gte("sent_at", since)
    .order("sent_at", { ascending: false })
    .limit(5000);
  const byAddress = new Map<string, SendRow>();
  const byDomain = new Map<string, SendRow>();
  for (const s of (sends || []) as SendRow[]) {
    if (!byAddress.has(s.to_email)) byAddress.set(s.to_email, s);
    const domain = s.to_email.split("@")[1];
    if (domain && !FREEMAIL.test(s.to_email) && !byDomain.has(domain)) byDomain.set(domain, s);
  }

  for (const id of fresh) {
    try {
      const m: GmailMessage = await getMessage(at, id);
      const from = header(m, "From");
      const address = addressOf(from);
      // A colleague answering for the pastor still counts: same church domain.
      const send = byAddress.get(address) || byDomain.get(address.split("@")[1] || "") || null;
      await db.from("outreach_seen_messages").insert({ gmail_id: id, send_id: send?.id || null });
      if (!send) continue;
      if (new Date(Number(m.internalDate)) < new Date(send.sent_at)) continue;

      const text = replyText(m);
      const { data: church } = send.church_id
        ? await db.from("outreach_churches").select("id, name, status").eq("id", send.church_id).maybeSingle()
        : { data: null };
      const keyword = keywordSort(text, from, header(m, "Subject"));
      const ai = keyword === "bounced" || keyword === "out_of_office" ? null : await aiSort(church?.name || null, text);
      const category = ai?.category || keyword;
      let draftId: string | null = null;
      if (ai?.draft) {
        draftId = await createDraft(at, {
          threadId: m.threadId,
          to: from,
          subject: header(m, "Subject") || send.subject,
          text: ai.draft,
          inReplyTo: header(m, "Message-ID"),
        }).catch(() => null);
        if (draftId) report.drafts++;
      }
      await db
        .from("outreach_sends")
        .update({
          replied_at: new Date(Number(m.internalDate)).toISOString(),
          reply_category: category,
          reply_from: from.slice(0, 300),
          reply_excerpt: text.slice(0, 2000),
          reply_gmail_id: m.id,
          reply_unread: true,
          draft_text: ai?.draft || null,
          draft_gmail_id: draftId,
        })
        .eq("id", send.id);
      report.replies++;

      if (church && !send.is_test) {
        await event(db, church.id, "reply", `${category}: ${text}`);
        const next = stageAfterReply(church.status, category);
        if (next && next !== church.status) {
          await db
            .from("outreach_churches")
            .update({ status: next, send_allowed: false, updated_at: new Date().toISOString() })
            .eq("id", church.id);
          await event(db, church.id, "status", `${church.status} -> ${next} (reply)`);
        }
        if (category === "unsubscribe") {
          await db
            .from("email_suppressions")
            .upsert({ email: send.to_email, reason: "unsubscribe", detail: "church outreach: asked by reply" }, { onConflict: "email" });
        }
      }
    } catch (x) {
      report.errors.push(`reply ${id}: ${x instanceof Error ? x.message : String(x)}`);
    }
  }
}

// ------------------------------------------------------------------ one run

export async function loadSettings(db: SupabaseClient): Promise<Settings> {
  const { data, error } = await db.from("outreach_settings").select("*").eq("id", 1).maybeSingle();
  if (error) throw new Error(`settings: ${error.message}`);
  if (!data) throw new Error("settings row missing: run supabase/migrations/20261220_church_outreach.sql");
  return data as Settings;
}

/** Spam complaints from outreach addresses in the last 24 hours. */
async function recentComplaints(db: SupabaseClient) {
  const since = new Date(Date.now() - 86400000).toISOString();
  const { data: bad } = await db
    .from("email_suppressions")
    .select("email")
    .eq("reason", "complaint")
    .gte("created_at", since)
    .limit(1000);
  const emails = (bad || []).map((r) => r.email);
  if (!emails.length) return 0;
  const { data: ours } = await db.from("outreach_sends").select("to_email").eq("is_test", false).in("to_email", emails);
  return new Set((ours || []).map((r) => r.to_email)).size;
}

export async function runOutreach(db: SupabaseClient): Promise<RunReport> {
  const report: RunReport = { at: new Date().toISOString(), sent: 0, replies: 0, drafts: 0, paused: null, notSending: null, errors: [] };
  let s = await loadSettings(db);

  // 1. Replies.
  const { data: gmailRow } = await db.from("outreach_gmail").select("refresh_token").eq("id", 1).maybeSingle();
  if (gmailRow?.refresh_token && process.env.GMAIL_CLIENT_ID) {
    try {
      const at = await accessToken(gmailRow.refresh_token);
      await readReplies(db, at, report);
    } catch (x) {
      report.errors.push(`Gmail: ${x instanceof Error ? x.message : String(x)}`);
    }
  } else {
    report.errors.push("Gmail is not connected, so replies are not read.");
  }

  // 2. The brake.
  const bad = await recentComplaints(db);
  // A pause left by the old bounce rule is lifted. Switching off by hand, or
  // for complaints, is never undone here.
  if (!s.auto_send && bad < COMPLAINT_BRAKE && OLD_BOUNCE_PAUSE.test(s.paused_reason || "")) {
    const { error } = await db.from("outreach_settings").update({ auto_send: true, paused_reason: null }).eq("id", 1);
    if (!error) s = { ...s, auto_send: true, paused_reason: null };
  }
  if (bad >= COMPLAINT_BRAKE && s.auto_send) {
    const reason = `${bad} spam complaints in 24 hours. Check the list before switching back on.`;
    await db.from("outreach_settings").update({ auto_send: false, paused_reason: reason }).eq("id", 1);
    report.paused = reason;
    s = { ...s, auto_send: false, paused_reason: reason };
  }

  // 3. Up to PER_RUN new emails, never past the daily limit.
  report.notSending = whyNotSending(s);
  if (!report.notSending) {
    const since = new Date(Date.now() - 86400000).toISOString();
    const { count } = await db
      .from("outreach_sends")
      .select("id", { count: "exact", head: true })
      .eq("is_test", false)
      .gte("sent_at", since);
    if ((count || 0) >= s.per_day) {
      report.notSending = `Daily limit reached (${s.per_day}).`;
    } else {
      for (let i = 0; i < Math.min(PER_RUN, s.per_day - (count || 0)); i++) {
        const church = await nextChurch(db, report.errors).catch((x) => {
          report.errors.push(x instanceof Error ? x.message : String(x));
          return null;
        });
        if (!church) {
          report.notSending = report.notSending || "No released church left to write to.";
          break;
        }
        try {
          await sendLetter(
            db,
            s,
            { email: String(church.email), churchId: church.id, churchName: church.name, contactName: church.contact_name },
            false,
          );
          await db
            .from("outreach_churches")
            .update({
              status: "contacted",
              next_follow_up: new Date(Date.now() + 10 * 86400000).toISOString().slice(0, 10),
              updated_at: new Date().toISOString(),
            })
            .eq("id", church.id);
          await event(db, church.id, "sent", `Letter ${CURRENT_LETTER.id} to ${church.email}`);
          report.sent++;
        } catch (x) {
          const msg = x instanceof Error ? x.message : String(x);
          report.errors.push(`${church.email}: ${msg}`);
          // A suppressed address never becomes sendable again: take it off the queue.
          if (/suppressed/.test(msg)) {
            await db.from("outreach_churches").update({ status: "do_not_contact", send_allowed: false }).eq("id", church.id);
          }
        }
      }
    }
  }

  await db.from("outreach_settings").update({ last_run_at: report.at, last_report: report }).eq("id", 1);
  return report;
}
