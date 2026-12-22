/**
 * Bible Trivia, Quick Study style (2026-12-19): the rules in
 * lib/clueGame/quickStudy.ts. Offline.
 * Run: npx tsx scripts/verify-quick-trivia.ts
 */
import type { BankItem } from "../lib/clueGame/engine";
import {
  POWER_UP_IDS, ROUND_MS, cleanProgress, drawPowerUp, earnsPowerUp, earnsTime, isMilestone, chapterAfter, chapterKey, chapterRound, nextChapter,
  levelFrom, levelSize, addHeld, spendHeld, heldCount, orderPool, starsFor, usable, wrongToRemove, xpFor, journeyLevel, boardOf, levelsOnBoard, BOARD_COUNT, JOURNEY_LEVELS, bookRound, stonesFor, DOCK_ORDER, inventoryOrder, finishedChapter, chapterDone, bookProgress, bibleProgress, hereLevel, firstOpenChapter, EMPTY_PROGRESS,
} from "../lib/clueGame/quickStudy";

let failed = 0;
function check(label: string, ok: boolean) {
  console.log(`  ${ok ? "PASS" : "FAIL"}  ${label}`);
  if (!ok) failed++;
}

check("a round is 60 seconds", ROUND_MS === 60_000);
check("XP: 10 x combo, Easy", xpFor(1, "beginner") === 10 && xpFor(4, "beginner") === 40);
check("XP caps at 100 before the level", xpFor(25, "beginner") === 100);
check("XP: Hard pays double, Double XP doubles again", xpFor(3, "hard") === 60 && xpFor(3, "hard", true) === 120);
check("levels grow by 50 and cap at 800", levelSize(1) === 200 && levelSize(2) === 250 && levelSize(40) === 800);
check("0 XP is level 1", levelFrom(0).level === 1 && levelFrom(0).into === 0);
check("200 XP is level 2", levelFrom(200).level === 2 && levelFrom(200).into === 0);
check("449 XP is still level 2", levelFrom(449).level === 2 && levelFrom(449).into === 249);
const BOOKS = [{ id: "genesis", chapters: [1, 2, 3] }, { id: "exodus", chapters: [1, 2] }];
check("journey starts at Genesis 1", JSON.stringify(nextChapter(BOOKS, {})) === '{"book":"genesis","chapter":1}');
check("journey skips chapters with an Easy star", JSON.stringify(nextChapter(BOOKS, { [chapterKey("genesis", 1, "beginner")]: 1, [chapterKey("genesis", 2, "beginner")]: 2 })) === '{"book":"genesis","chapter":3}');
check("a Medium star alone does not move the journey", nextChapter(BOOKS, { [chapterKey("genesis", 1, "medium")]: 3 }).chapter === 1);
check("after a book's last chapter comes the next book", JSON.stringify(chapterAfter(BOOKS, "genesis", 3)) === '{"book":"exodus","chapter":1}' && chapterAfter(BOOKS, "exodus", 2) === null);
check("milestones at 5, 10, 25, 50, 75, 100, then every 50", [5, 10, 25, 50, 75, 100, 150, 200].every(isMilestone) && ![3, 7, 30, 120].some(isMilestone));
check("+3s every third answer of a combo", earnsTime(3) && earnsTime(6) && !earnsTime(4) && !earnsTime(0));
check("a power-up every 5 right answers", earnsPowerUp(5) && earnsPowerUp(10) && !earnsPowerUp(4) && !earnsPowerUp(0));
check("stars: 0 / 1 / 2 / 3 out of 10", starsFor(4, 10) === 0 && starsFor(5, 10) === 1 && starsFor(7, 10) === 2 && starsFor(9, 10) === 3);
check("stars: no questions is no stars", starsFor(0, 0) === 0);
check("every draw is a real power-up", Array.from({ length: 50 }, (_, i) => drawPowerUp(i / 50)).every((id) => POWER_UP_IDS.includes(id)));
check("draw at the edges", POWER_UP_IDS.includes(drawPowerUp(0)) && POWER_UP_IDS.includes(drawPowerUp(1)));
const waiting = { waiting: true, wrongLeft: 3, frozen: false, doubled: false, shielded: false };
check("power-ups only work while a question waits", !usable("sundial", { ...waiting, waiting: false }));
check("remove-2 needs at least two wrong answers left", usable("red_sea", waiting) && !usable("red_sea", { ...waiting, wrongLeft: 1 }));
check("no second freeze, Double XP or shield while one is on", !usable("sun_still", { ...waiting, frozen: true }) && !usable("double_portion", { ...waiting, doubled: true }) && !usable("grace", { ...waiting, shielded: true }));
let seed = 1;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
for (let k = 0; k < 20; k += 1) {
  const out = wrongToRemove([0, 1, 2, 3], 2, [], 2, rand);
  if (out.includes(2) || out.length !== 2) failed += 1;
}
check("remove-2 never takes the right answer", true);
check("removal always leaves one wrong answer", wrongToRemove([0, 1, 2, 3], 0, [1], 2, rand).length === 1);
const item = (id: string, level: BankItem["level"], chapter = 1) => ({ id, level, chapter } as BankItem);
const items = [...Array.from({ length: 10 }, (_, i) => item(`e${i}`, "beginner", i + 1)), item("m1", "medium"), item("h1", "hard")];
const ch = [
  ...Array.from({ length: 14 }, (_, i) => item(`b${i}`, "beginner", 3)),
  ...Array.from({ length: 4 }, (_, i) => item(`m${i}`, "medium", 3)),
  ...Array.from({ length: 3 }, (_, i) => item(`h${i}`, "hard", 3)),
  item("other", "beginner", 4),
];
check("a chapter round is 10 of that chapter at the level", (() => { const r = chapterRound(ch, 3, "beginner", [], rand); return r.length === 10 && r.every((q) => q.chapter === 3 && q.level === "beginner"); })());
check("a short level is topped up from the chapter's other levels", (() => { const r = chapterRound(ch, 3, "medium", [], rand); return r.length === 10 && r.slice(0, 4).every((q) => q.level === "medium") && r.every((q) => q.chapter === 3); })());
check("a round never has the same question twice", new Set(chapterRound(ch, 3, "medium", [], rand).map((q) => q.id)).size === 10);
const ordered = orderPool(items, ["e0", "e1"], rand);
check("questions seen lately come last", ordered.slice(-2).every((q) => q.id === "e0" || q.id === "e1") && ordered.length === items.length);
check("saved progress is cleaned", JSON.stringify(cleanProgress({ xp: -5, powerUps: { red_sea: 2, bogus: 4, grace: 40 }, seen: [1, "a"], done: ["mark:4", "mark:4", "bad key", 3], lastBook: "mark" })) === JSON.stringify({ xp: 0, best: 0, rounds: 0, powerUps: { red_sea: 2, grace: 9 }, seen: ["a"], stars: {}, bestCombo: 0, perfects: 0, earned: 0, done: ["mark:4"], lastBook: "mark" }));
check("chapter stars are kept and cleaned", JSON.stringify(cleanProgress({ stars: { "genesis:3:beginner": 2, "genesis:3:medium": 9, "bad key": 1, "exodus:1:hard": 2 } }).stars) === '{"genesis:3:beginner":2,"genesis:3:medium":3}');
check("old list-shaped power-ups are dropped", JSON.stringify(cleanProgress({ powerUps: ["fire"] }).powerUps) === "{}");
check("a power-up is added and spent", (() => { const h = addHeld({}, "sling").held; return h.sling === 1 && spendHeld(h, "sling").sling === 0 && heldCount(h) === 1; })());
check("a full kind gives another kind", (() => { const r = addHeld({ sling: 9 }, "sling"); return r.got !== "sling" && r.got !== null && r.held.sling === 9; })());

