/**
 * Live-study discussions: per-day threads, the author reflections, and the
 * AI-reply plumbing (offline; no network, no database).
 *
 *   npx tsx scripts/verify-devotional-discussion.ts
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import { discussionSlug, usesPerDayDiscussion } from "../lib/devotionalDiscussion";
import { COMMUNITY_EVENTS, isCommunityEventDayUnlocked } from "../lib/communityEvents";
import { reflectionCommentId } from "../lib/authorReflections";
import { looksSensitive, parseDevotionalDay } from "../lib/commentReplies/devotionalAi";

let failures = 0;
function check(name: string, fn: () => void) {
  try {
    fn();
    console.log(`  ok  ${name}`);
  } catch (error) {
    failures += 1;
    console.log(`  FAIL ${name}\n       ${(error as Error).message}`);
  }
}

const ABRAHAM = "2c7641c1-0280-4847-b36e-e89004a58534";
const SONS = "17f72207-8693-4577-ac3f-80ddd806c0da";
const PROVERBS = "c0ca300a-c0e9-47b8-84c5-99aca743a203";
const BEGINNING = "486cff66-b50e-488d-9330-3951589e6fa8";

check("Abraham Day 1 and Day 2 read the same chapter but get different threads (the Amber Wright bug)", () => {
  const day1 = discussionSlug(ABRAHAM, 1, "Genesis", 9);
  const day2 = discussionSlug(ABRAHAM, 2, "Genesis", 9);
  assert.notEqual(day1, day2);
  assert.ok(day1.includes(ABRAHAM) && day1.endsWith("-day-1"));
});

check("every day of Abraham has its own thread, even where seven chapters are shared", () => {
  const shared: Array<[number, number]> = [[1, 2], [4, 5], [4, 6], [7, 8], [7, 9], [15, 16], [17, 18], [17, 19], [21, 22], [25, 29]];
  for (const [a, b] of shared) assert.notEqual(discussionSlug(ABRAHAM, a, "Genesis", 11), discussionSlug(ABRAHAM, b, "Genesis", 11));
  const all = new Set(Array.from({ length: 30 }, (_, i) => discussionSlug(ABRAHAM, i + 1, "Genesis", 9)));
  assert.equal(all.size, 30);
});

check("two different studies never share a thread, even on the same day number and chapter", () => {
  assert.notEqual(discussionSlug(ABRAHAM, 1, "Genesis", 25), discussionSlug(SONS, 1, "Genesis", 25));
});

check("a day's thread never equals the Bible chapter page's own thread (chapter comments stay on the chapter)", () => {
  assert.notEqual(discussionSlug(ABRAHAM, 1, "Genesis", 9), "bible-chapter-genesis-9");
});

check("studies that already ran keep their threads, so no existing comment is hidden", () => {
  assert.equal(usesPerDayDiscussion(PROVERBS), false);
  assert.equal(usesPerDayDiscussion(BEGINNING), false);
  assert.equal(discussionSlug(PROVERBS, 3, "Proverbs", 3), "bible-chapter-proverbs-3");
  assert.equal(discussionSlug(undefined, 1, "Genesis", 9), "bible-chapter-genesis-9");
});

check("every community event except the two legacy ones is per day, now and in future", () => {
  for (const event of COMMUNITY_EVENTS) {
    if (event.devotionalId === PROVERBS || event.devotionalId === BEGINNING) continue;
    assert.equal(usesPerDayDiscussion(event.devotionalId), true, event.slug);
  }
});

check("the AI replier recognises a per-day thread and nothing else", () => {
  const slug = discussionSlug(ABRAHAM, 2, "Genesis", 9);
  assert.deepEqual(parseDevotionalDay(slug), { devotionalId: ABRAHAM, day: 2 });
  assert.equal(parseDevotionalDay("bible-chapter-genesis-9"), null);
  assert.equal(parseDevotionalDay("/blog/who-created-god"), null);
});

check("comments about self-harm or abuse are never answered automatically", () => {
  assert.equal(looksSensitive("I don't want to live, I want to die"), true);
  assert.equal(looksSensitive("I was abused as a child and I still wonder where God was"), true);
  assert.equal(looksSensitive("When something gets washed away I expect God to walk with me"), false);
});

const seed = JSON.parse(fs.readFileSync("data/author-reflections/obedience-of-abraham.json", "utf8")) as {
  devotionalId: string;
  items: Array<{ day: number; question: string; text: string }>;
};
const input = JSON.parse(fs.readFileSync("data/author-reflections/obedience-of-abraham.input.json", "utf8")) as {
  days: Array<{ day: number; question: string }>;
};

check("all 30 Abraham reflections exist, one per day, each with its own question", () => {
  assert.equal(seed.devotionalId, ABRAHAM);
  assert.equal(seed.items.length, 30);
  seed.items.forEach((item, index) => {
    assert.equal(item.day, index + 1);
    assert.equal(item.question, input.days[index].question);
    assert.ok(item.text.trim().length > 300, `day ${item.day} is too short`);
  });
});

check("no two reflections are the same, and none opens like another", () => {
  assert.equal(new Set(seed.items.map((i) => i.text)).size, 30);
  const openings = seed.items.map((i) => i.text.split(/\s+/).slice(0, 3).join(" ").toLowerCase());
  assert.equal(new Set(openings).size, 30);
});

check("reflections are 80 to 160 words, with at most a few ending in a question", () => {
  for (const item of seed.items) {
    const words = item.text.split(/\s+/).filter(Boolean).length;
    assert.ok(words >= 80 && words <= 160, `day ${item.day}: ${words} words`);
  }
  assert.ok(seed.items.filter((i) => i.text.trimEnd().endsWith("?")).length <= 8);
});

check("a comment id is the same every time for the same day and different for every day (publishing exactly once)", () => {
  assert.equal(reflectionCommentId(ABRAHAM, 4), reflectionCommentId(ABRAHAM, 4));
  const ids = new Set(Array.from({ length: 30 }, (_, i) => reflectionCommentId(ABRAHAM, i + 1)));
  assert.equal(ids.size, 30);
  assert.notEqual(reflectionCommentId(ABRAHAM, 1), reflectionCommentId(SONS, 1));
  assert.match(reflectionCommentId(ABRAHAM, 1), /^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
});

check("future days stay unpublished: before the start nothing is open, then one new day at a time", () => {
  const event = COMMUNITY_EVENTS.find((e) => e.devotionalId === ABRAHAM)!;
  const open = (iso: string) => Array.from({ length: 30 }, (_, i) => i + 1).filter((d) => isCommunityEventDayUnlocked(event, d, new Date(iso)));
  assert.deepEqual(open("2026-11-30T12:00:00Z"), []);
  assert.deepEqual(open("2026-12-01T12:00:00Z"), [1]);
  assert.deepEqual(open("2026-12-03T12:00:00Z"), [1, 2, 3]);
});

console.log(failures ? `\n${failures} FAILED\n` : "\nALL PASS\n");
process.exit(failures ? 1 : 0);
