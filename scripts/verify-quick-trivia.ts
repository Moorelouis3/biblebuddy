/**
 * Bible Trivia, Quick Study style (2026-12-19): the rules in
 * lib/clueGame/quickStudy.ts. Offline.
 * Run: npx tsx scripts/verify-quick-trivia.ts
 */
import type { BankItem } from "../lib/clueGame/engine";
import {
  POWER_UP_IDS, ROUND_MS, cleanProgress, drawPowerUp, earnsPowerUp, earnsTime, isMilestone, journeyIndex,
  levelFrom, levelSize, addHeld, spendHeld, heldCount, orderPool, poolFor, starsFor, usable, wrongToRemove, xpFor,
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
check("journey: level 1 Genesis, level 66 Revelation, level 67 Genesis again", journeyIndex(1, 66) === 0 && journeyIndex(66, 66) === 65 && journeyIndex(67, 66) === 0);
check("milestones at 5, 10, 25, 50, 75, 100, then every 50", [5, 10, 25, 50, 75, 100, 150, 200].every(isMilestone) && ![3, 7, 30, 120].some(isMilestone));
check("+3s every third answer of a combo", earnsTime(3) && earnsTime(6) && !earnsTime(4) && !earnsTime(0));
check("a power-up every 5 right answers", earnsPowerUp(5) && earnsPowerUp(10) && !earnsPowerUp(4) && !earnsPowerUp(0));
check("stars: 0 / 1 / 2 / 3", starsFor(0, 5) === 0 && starsFor(3, 10) === 1 && starsFor(7, 9) === 2 && starsFor(13, 14) === 3);
check("stars: many right but careless is 2, not 3", starsFor(12, 20) === 1 && starsFor(12, 16) === 2);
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
check("pool keeps the level", poolFor(items, "beginner", "all").length === 10);
check("pool falls back to every level when too few", poolFor(items, "hard", "all").length === 12);
check("pool keeps the chapters", poolFor(items, "mixed", [1, 2]).every((q) => q.chapter <= 2));
const ordered = orderPool(items, ["e0", "e1"], rand);
check("questions seen lately come last", ordered.slice(-2).every((q) => q.id === "e0" || q.id === "e1") && ordered.length === items.length);
check("saved progress is cleaned", JSON.stringify(cleanProgress({ xp: -5, powerUps: { red_sea: 2, bogus: 4, grace: 40 }, seen: [1, "a"] })) === JSON.stringify({ xp: 0, best: 0, rounds: 0, powerUps: { red_sea: 2, grace: 9 }, seen: ["a"] }));
check("old list-shaped power-ups are dropped", JSON.stringify(cleanProgress({ powerUps: ["fire"] }).powerUps) === "{}");
check("a power-up is added and spent", (() => { const h = addHeld({}, "sling").held; return h.sling === 1 && spendHeld(h, "sling").sling === 0 && heldCount(h) === 1; })());
check("a full kind gives another kind", (() => { const r = addHeld({ sling: 9 }, "sling"); return r.got !== "sling" && r.got !== null && r.held.sling === 9; })());

if (failed) {
  console.log(`\n${failed} check(s) FAILED.`);
  process.exit(1);
}
console.log("\nAll checks passed.");
