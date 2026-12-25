import { readFileSync } from "fs";
// Offline checks for lib/outreach/churches.ts. Run: npx tsx scripts/verify-church-outreach.ts
import assert from "node:assert/strict";
import { tagHtmlLinks, tagTextLinks } from "../lib/email/linkTagging";
import { runOutreach, sendLetter, whyNotSending, type Settings } from "../lib/outreach/run";
import {
  CAMPAIGN_V1, CAMPAIGN_V2, countClicks, CURRENT_LETTER, churchLink, letterFor, importPlan, keywordSort, letterHtml, letterSubject, letterText, greeting, parseCsv, stageAfterReply, usState,
} from "../lib/outreach/churches";

let n = 0;
const ok = (name: string, fn: () => void) => { fn(); n++; console.log(`ok ${n} - ${name}`); };

ok("CSV: quotes, semicolons, CRLF", () => {
  const { header, rows } = parseCsv('Name;Email\r\n"Grace; Church";a@b.org\r\n');
  assert.deepEqual(header, ["Name", "Email"]);
  assert.deepEqual(rows, [["Grace; Church", "a@b.org"]]);
});

ok("states both ways", () => {
  assert.equal(usState("tx"), "TX");
  assert.equal(usState("North Carolina"), "NC");
  assert.equal(usState("Bavaria"), null);
});

ok("import takes US churches only, refuses duplicates and bad emails", () => {
  const csv = [
    "Church Name,Email,City,State,Country,Pastor",
    "First Baptist,office@fbc.org,Austin,TX,,Pastor Dan Lee",
    "Grace,GRACE@grace.org,Dallas,Texas,USA,",
    "Hope,office@fbc.org,Austin,TX,,",
    "Berlin Kirche,info@kirche.de,Berlin,,Germany,",
    "London,info@london.uk,London,,,",
    "No Email,,Waco,TX,,",
    "Old,known@old.org,Waco,TX,,",
  ].join("\n");
  const plan = importPlan(csv, ["known@old.org"], "b1");
  assert.deepEqual(plan.accepted.map((c) => c.email), ["office@fbc.org", "grace@grace.org"]);
  assert.equal(plan.accepted[0].contact_name, "Pastor Dan Lee");
  assert.equal(plan.accepted[1].state, "TX");
  assert.deepEqual(plan.refused.map((r) => r.reason), [
    "Already on the list", "Not in the US (germany)", "No US state", "No valid email", "Already on the list",
  ]);
});

ok("greeting", () => {
  assert.equal(greeting("Grace Church", "Dan Lee"), "Hi Dan Lee,");
  assert.equal(greeting("Grace Church", "office"), "Hello to the team at Grace Church,");
  assert.equal(greeting(null, null), "Hello,");
});

ok("letter V1, kept for past sends: Louis's wording, personal link, unsubscribe, postal address, no tracking image", () => {
  const o = { churchName: "Grace <Church>", contactName: null, link: "https://www.mybiblebuddy.net/c/abc", unsubscribeUrl: "https://u/x", postalAddress: "1 Main St\nTown", test: false, letter: CAMPAIGN_V1 };
  const html = letterHtml(o);
  assert.match(html, /https:\/\/u\/x/);
  assert.match(html, /1 Main St<br>Town/);
  assert.match(html, /Grace &lt;Church&gt;/);
  assert.doesNotMatch(html, /<img/);
  assert.match(letterText(o), /Unsubscribe: https:\/\/u\/x/);
  // The personal link, in both versions, and Louis's wording at both ends.
  assert.match(html, /href="https:\/\/www\.mybiblebuddy\.net\/c\/abc"/);
  assert.match(letterText(o), /\nhttps:\/\/www\.mybiblebuddy\.net\/c\/abc\n/);
  assert.match(html, /<p style="margin:0 0 16px">Hello,<\/p>[\s\S]*Lead Bible Teacher \| Bible Buddy/);
  assert.equal(letterSubject(false, CAMPAIGN_V1), "Helping Your Congregation Grow in Their Understanding of God's Word");
  assert.doesNotMatch(html, /unique to it/);
});

