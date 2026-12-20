/**
 * Reading church replies out of Gmail (Louis, 2026-12-20).
 *
 * Amazon SES only sends. The outreach email carries Reply-To
 * OUTREACH_REPLY_TO (hello@mybiblebuddy.net), ImprovMX forwards that address
 * into Louis's Gmail, and this reads it there: one search per run for new
 * mail to that address, matched back to the send by the sender's address.
 * Ported from Pflege auf Deutsch's src/lib/outreach-mail.js, which matched by
 * Gmail thread instead because it also sent through Gmail.
 *
 * Scopes: gmail.readonly to read, gmail.compose to leave a draft answer in
 * the thread. Nothing here sends mail. Server only: the client secret and the
 * refresh token never reach a browser.
 */

export const GMAIL_SCOPES = [
  "https://www.googleapis.com/auth/gmail.readonly",
  "https://www.googleapis.com/auth/gmail.compose",
];

export function gmailConfigured() {
  return Boolean(process.env.GMAIL_CLIENT_ID && process.env.GMAIL_CLIENT_SECRET);
}

/** The page Google sends Louis back to. Must be listed on the OAuth client. */
export function gmailRedirect(origin: string) {
  return `${origin.replace(/\/$/, "")}/api/outreach/gmail-callback`;
}

export function gmailConnectUrl(origin: string) {
  const p = new URLSearchParams({
    client_id: process.env.GMAIL_CLIENT_ID || "",
    redirect_uri: gmailRedirect(origin),
    response_type: "code",
    scope: GMAIL_SCOPES.join(" "),
    access_type: "offline",
    prompt: "consent",
    state: "gmail",
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${p}`;
}

async function tokenRequest(params: Record<string, string>) {
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.GMAIL_CLIENT_ID || "",
      client_secret: process.env.GMAIL_CLIENT_SECRET || "",
      ...params,
    }),
  });
  const j = (await r.json().catch(() => ({}))) as Record<string, string>;
  if (!r.ok) throw new Error(`Google token: ${j.error_description || j.error || r.status}`);
  return j;
}

export const exchangeCode = (code: string, origin: string) =>
  tokenRequest({ grant_type: "authorization_code", code, redirect_uri: gmailRedirect(origin) });

export const accessToken = async (refreshToken: string) =>
  (await tokenRequest({ grant_type: "refresh_token", refresh_token: refreshToken })).access_token;

type Header = { name: string; value: string };
type Part = { mimeType?: string; filename?: string; body?: { data?: string; size?: number }; parts?: Part[]; headers?: Header[] };
export type GmailMessage = {
  id: string;
  threadId: string;
  internalDate: string;
  snippet?: string;
  labelIds?: string[];
  payload?: Part;
};

async function gmail<T>(at: string, path: string, init: RequestInit = {}): Promise<T> {
  const r = await fetch(`https://gmail.googleapis.com/gmail/v1/users/me/${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${at}`, "Content-Type": "application/json", ...(init.headers || {}) },
  });
  const j = (await r.json().catch(() => ({}))) as T & { error?: { message?: string } };
  if (!r.ok) throw new Error(`Gmail ${path.split("?")[0]}: ${r.status} ${j.error?.message || ""}`.trim());
  return j;
}

export const gmailProfile = (at: string) => gmail<{ emailAddress: string }>(at, "profile");

/** Ids of messages sent to the reply address in the last few days. */
export async function recentReplyIds(at: string, replyTo: string, days = 3): Promise<string[]> {
  const q = encodeURIComponent(`to:${replyTo} newer_than:${days}d -from:me`);
  const out: string[] = [];
  let pageToken = "";
  for (let page = 0; page < 5; page++) {
    const j = await gmail<{ messages?: { id: string }[]; nextPageToken?: string }>(
      at,
      `messages?q=${q}&maxResults=100${pageToken ? `&pageToken=${pageToken}` : ""}`,
    );
    out.push(...(j.messages || []).map((m) => m.id));
    if (!j.nextPageToken) break;
    pageToken = j.nextPageToken;
  }
  return out;
}

export const getMessage = (at: string, id: string) => gmail<GmailMessage>(at, `messages/${id}?format=full`);

export function header(m: GmailMessage, name: string) {
  return (m.payload?.headers || []).find((h) => h.name.toLowerCase() === name.toLowerCase())?.value || "";
}

/** "Pastor Dan <dan@church.org>" -> "dan@church.org" */
export function addressOf(from: string) {
  const m = from.match(/<([^>]+)>/);
  return (m ? m[1] : from).trim().toLowerCase();
}

function textOf(part?: Part): string {
  if (!part) return "";
  if (part.mimeType === "text/plain" && part.body?.data) return Buffer.from(part.body.data, "base64").toString("utf8");
  for (const p of part.parts || []) {
    const t = textOf(p);
    if (t) return t;
  }
  if (part.mimeType === "text/html" && part.body?.data) {
    return Buffer.from(part.body.data, "base64").toString("utf8").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  }
  return "";
}

/** Only what they wrote: cut at the quoted original and forwarding banners. */
export function replyText(m: GmailMessage) {
  return textOf(m.payload)
    .split(/\r?\n(?:On .{5,160} wrote:|-{2,} ?Original Message|-{2,} ?Forwarded message|From: )/)[0]
    .split(/\r?\n/)
    .filter((l) => !/^>/.test(l))
    .join("\n")
    .trim()
    .slice(0, 4000);
}

const b64url = (s: string) => Buffer.from(s).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const encHeader = (s: string) => (/^[\x20-\x7e]*$/.test(s) ? s : `=?UTF-8?B?${Buffer.from(s).toString("base64")}?=`);

/** Leaves Louis's answer as a draft in the same Gmail thread. Never sends. */
export async function createDraft(
  at: string,
  o: { threadId: string; to: string; subject: string; text: string; inReplyTo: string },
) {
  const subject = /^re:/i.test(o.subject) ? o.subject : `Re: ${o.subject}`;
  const raw = [
    `To: ${o.to}`,
    `Subject: ${encHeader(subject)}`,
    "MIME-Version: 1.0",
    ...(o.inReplyTo ? [`In-Reply-To: ${o.inReplyTo}`, `References: ${o.inReplyTo}`] : []),
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    Buffer.from(o.text).toString("base64").replace(/.{76}/g, "$&\r\n"),
    "",
  ].join("\r\n");
  const d = await gmail<{ id: string }>(at, "drafts", {
    method: "POST",
    body: JSON.stringify({ message: { raw: b64url(raw), threadId: o.threadId } }),
  });
  return d.id;
}
