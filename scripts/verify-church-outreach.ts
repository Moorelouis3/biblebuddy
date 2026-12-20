// Offline checks for lib/outreach/churches.ts. Run: npx tsx scripts/verify-church-outreach.ts
import assert from "node:assert/strict";
import {
  importPlan, keywordSort, letterHtml, letterSubject, letterText, greeting, parseCsv, stageAfterReply, usState,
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

ok("letter: Louis's wording, personal link, unsubscribe, postal address, no tracking image", () => {
  const o = { churchName: "Grace <Church>", contactName: null, link: "https://www.mybiblebuddy.net/c/abc", unsubscribeUrl: "https://u/x", postalAddress: "1 Main St\nTown", test: false };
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
  assert.equal(letterSubject(), "Helping Your Congregation Grow in Their Understanding of God's Word");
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

console.log(`\n${n} checks passed`);
