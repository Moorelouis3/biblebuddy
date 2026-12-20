/**
 * Church outreach: the parts with no database and no network (Louis,
 * 2026-12-20). Pipeline stages, CSV import and the letter. Ported from Pflege
 * auf Deutsch's src/lib/outreach.js, in English and for US churches.
 *
 * Kept pure so scripts/verify-church-outreach.ts can check it offline.
 */

export const STAGES = [
  { id: "identified", label: "Not written yet" },
  { id: "contacted", label: "Emailed" },
  { id: "replied", label: "Replied" },
  { id: "interested", label: "Interested" },
  { id: "call", label: "Call booked" },
  { id: "pilot", label: "Pilot" },
  { id: "partner", label: "Partner" },
  { id: "not_interested", label: "Not interested" },
  { id: "do_not_contact", label: "Do not contact" },
  { id: "invalid", label: "Bad address" },
] as const;

export type Stage = (typeof STAGES)[number]["id"];
export const STAGE_LABEL: Record<string, string> = Object.fromEntries(STAGES.map((s) => [s.id, s.label]));

// ------------------------------------------------------------------ CSV

/** Commas or semicolons, quoted fields, doubled quotes, CRLF. */
export function parseCsv(input: string): { header: string[]; rows: string[][] } {
  const s = String(input || "").replace(/^\uFEFF/, "");
  const first = s.split(/\r?\n/, 1)[0] || "";
  const sep = (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ";" : ",";
  const rows: string[][] = [];
  let field = "";
  let row: string[] = [];
  let quoted = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c === '"' && s[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === sep) {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && s[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      if (row.some((x) => x.trim() !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((x) => x.trim() !== "")) rows.push(row);
  const [header = [], ...rest] = rows;
  return { header: header.map((h) => h.trim()), rows: rest };
}

export type ChurchField =
  | "name" | "denomination" | "contact_name" | "contact_role" | "email" | "phone"
  | "website" | "address" | "city" | "state" | "zip" | "country" | "source" | "notes";

const ALIASES: Record<ChurchField, string[]> = {
  name: ["name", "church", "churchname", "organization", "organisation", "congregation"],
  denomination: ["denomination", "affiliation", "network", "tradition"],
  contact_name: ["contact", "contactname", "pastor", "pastorname", "leadpastor", "seniorpastor", "firstname"],
  contact_role: ["role", "title", "position", "contactrole", "jobtitle"],
  email: ["email", "emailaddress", "mail", "e-mail", "contactemail"],
  phone: ["phone", "phonenumber", "telephone", "tel"],
  website: ["website", "url", "web", "site", "homepage"],
  address: ["address", "street", "streetaddress", "address1"],
  city: ["city", "town"],
  state: ["state", "province", "region", "st"],
  zip: ["zip", "zipcode", "postalcode", "postcode"],
  country: ["country", "countrycode"],
  source: ["source", "sourceurl", "foundat", "listsource"],
  notes: ["notes", "note", "comments", "comment"],
};

const norm = (h: string) => h.toLowerCase().replace(/[^a-z0-9-]/g, "");

/** Which column feeds which field. Unknown columns are ignored. */
export function mapColumns(header: string[]): Partial<Record<ChurchField, number>> {
  const out: Partial<Record<ChurchField, number>> = {};
  header.forEach((h, i) => {
    const key = norm(h);
    for (const [field, names] of Object.entries(ALIASES) as [ChurchField, string[]][]) {
      if (out[field] === undefined && names.map(norm).includes(key)) out[field] = i;
    }
  });
  return out;
}

export const normEmail = (value: string | null | undefined) => {
  const t = String(value || "").trim().toLowerCase().replace(/^mailto:/, "");
  return /^[^\s@<>(),;:]+@[^\s@<>(),;:]+\.[a-z]{2,}$/.test(t) ? t : null;
};

const US_STATES: Record<string, string> = {
  AL: "alabama", AK: "alaska", AZ: "arizona", AR: "arkansas", CA: "california", CO: "colorado",
  CT: "connecticut", DE: "delaware", DC: "district of columbia", FL: "florida", GA: "georgia",
  HI: "hawaii", ID: "idaho", IL: "illinois", IN: "indiana", IA: "iowa", KS: "kansas",
  KY: "kentucky", LA: "louisiana", ME: "maine", MD: "maryland", MA: "massachusetts",
  MI: "michigan", MN: "minnesota", MS: "mississippi", MO: "missouri", MT: "montana",
  NE: "nebraska", NV: "nevada", NH: "new hampshire", NJ: "new jersey", NM: "new mexico",
  NY: "new york", NC: "north carolina", ND: "north dakota", OH: "ohio", OK: "oklahoma",
  OR: "oregon", PA: "pennsylvania", RI: "rhode island", SC: "south carolina", SD: "south dakota",
  TN: "tennessee", TX: "texas", UT: "utah", VT: "vermont", VA: "virginia", WA: "washington",
  WV: "west virginia", WI: "wisconsin", WY: "wyoming", PR: "puerto rico",
};

/** Two-letter code for a US state written either way, else null. */
export function usState(value: string | null | undefined): string | null {
  const t = String(value || "").trim();
  if (!t) return null;
  const up = t.toUpperCase();
  if (US_STATES[up]) return up;
  const low = t.toLowerCase();
  const hit = Object.entries(US_STATES).find(([, name]) => name === low);
  return hit ? hit[0] : null;
}

const US_NAMES = ["us", "usa", "u.s.", "u.s.a.", "united states", "united states of america", "america"];

export type ChurchDraft = {
  name: string;
  denomination: string | null;
  contact_name: string | null;
  contact_role: string | null;
  email: string | null;
  phone: string | null;
  website: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  country: string;
  source: string | null;
  notes: string | null;
  import_batch: string | null;
};

export type ImportRow =
  | { line: number; ok: true; church: ChurchDraft; duplicate: false }
  | { line: number; ok: false; reason: string; name: string; email: string | null };

/**
 * What an import would do, before anything is written. A row is refused when
 * it has no usable email, is not in the US (Louis, 2026-12-20: US churches
 * only), or repeats an address already in the file or the database.
 */
export function importPlan(text: string, existingEmails: Iterable<string>, batch: string | null) {
  const { header, rows } = parseCsv(text);
  const cols = mapColumns(header);
  const seen = new Set([...existingEmails].map((e) => e.toLowerCase()));
  const get = (row: string[], f: ChurchField) => {
    const i = cols[f];
    const v = i === undefined ? "" : (row[i] || "").trim();
    return v || null;
  };
  const out: ImportRow[] = rows.map((row, idx) => {
    const line = idx + 2;
    const name = get(row, "name") || "";
    const email = normEmail(get(row, "email"));
    if (!name) return { line, ok: false, reason: "No church name", name, email };
    if (!email) return { line, ok: false, reason: "No valid email", name, email };
    const country = (get(row, "country") || "").toLowerCase();
    const state = usState(get(row, "state"));
    const isUs = country ? US_NAMES.includes(country) : Boolean(state);
    if (!isUs) return { line, ok: false, reason: country ? `Not in the US (${country})` : "No US state", name, email };
    if (seen.has(email)) return { line, ok: false, reason: "Already on the list", name, email };
    seen.add(email);
    return {
      line,
      ok: true,
      duplicate: false,
      church: {
        name,
        denomination: get(row, "denomination"),
        contact_name: get(row, "contact_name"),
        contact_role: get(row, "contact_role"),
        email,
        phone: get(row, "phone"),
        website: get(row, "website"),
        address: get(row, "address"),
        city: get(row, "city"),
        state,
        zip: get(row, "zip"),
        country: "US",
        source: get(row, "source"),
        notes: get(row, "notes"),
        import_batch: batch,
      },
    };
  });
  return {
    columns: cols,
    missingColumns: (["name", "email"] as ChurchField[]).filter((f) => cols[f] === undefined),
    rows: out,
    accepted: out.filter((r): r is Extract<ImportRow, { ok: true }> => r.ok).map((r) => r.church),
    refused: out.filter((r): r is Extract<ImportRow, { ok: false }> => !r.ok),
  };
}

// ------------------------------------------------------------------ the letter

export const SITE = "https://www.mybiblebuddy.net";

/**
 * Version 1 of the letter. A draft for Louis to approve with a test send
 * before auto-send is ever switched on. Plain and personal on purpose: no
 * images, no tracking pixel, one link.
 */
export const CAMPAIGN_V1 = {
  id: "church-v1",
  subject: "A free Bible study app for your church",
  paragraphs: [
    "My name is Louis Moore. I built Bible Buddy, a free app that helps people read the Bible and actually understand it: every chapter explained in plain words, daily reading plans, study guides for small groups, and Bible trivia.",
    "Many people in the pews want to read the Bible but stall somewhere around Leviticus, or never know where to start. Bible Buddy walks them through it one chapter at a time, on the phone they already carry.",
    "It is completely free for your members, and there is nothing for the church to sign up for. If it could help your people, you are welcome to share it with them. And if you would like to run one of our study guides with a small group, just reply to this email and I will help you set it up.",
  ],
  button: "Try Bible Buddy free",
  signoff: ["Grace and peace,", "Louis Moore", "Founder, Bible Buddy"],
} as const;

export type LetterOptions = {
  churchName: string | null;
  contactName: string | null;
  link: string;
  unsubscribeUrl: string;
  postalAddress: string;
  test?: boolean;
};

/** "Pastor John," when we know the pastor, else "Hello to the team at X,". */
export function greeting(churchName: string | null, contactName: string | null): string {
  const first = (contactName || "").trim().split(/\s+/)[0];
  const looksLikeName = first && /^[A-Z][a-z'-]+$/.test(first) && !/^(info|office|admin|church|contact|hello)$/i.test(first);
  if (looksLikeName) return `Hi ${(contactName || "").trim()},`;
  if (churchName && churchName.trim()) return `Hello to the team at ${churchName.trim()},`;
  return "Hello,";
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function letterSubject(test = false) {
  return (test ? "[TEST] " : "") + CAMPAIGN_V1.subject;
}

export function letterHtml(o: LetterOptions): string {
  const p = (t: string) => `<p style="margin:0 0 16px">${esc(t)}</p>`;
  const why = o.churchName
    ? `You are receiving this because ${esc(o.churchName)} lists this address publicly.`
    : "You are receiving this because this address is listed publicly.";
  return `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#ffffff">
<div style="max-width:560px;margin:0 auto;padding:24px 20px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#1f2937">
${o.test ? `<p style="margin:0 0 16px;padding:8px 12px;background:#fef3c7;border-radius:6px;font-size:13px">TEST: only sent to you.</p>` : ""}
${p(greeting(o.churchName, o.contactName))}
${CAMPAIGN_V1.paragraphs.map(p).join("\n")}
<p style="margin:24px 0"><a href="${esc(o.link)}" style="display:inline-block;background:#0056FD;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:8px">${esc(CAMPAIGN_V1.button)}</a></p>
<p style="margin:0 0 24px">${CAMPAIGN_V1.signoff.map(esc).join("<br>")}</p>
<p style="margin:0;padding-top:16px;border-top:1px solid #e5e7eb;font-size:12px;line-height:1.5;color:#6b7280">${why}
Don't want emails from me? <a href="${esc(o.unsubscribeUrl)}" style="color:#6b7280">Unsubscribe</a>.<br>${esc(o.postalAddress).replace(/\n/g, "<br>")}</p>
</div></body></html>`;
}

export function letterText(o: LetterOptions): string {
  const why = o.churchName
    ? `You are receiving this because ${o.churchName} lists this address publicly.`
    : "You are receiving this because this address is listed publicly.";
  return [
    o.test ? "TEST: only sent to you.\n" : "",
    greeting(o.churchName, o.contactName),
    "",
    ...CAMPAIGN_V1.paragraphs.flatMap((t) => [t, ""]),
    `${CAMPAIGN_V1.button}: ${o.link}`,
    "",
    ...CAMPAIGN_V1.signoff,
    "",
    "--",
    why,
    `Unsubscribe: ${o.unsubscribeUrl}`,
    o.postalAddress,
  ]
    .join("\n")
    .trim();
}

// ------------------------------------------------------------------ replies

export const REPLY_CATEGORIES = [
  "interested", "question", "not_interested", "out_of_office", "unsubscribe", "bounced", "other",
] as const;
export type ReplyCategory = (typeof REPLY_CATEGORIES)[number];

/** The cheap sort, used when the AI sort is off or fails. */
export function keywordSort(text: string, from = "", subject = ""): ReplyCategory {
  const t = `${subject}\n${text}`.toLowerCase();
  if (/mailer-daemon|postmaster/i.test(from) || /undeliverable|delivery status notification|returned mail/.test(t)) return "bounced";
  if (/out of (the )?office|automatic reply|auto-?reply|away from (the )?office|on vacation|on sabbatical/.test(t)) return "out_of_office";
  if (/unsubscribe|remove (me|us)|take (me|us) off|stop (emailing|sending)|do not (email|contact)/.test(t)) return "unsubscribe";
  if (/not interested|no thank|no, thank|we('| a)re all set|not at this time|we already use|pass on this/.test(t)) return "not_interested";
  if (/interested|love to|would like|sounds great|tell me more|let'?s talk|set up a call|sign us up|yes/.test(t)) return "interested";
  if (/\?/.test(text)) return "question";
  return "other";
}

/** Where a reply moves the church in the pipeline. */
export function stageAfterReply(current: string, category: ReplyCategory): Stage | null {
  if (category === "unsubscribe") return "do_not_contact";
  if (category === "bounced") return "invalid";
  if (category === "not_interested") return "not_interested";
  if (category === "out_of_office") return null;
  const early = ["identified", "contacted", "replied"].includes(current);
  if (category === "interested") return early ? "interested" : null;
  return early ? "replied" : null;
}
