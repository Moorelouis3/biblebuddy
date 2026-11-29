/**
 * The German study guides, from Louis's Notion translation to the app.
 *
 * Louis translated five of his study guides into German in Notion (Bible
 * Buddy Publishing, "… – Deutsche Ausgabe", one page per day). Each day was
 * copied into data/de/studies/<folder>/day-NN.md: the day's narrative only,
 * the same parts the English day shows (the reading box, reflection
 * questions, task and prayer are left out; the discussion stays English).
 *
 * This script turns those files into one JSON per study at
 * lib/i18n/content/studies/<devotional id>.de.json, which /api/study-de
 * serves to signed-in German readers. The English study, its day numbers
 * and everyone's progress are untouched: a German day is shown INSTEAD of the
 * English text of the same day of the same study.
 *
 *   node scripts/build-german-studies.mjs
 */

import fs from "node:fs";
import path from "node:path";

const STUDIES = {
  "beginning-of-everything": { id: "486cff66-b50e-488d-9330-3951589e6fa8", days: 21 },
  "wisdom-of-proverbs": { id: "c0ca300a-c0e9-47b8-84c5-99aca743a203", days: 31 },
  "tempting-of-jesus": { id: "86cc0f5e-5414-4691-8348-6a91c9354bde", days: 21 },
  "21-women-of-the-bible": { id: "0a6d6ab9-03a3-4ac6-8a72-44f24f3be254", days: 21 },
  "higher-hope": { id: "170cb29a-39fc-47b7-9083-db1664df04f6", days: 60 },
  "obedience-of-abraham": { id: "2c7641c1-0280-4847-b36e-e89004a58534", days: 30 },
  "sons-of-abraham": { id: "17f72207-8693-4577-ac3f-80ddd806c0da", days: 21 },
};

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const outDir = path.join(root, "lib/i18n/content/studies");
fs.mkdirSync(outDir, { recursive: true });

let problems = 0;
for (const [folder, { id, days }] of Object.entries(STUDIES)) {
  const dir = path.join(root, "data/de/studies", folder);
  if (!fs.existsSync(dir)) {
    console.log(`skip ${folder}: no folder yet`);
    continue;
  }
  const out = {};
  for (let n = 1; n <= days; n += 1) {
    const file = path.join(dir, `day-${String(n).padStart(2, "0")}.md`);
    if (!fs.existsSync(file)) {
      console.log(`  missing ${folder} day ${n}`);
      problems += 1;
      continue;
    }
    const raw = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n").trim();
    const match = raw.match(/^# (.+)\n+([\s\S]*)$/);
    if (!match) {
      console.log(`  no title line in ${folder} day ${n}`);
      problems += 1;
      continue;
    }
    const text = match[2].trim();
    // Section HEADINGS only: the narrative itself may say "answer the questions first".
    if (/<\/?(quote|b|i|page|mention)\b|^#{2,3} (Fragen zum Nachdenken|Reflexionsfragen|Heutiges Gebet|Heutige Aufgabe|Heutige Bibellesung)/m.test(text)) {
      console.log(`  leftover markup or section in ${folder} day ${n}`);
      problems += 1;
    }
    out[n] = { title: match[1].trim(), text };
  }
  fs.writeFileSync(path.join(outDir, `${id}.de.json`), JSON.stringify(out));
  console.log(`${folder}: ${Object.keys(out).length}/${days} days`);
}
if (problems) {
  console.log(`${problems} problem(s)`);
  process.exitCode = 1;
}