// Two made-up churches, through the same steps sendEmail takes.
const mail = (token: string, name: string) => {
  const o = {
    churchName: name, contactName: null, link: churchLink(token), postalAddress: "1 Main St",
    unsubscribeUrl: `https://www.mybiblebuddy.net/api/email/unsubscribe?e=${token.slice(0, 4)}`,
  };
  const campaign = `church-${token}`;
  return { html: tagHtmlLinks(letterHtml(o), campaign), text: tagTextLinks(letterText(o), campaign) };
};
const hrefs = (html: string) => [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));
const A = "a".repeat(24);
const B = "b".repeat(24);

ok("V2 is the current letter and V1 sends still show V1", () => {
  assert.equal(CURRENT_LETTER.id, "church-founder-letter-v2");
  assert.equal(letterSubject(), "A Free Bible Study Resource for Your Congregation");
  assert.equal(letterFor("church-founding-partner-v1"), CAMPAIGN_V1);
  assert.equal(letterFor(CAMPAIGN_V2.id), CAMPAIGN_V2);
});

ok("V2: every content link carries its own church, in HTML and plain text", () => {
  for (const [mine, other] of [[A, B], [B, A]]) {
    const m = mail(mine, "Test Church");
    const content = hrefs(m.html).filter((h) => !h.includes("/api/email/unsubscribe"));
    assert.deepEqual(content, ["cta", "address", "footer"].map(
      (id) => `https://www.mybiblebuddy.net/c/${mine}/${id}?utm_source=email&utm_campaign=church-${mine}`,
    ));
    const textLinks = (m.text.match(/https?:\/\/\S+/g) || []).filter((h) => !h.includes("unsubscribe"));
    assert.deepEqual(textLinks, ["cta", "footer"].map(
      (id) => `https://www.mybiblebuddy.net/c/${mine}/${id}?utm_source=email&utm_campaign=church-${mine}`,
    ));
    assert.ok(!m.html.includes(other) && !m.text.includes(other), "one church's email names another's link");
    assert.doesNotMatch(content.join(), /@|Test/, "no address or name in a link");
  }
});

ok("V2: unsubscribe is present and never tracked; no tracking image", () => {
  const m = mail(A, "Test Church");
  const u = hrefs(m.html).filter((h) => h.includes("unsubscribe"));
  assert.equal(u.length, 1);
  assert.doesNotMatch(u[0], /utm_/);
  assert.match(m.text, /Unsubscribe: https:\/\/www\.mybiblebuddy\.net\/api\/email\/unsubscribe\?e=aaaa\n/);
  assert.doesNotMatch(m.html, /<img/);
});

ok("clicks: V1 and V2 links count, repeats do not, churches stay apart", () => {
  const row = (t: string, s: string, at: string) => ({ campaign_id: `church-${t}`, session_id: s, created_at: at });
  const c = countClicks([row(A, "s1", "3"), row(A, "s1", "2"), row(A, "s2", "4"), row(B, "s1", "5")]);
  assert.deepEqual(c, { [A]: { sessions: 2, first: "2" }, [B]: { sessions: 1, first: "5" } });
});

ok("reply sorting and stages", () => {
  assert.equal(keywordSort("Please remove us from your list"), "unsubscribe");
  assert.equal(keywordSort("I am out of the office until Monday"), "out_of_office");
  assert.equal(keywordSort("x", "MAILER-DAEMON@amazonses.com"), "bounced");
  assert.equal(keywordSort("Not interested, thanks"), "not_interested");
  assert.equal(keywordSort("We'd love to try this with our youth group"), "interested");
  assert.equal(keywordSort("How much does it cost?"), "question");
  assert.equal(stageAfterReply("contacted", "unsubscribe"), "do_not_contact");
  assert.equal(stageAfterReply("contacted", "out_of_office"), null);
  assert.equal(stageAfterReply("pilot", "question"), null);
  assert.equal(stageAfterReply("contacted", "question"), "replied");
});

