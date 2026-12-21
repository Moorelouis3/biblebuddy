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
 * A line of the letter. **bold** marks bold text. `link` is the personal link:
 * it shows the words Louis wrote and opens /c/<token>, which lets that church
 * into the app as a guest and counts the click against that one email.
 */
export type LetterBlock =
  | { p: string }
  | { h: string }
  | { lines: string[] }
  | { list: string[] }
  | { feature: string; body: string }
  | { link: string }
  /** The button (V2). Opens the personal link as "cta". */
  | { cta: string }
  /** A shown address (V2), with the link id its click is counted under. */
  | { address: string; id: "address" | "footer"; before?: string }
  | { rule: true };

export type Letter = {
  /** Stored on every send (outreach_sends.template), so a sent letter is always shown as it was. */
  id: string;
  version: string;
  subject: string;
  blocks: LetterBlock[];
  /** Set while this letter must not go to a church. Tests to Louis still work. */
  hold: string | null;
};

/**
 * V1, RETIRED 2026-12-21: replaced by CAMPAIGN_V2. Kept so the letters already
 * sent are still shown as they were sent. Never send it again, never edit it.
 *
 * The founding partner letter, word for word as Louis approved it on
 * 2026-12-20 ("Preserve its wording, formatting, tone and signature unless
 * Louis explicitly authorizes changes"). Never edit the wording here on our
 * own judgment. The church features it names are PLANNED; the letter says so,
 * and nothing else we write to churches may present them as available.
 */
export const CAMPAIGN_V1: Letter = {
  id: "church-founding-partner-v1",
  version: "V1",
  hold: "V1 is retired.",
  subject: "Helping Your Congregation Grow in Their Understanding of God's Word",
  blocks: [
    { p: "Hello," },
    { p: "My name is **Louis Moore**, and I am a Bible teacher who has been teaching the Bible online for the past three years." },
    { p: "In 2025, I developed a Bible study platform called **Bible Buddy** with one simple mission: to help more of God's people read, study, and understand His Word." },
    { p: "Since then, Bible Buddy has grown into a community of:" },
    { lines: ["🌍 Over 8,000 members", "📖 Hundreds of daily users", "🙏 Nine devotionals", "📚 Published Bible study books and educational resources"] },
    { p: "Now, we want to take the next step by partnering directly with churches." },
    { rule: true },
    { h: "⛪ Supporting Your Church's Ministry" },
    { p: "One of the greatest challenges churches face is encouraging their congregation to consistently read, study, and understand Scripture beyond Sunday mornings." },
    { p: "We want to help churches overcome this challenge by providing a dedicated digital learning environment that strengthens biblical understanding, encourages participation, and saves valuable time for pastors and church staff." },
    { rule: true },
    { h: "🎁 What Founding Partner Churches Will Receive" },
    { p: "As a founding partner, your church will receive its own dedicated, private space within Bible Buddy, **free of charge** as part of our founding partner program." },
    { p: "Our planned church features include:" },
    { feature: "🏠 **Your Own Church Study Space**", body: "A dedicated digital environment where your congregation can come together to read, study, and understand Scripture." },
    { feature: "📢 **Church Messages and Updates**", body: "Share weekly Scripture recommendations, encouragement, and study announcements directly with your congregation." },
    { feature: "📖 **Assigned Bible Studies**", body: "Assign or recommend Bible passages, devotionals, and learning activities to congregation members." },
    { feature: "👥 **Group Bible Studies**", body: "Create dedicated study groups for different ministries and members within your church." },
    { feature: "✝️ **Sunday Sermon Companion**", body: "Help members prepare for upcoming sermons and continue studying and reflecting on Scripture afterward." },
    { feature: "🏆 **Interactive Bible Trivia**", body: "Encourage biblical learning through engaging challenges, trivia games, and group activities." },
    { rule: true },
    { h: "🎓 Supplementing Christian Education" },
    { p: "We also plan to provide structured educational courses that churches can use to supplement their existing teaching and discipleship programs." },
    { p: "These will include:" },
    { list: ["Understanding the Old Testament", "Understanding the New Testament", "How to Read and Study the Bible", "How to Pray", "Foundations of the Christian Faith", "Courses for New Believers"] },
    { p: "Our goal is to make quality Bible education accessible while giving church leaders more time to focus on their ministry." },
    { rule: true },
    { h: "🤝 Become a Founding Partner Church" },
    { p: "We are currently looking for churches willing to join us in developing this initiative." },
    { p: "As a founding partner, your church will receive **free access to the church partner program** and have the opportunity to help shape its development around the actual needs of your congregation." },
    { p: "Our mission is not to replace your church's ministry, but to strengthen and support it." },
    { p: "🌐 **Explore Bible Buddy:**" },
    { link: "https://mybiblebuddy.net" },
    { p: "**Would your church be interested in becoming one of our founding partners?**" },
    { p: "We would love to hear from you." },
    { lines: ["God bless,"] },
    { lines: ["**Louis Moore**", "Lead Bible Teacher | Bible Buddy"] },
  ],
};

