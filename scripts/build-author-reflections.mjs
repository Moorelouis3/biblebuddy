// Merges the drafted author reflections for a study into the seed the admin panel loads.
//
//   node scripts/build-author-reflections.mjs obedience-of-abraham
//
// Reads  data/author-reflections/<slug>.input.json  (day, title, scripture, question, teaching)
//        data/author-reflections/<slug>.part*.json  ([{day, text}] drafts)
// Writes data/author-reflections/<slug>.json        (the seed: every day, status draft)
// and CHECKS the set: one per day, none empty, none a copy of another, a sensible length,
// no invented-memory phrasing, no two opening the same way.
import fs from "node:fs";
import path from "node:path";

const slug = process.argv[2] || "obedience-of-abraham";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const dir = path.join(root, "data/author-reflections");
const input = JSON.parse(fs.readFileSync(path.join(dir, `${slug}.input.json`), "utf8"));

const drafts = new Map();
for (const file of fs.readdirSync(dir).filter((f) => f.startsWith(`${slug}.part`) && f.endsWith(".json")).sort()) {
  for (const item of JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"))) drafts.set(item.day, String(item.text || "").trim());
}

const problems = [];
const items = input.days.map((d) => {
  const text = drafts.get(d.day) || "";
  if (!text) problems.push(`day ${d.day}: no draft`);
  return { day: d.day, title: d.title, question: d.question, text };
});

const INVENTED = /\b(I remember when|when I was (a kid|young|a teenager)|my own (struggle|story|testimony)|years ago I|I once )/i;
const seenOpen = new Map();
const seenText = new Set();
let questionEndings = 0;
for (const item of items) {
  const words = item.text.split(/\s+/).filter(Boolean).length;
  if (item.text && (words < 70 || words > 200)) problems.push(`day ${item.day}: ${words} words`);
  if (INVENTED.test(item.text)) problems.push(`day ${item.day}: reads like an invented personal memory`);
  if (seenText.has(item.text)) problems.push(`day ${item.day}: identical to another day`);
  seenText.add(item.text);
  const open = item.text.split(/\s+/).slice(0, 3).join(" ").toLowerCase();
  if (open && seenOpen.has(open)) problems.push(`day ${item.day}: opens like day ${seenOpen.get(open)} ("${open}")`);
  seenOpen.set(open, item.day);
  if (/^what stands out to me/i.test(item.text)) problems.push(`day ${item.day}: opens with "What stands out to me"`);
  if (item.text.trimEnd().endsWith("?")) questionEndings += 1;
}
if (questionEndings > 12) problems.push(`${questionEndings} of ${items.length} end with a question`);

fs.writeFileSync(path.join(dir, `${slug}.json`), JSON.stringify({ devotionalId: input.devotionalId, title: input.title, items }, null, 2));
console.log(`${slug}: ${items.length} days, ${questionEndings} end with a question`);
for (const p of problems) console.log("  PROBLEM " + p);
if (problems.length) process.exitCode = 1;