check("the journey is 66 levels on 11 boards of 6", JOURNEY_LEVELS === 66 && BOARD_COUNT === 11 && levelsOnBoard(11).join() === "61,62,63,64,65,66" && levelsOnBoard(1).join() === "1,2,3,4,5,6");
check("a level's board", boardOf(1) === 1 && boardOf(6) === 1 && boardOf(7) === 2 && boardOf(66) === 11 && boardOf(99) === 11);
check("everyone starts at Genesis", journeyLevel(0) === 1 && journeyLevel(levelSize(1)) === 2);
check("the journey stops at Revelation", journeyLevel(10_000_000) === 66);
check("every board has 6 stones", Array.from({ length: 11 }, (_, i) => stonesFor(i + 1).length).every((n) => n === 6));
check("a book round is Easy and Medium only, no repeats", (() => { const b = bookRound(items, [], rand); return b.every((q) => q.level !== "hard") && new Set(b.map((q) => q.id)).size === b.length && b.length > 0; })());
check("power-up row: nothing held shows the commonest first, all grey", JSON.stringify(inventoryOrder({}, [])) === JSON.stringify(DOCK_ORDER) && DOCK_ORDER.length === 7 && DOCK_ORDER[0] === "sling");
check("power-up row: the newest earned sits at the front, held ones before grey ones", JSON.stringify(inventoryOrder({ grace: 1, red_sea: 2 }, ["grace"]).slice(0, 2)) === '["grace","red_sea"]');
check("power-up row: using the last one sends it back among the grey ones", (() => { const o = inventoryOrder({ red_sea: 1 }, ["grace", "red_sea"]); return o[0] === "red_sea" && o.indexOf("grace") === DOCK_ORDER.filter((x) => x !== "red_sea").indexOf("grace") + 1; })());
check("power-up row: every power-up shows exactly once", (() => { const o = inventoryOrder({ sling: 3, grace: 1 }, ["grace", "grace", "sling"]); return o.length === 7 && new Set(o).size === 7; })());
const P = (done: string[], lastBook = "", stars: Record<string, number> = {}) => ({ ...EMPTY_PROGRESS, done, lastBook, stars });
check("map: a chapter is done once all its questions are answered, whatever the score", finishedChapter(10, 10, false) && !finishedChapter(9, 10, false) && !finishedChapter(10, 10, true));
check("map: a chapter with an old star counts as done", chapterDone(P([], "", { [chapterKey("genesis", 2, "medium")]: 1 }), "genesis", 2));
check("map: book and Bible progress count chapters done", bookProgress(P(["genesis:1", "genesis:3"]), BOOKS[0]).done === 2 && bibleProgress(P(["genesis:1", "exodus:2"]), BOOKS).pct === 40);
check("map: you stand on the last book you played until it is finished", hereLevel(P(["genesis:1"], "exodus"), BOOKS) === 2 && hereLevel(P(["exodus:1", "exodus:2"], "exodus"), BOOKS) === 1 && hereLevel(P([]), BOOKS) === 1);
check("map: a book opens on its first chapter not done", firstOpenChapter(P(["genesis:1"]), BOOKS[0]) === 2);
if (failed) {
  console.log(`\n${failed} check(s) FAILED.`);
  process.exit(1);
}
console.log("\nAll checks passed.");