/**
 * V2, the founder letter: word for word as Louis approved it on 2026-12-21
 * (Notion, "Outreach Email, Official V2"). The same rule holds: never edit the
 * wording on our own judgment.
 *
 * ON HOLD. Louis asked for the user count to be checked before it goes live,
 * and two facts did not check out on 2026-12-21: there are 8,000 accounts
 * (6,074 with an email, 1,926 guests), not nearly 10,000, and the first
 * account is from December 2025, not two years ago. Once Louis has settled
 * that sentence, change it here and set hold to null.
 */
export const CAMPAIGN_V2: Letter = {
  id: "church-founder-letter-v2",
  version: "V2",
  hold: "Letter V2 is waiting for Louis: the user count and \"two years\" need correcting first.",
  subject: "A Free Bible Study Resource for Your Congregation",
  blocks: [
    { p: "Hello," },
    { p: "Thank you for taking a moment to read my email." },
    { p: "My name is **Louis Moore**, and I'm the founder of Bible Buddy." },
    { p: "When I first started reading the Bible, one of my greatest challenges wasn't finding the motivation to read it. It was understanding what I was reading." },
    { p: "I often found myself searching through different websites, commentaries, videos and books just to understand a single passage of Scripture. Sometimes, it felt overwhelming." },
    { p: "I began to wonder how many other Christians experienced the same difficulties and how many people had given up reading the Bible simply because they struggled to understand it." },
    { p: "That's why I created **Bible Buddy**." },
    { p: "Over the past two years, Bible Buddy has grown into a community of nearly 10,000 users. Now, I would love to take the next step by working directly with churches to help more people grow in their understanding of God's Word." },
    { rule: true },
    { h: "🎁 My Offer" },
    { p: "Bible Buddy is a free Bible study platform designed to help Christians read, study and understand Scripture at their own pace." },
    { feature: "📖 **Understanding Scripture**", body: "Bible study resources that help readers explore passages, biblical events and important teachings." },
    { feature: "🙏 **Building a Daily Relationship with God**", body: "Devotionals and learning resources that encourage members to spend more time in God's Word throughout the week." },
    { feature: "📚 **Growing in Biblical Knowledge**", body: "Bible study books and educational resources for both new believers and experienced Christians who want to deepen their understanding." },
    { p: "My goal is not to replace the teaching that takes place within your church, but to provide an additional resource that supports your ministry beyond Sunday mornings." },
    { rule: true },
    { h: "⛪ Supporting Your Congregation" },
    { p: "If you find Bible Buddy helpful, I would also love to work with your church to create a dedicated church page with its own registration link." },
    { p: "This could give your members a simple place to get started with Bible Buddy and provide opportunities for us to develop additional Bible study resources around the needs of your congregation." },
    { p: "Your church could share this link through its website, weekly newsletter, church bulletin or existing communication groups." },
    { rule: true },
    { h: "🙏 My Request" },
    { p: "**Would you be interested in giving your congregation the opportunity to use Bible Buddy as a free resource for studying God's Word?**" },
    { p: "I would encourage you to explore it yourself first and see whether it is something that could benefit your church members." },
    { cta: "📱 Explore Bible Buddy for Free" },
    { address: "https://mybiblebuddy.net", id: "address" },
    { p: "If you find it helpful, I would love to hear from you and learn how Bible Buddy could better support your congregation." },
    { p: "I would simply love your help in building something that encourages more of God's people to read, study and understand His Word." },
    { lines: ["God bless,"] },
    { lines: ["**Louis Moore**", "Founder & Bible Teacher | Bible Buddy"] },
    { address: "mybiblebuddy.net", id: "footer", before: "🌐 " },
  ],
};

/** The letter new churches get. */
export const CURRENT_LETTER: Letter = CAMPAIGN_V2;

/** The letter a past send used, from outreach_sends.template. */
export function letterFor(template: string | null | undefined): Letter {
  return template === CAMPAIGN_V2.id ? CAMPAIGN_V2 : CAMPAIGN_V1;
}

export type LetterOptions = {
  churchName: string | null;
  contactName: string | null;
  /** The personal link, /c/<token>. */
  link: string;
  unsubscribeUrl: string;
  postalAddress: string;
  test?: boolean;
  /** Defaults to the current letter. Pass letterFor(template) for a past send. */
  letter?: Letter;
};