async function lock() {
  Object.assign(process.env, {
    OUTREACH_FROM_ADDRESS: "a@example.org", OUTREACH_REPLY_TO: "b@example.org", SES_SENDING_ENABLED: "true",
    AWS_SES_ACCESS_KEY_ID: "x", AWS_SES_SECRET_ACCESS_KEY: "x", SES_FROM_ADDRESS: "a@example.org",
  });
  const s: Settings = { auto_send: true, per_day: 72, sender_name: "L", postal_address: "1 Main St", test_address: null, paused_reason: null };
  // The database is a trap: a letter on hold must be refused before anything is touched.
  const db = new Proxy({}, { get() { throw new Error("touched the database"); } }) as Parameters<typeof sendLetter>[0];
  if (CURRENT_LETTER.hold) {
    assert.equal(whyNotSending(s), CURRENT_LETTER.hold);
    await assert.rejects(
      sendLetter(db, s, { email: "x@example.org", churchId: "1", churchName: "X", contactName: null }, false),
      (e: Error) => e.message === CURRENT_LETTER.hold,
    );
  } else assert.equal(whyNotSending(s), null);
  n++;
  console.log(`ok ${n} - ${CURRENT_LETTER.hold ? "a letter on hold cannot reach a church" : "the current letter is cleared to send"}`);

  // The brake, on a fake database with no churches in it: nothing can be sent.
  const run = async (settings: Partial<Settings>, reasons: string[]) => {
    const row: Record<string, unknown> = { ...s, ...settings };
    const fake = {
      from(table: string) {
        let reason: string | null = null;
        const q: Record<string, unknown> = {};
        const result = () => {
          if (table === "outreach_settings") return { data: row, error: null };
          if (table === "email_suppressions") {
            return { data: reasons.map((r, i) => ({ r, email: `${i}@x.org` })).filter((x) => !reason || x.r === reason), error: null };
          }
          if (table === "outreach_sends") return { data: reasons.map((_, i) => ({ to_email: `${i}@x.org` })), error: null, count: 0 };
          return { data: table === "outreach_gmail" ? null : [], error: null };
        };
        for (const k of ["select", "in", "gte", "is", "not", "order", "limit", "maybeSingle", "insert"]) q[k] = () => q;
        q.eq = (col: string, v: string) => { if (col === "reason") reason = v; return q; };
        q.update = (patch: object) => { Object.assign(row, patch); return q; };
        q.then = (done: (v: unknown) => unknown) => Promise.resolve(result()).then(done);
        return q;
      },
    } as unknown as Parameters<typeof runOutreach>[0];
    await runOutreach(fake);
    return row.auto_send;
  };
  const old = "3 bounces or spam complaints in 24 hours. Check the list before switching back on.";
  assert.equal(await run({}, ["bounce", "bounce", "bounce", "bounce"]), true, "bounces never pause");
  assert.equal(await run({}, ["complaint", "complaint", "complaint"]), false, "complaints pause");
  assert.equal(await run({ auto_send: false, paused_reason: old }, ["bounce", "bounce", "bounce"]), true, "the old bounce pause lifts");
  assert.equal(await run({ auto_send: false, paused_reason: null }, []), false, "switched off by hand stays off");
  assert.equal(await run({ auto_send: false, paused_reason: "3 spam complaints in 24 hours. Check." }, []), false, "a complaint pause stays");
  n++;
  console.log(`ok ${n} - bounces do not pause sending, spam complaints do`);
}

// Scanners open the link and a guest used to appear at once (2026-12-23): guests are never
// sign-ups, and the church page waits for a tap before it makes one.
function guestsAreNotSignups() {
  const route = readFileSync("app/api/outreach/signup/route.ts", "utf8");
  const rec = readFileSync("components/EmailArrivalRecorder.tsx", "utf8");
  const page = readFileSync("app/c/[token]/page.tsx", "utf8");
  assert.ok(route.includes("if (user.is_anonymous || !user.email)"), "the server never counts a guest");
  assert.ok(rec.indexOf("is_anonymous") > -1 && rec.indexOf("is_anonymous") < rec.indexOf("removeItem(CHURCH_KEY)"), "a guest keeps the click for later");
  const effect = page.slice(page.indexOf("useEffect("), page.indexOf("const open"));
  assert.ok(!effect.includes("ensureGuestSession") && page.includes("onClick={open}"), "the guest is made on a tap, not on load");
  n++;
  console.log(`ok ${n} - only real accounts count as church sign-ups; the link waits for a tap`);
}

// An address is looked up before it is written to (2026-12-23), with a fake resolver here.
async function mailCheck() {
  const { canReceiveMail } = await import("../lib/outreach/run");
  const err = (code: string) => Object.assign(new Error(code), { code });
  const fake = (mx: Record<string, string[] | string>, a: Record<string, boolean | string> = {}) => ({
    resolveMx: async (d: string) => { const v = mx[d]; if (typeof v === "string") throw err(v); if (!v) throw err("ENOTFOUND"); return v.map((exchange) => ({ exchange, priority: 10 })); },
    resolve4: async (d: string) => { const v = a[d]; if (typeof v === "string") throw err(v); if (!v) throw err("ENODATA"); return ["1.2.3.4"]; },
    resolve6: async () => { throw err("ENODATA"); },
  });
  const r = fake({ "ok.org": ["mx.ok.org"], "null.org": ["."], "noemx.org": "ENODATA", "slow.org": "ETIMEOUT" }, { "noemx.org": true });
  assert.equal(await canReceiveMail("pastor@ok.org", r as never), "yes", "a mail server is yes");
  assert.equal(await canReceiveMail("pastor@gone.org", r as never), "no", "a domain that does not exist is no");
  assert.equal(await canReceiveMail("pastor@null.org", r as never), "no", "a domain that takes no mail is no");
  assert.equal(await canReceiveMail("pastor@noemx.org", r as never), "yes", "no MX but an address record still takes mail");
  assert.equal(await canReceiveMail("pastor@slow.org", r as never), "unknown", "a slow lookup is unknown, not no");
  assert.equal(await canReceiveMail("not an email", r as never), "no", "a broken address is no");
  n++;
  console.log(`ok ${n} - an address with no mail server is skipped before it bounces`);
}

// A church that cannot take mail leaves the queue for good (2026-12-25). The fake
// database keeps the real rule: no reason on a church that is still released.
async function setAside() {
  const { nextChurch } = await import("../lib/outreach/run");
  type Row = { id: string; email: string; send_allowed: boolean; excluded_reason: string | null };
  const make = (bad: number) => {
    const rows: Row[] = [...Array.from({ length: bad }, (_, i) => `a${i}@gone.org`), "b@ok.org"].map((email, i) => ({ id: String(i), email, send_allowed: true, excluded_reason: null }));
    const events: unknown[] = [];
    const state = { broken: false };
    const db = {
      from(table: string) {
        let patch: Partial<Row> | null = null;
        let id = "";
        const q: Record<string, unknown> = {};
        for (const k of ["select", "in", "is", "not", "order", "limit"]) q[k] = () => q;
        q.eq = (col: string, v: string) => { if (col === "id") id = v; return q; };
        q.insert = (e: unknown) => { events.push(e); return q; };
        q.update = (p: Partial<Row>) => { patch = p; return q; };
        q.then = (done: (v: unknown) => unknown) => {
          if (table !== "outreach_churches") return Promise.resolve({ data: [], error: null }).then(done);
          if (!patch) return Promise.resolve({ data: rows.filter((r) => r.send_allowed && !r.excluded_reason), error: null }).then(done);
          const row = rows.find((r) => r.id === id)!;
          const next = { ...row, ...patch };
          if (state.broken || (next.send_allowed && next.excluded_reason)) return Promise.resolve({ data: null, error: { message: "refused" } }).then(done);
          Object.assign(row, patch);
          return Promise.resolve({ data: null, error: null }).then(done);
        };
        return q;
      },
    } as unknown as Parameters<typeof nextChurch>[0];
    return { db, rows, events, state };
  };
  let looked = 0;
  const check = async (e: string) => { looked++; return e.endsWith("gone.org") ? ("no" as const) : ("yes" as const); };

  const one = make(1);
  assert.equal((await nextChurch(one.db, [], check))?.email, "b@ok.org");
  assert.deepEqual([one.rows[0].send_allowed, Boolean(one.rows[0].excluded_reason)], [false, true], "it is really set aside");
  looked = 0;
  assert.equal((await nextChurch(one.db, [], check))?.email, "b@ok.org");
  assert.deepEqual([looked, one.events.length], [1, 1], "it is not looked up or noted again");

  const many = make(12);
  assert.equal(await nextChurch(many.db, [], check), null, "at most ten lookups at a time");
  assert.equal((await nextChurch(many.db, [], check))?.email, "b@ok.org", "a pile of dead addresses clears itself");

  const refused = make(1);
  refused.state.broken = true;
  const problems: string[] = [];
  assert.equal((await nextChurch(refused.db, problems, check))?.email, "b@ok.org");
  assert.deepEqual([problems.length, refused.events.length], [1, 0], "a refusal is reported, never noted as done");
  n++;
  console.log(`ok ${n} - a church that cannot take mail leaves the queue once`);
}

lock().then(() => guestsAreNotSignups()).then(() => mailCheck()).then(() => setAside()).then(() => console.log(`\n${n} checks passed`), (e) => { console.error(e); process.exit(1); });