/** "Pastor John," when we know the pastor, else "Hello to the team at X,". Not used by the founding partner letter, which opens "Hello,". */
export function greeting(churchName: string | null, contactName: string | null): string {
  const first = (contactName || "").trim().split(/\s+/)[0];
  const looksLikeName = first && /^[A-Z][a-z'-]+$/.test(first) && !/^(info|office|admin|church|contact|hello)$/i.test(first);
  if (looksLikeName) return `Hi ${(contactName || "").trim()},`;
  if (churchName && churchName.trim()) return `Hello to the team at ${churchName.trim()},`;
  return "Hello,";
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const bold = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, "$1");

/** The personal link for one email. */
export function churchLink(token: string) {
  return `${SITE}/c/${token}`;
}

/**
 * Which link in the letter was used. The id is the last part of the path,
 * /c/<token>/<id>, so email_arrivals.page_path records it with no new column.
 * It never chooses where the link goes: every one opens the app.
 */
const linkTo = (o: LetterOptions, id: "cta" | "address" | "footer") => `${o.link}/${id}`;

export function letterSubject(test = false, letter: Letter = CURRENT_LETTER) {
  return (test ? "[TEST] " : "") + letter.subject;
}

function footer(o: LetterOptions) {
  const why = o.churchName
    ? `You are receiving this because ${o.churchName} lists this address publicly.`
    : "You are receiving this because this address is listed publicly.";
  // V1 went out without the second sentence, so it is not shown on V1 letters.
  return (o.letter || CURRENT_LETTER).id === CAMPAIGN_V1.id
    ? why
    : `${why} The Bible Buddy links in this email are unique to it, so I can see if they were opened.`;
}

/** Clicks per email token: distinct browsers, and when the first one came. */
export function countClicks(arrivals: { campaign_id: string; session_id: string | null; created_at: string }[]) {
  const clicks: Record<string, { sessions: number; first: string }> = {};
  const seen = new Set<string>();
  for (const r of arrivals) {
    const token = r.campaign_id.slice("church-".length);
    const key = `${token}:${r.session_id || r.created_at}`;
    const c = (clicks[token] ||= { sessions: 0, first: r.created_at });
    if (!seen.has(key)) {
      seen.add(key);
      c.sessions++;
    }
    if (r.created_at < c.first) c.first = r.created_at;
  }
  return clicks;
}

export function letterHtml(o: LetterOptions): string {
  const P = "margin:0 0 16px";
  const body = (o.letter || CURRENT_LETTER).blocks
    .map((b) => {
      if ("p" in b) return `<p style="${P}">${bold(b.p)}</p>`;
      if ("h" in b) return `<h2 style="margin:0 0 14px;font-size:19px;line-height:1.35;color:#111827">${bold(b.h)}</h2>`;
      if ("lines" in b) return `<p style="${P}">${b.lines.map(bold).join("<br>")}</p>`;
      if ("list" in b) return `<ul style="margin:0 0 16px;padding-left:22px">${b.list.map((t) => `<li style="margin:0 0 4px">${bold(t)}</li>`).join("")}</ul>`;
      if ("feature" in b) return `<p style="${P}">${bold(b.feature)}<br>${bold(b.body)}</p>`;
      if ("link" in b) return `<p style="${P}"><a href="${esc(o.link)}" style="color:#0056FD;font-weight:bold">${esc(b.link)}</a></p>`;
      if ("cta" in b) return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:8px auto 12px"><tr><td align="center" bgcolor="#0056FD" style="border-radius:10px"><a href="${esc(linkTo(o, "cta"))}" style="display:inline-block;padding:15px 26px;font-size:16px;line-height:1.3;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:10px">${esc(b.cta)}</a></td></tr></table>`;
      if ("address" in b) return `<p style="${P}${b.id === "address" ? ";text-align:center" : ""}">${esc(b.before || "")}<a href="${esc(linkTo(o, b.id))}" style="color:#0056FD">${esc(b.address)}</a></p>`;
      return `<hr style="border:0;border-top:1px solid #e5e7eb;margin:24px 0">`;
    })
    .join("\n");
  return `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#ffffff">
<div style="max-width:600px;margin:0 auto;padding:24px 20px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#1f2937">
${o.test ? `<p style="margin:0 0 16px;padding:8px 12px;background:#fef3c7;border-radius:6px;font-size:13px">TEST: only sent to you.</p>` : ""}
${body}
<p style="margin:24px 0 0;padding-top:16px;border-top:1px solid #e5e7eb;font-size:12px;line-height:1.5;color:#6b7280">${esc(footer(o))}
Don't want emails from me? <a href="${esc(o.unsubscribeUrl)}" style="color:#6b7280">Unsubscribe</a>.<br>${esc(o.postalAddress).replace(/\n/g, "<br>")}</p>
</div></body></html>`;
}

export function letterText(o: LetterOptions): string {
  const out: string[] = [];
  if (o.test) out.push("TEST: only sent to you.", "");
  for (const b of (o.letter || CURRENT_LETTER).blocks) {
    if ("p" in b) out.push(plain(b.p), "");
    else if ("h" in b) out.push(plain(b.h), "");
    else if ("lines" in b) out.push(...b.lines.map(plain), "");
    else if ("list" in b) out.push(...b.list.map((t) => `- ${plain(t)}`), "");
    else if ("feature" in b) out.push(plain(b.feature), plain(b.body), "");
    else if ("link" in b) out.push(o.link, "");
    else if ("cta" in b) out.push(`${b.cta}:`, linkTo(o, "cta"), "");
    // The button's own line already carries a link, so the address under it is
    // not repeated in plain text; the footer one is.
    else if ("address" in b) {
      if (b.id === "footer") out.push(`${b.before || ""}${linkTo(o, b.id)}`, "");
    }
    else out.push("---", "");
  }
  out.push("--", footer(o), `Unsubscribe: ${o.unsubscribeUrl}`, o.postalAddress);
  return out.join("\n").trim();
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
