/**
 * German Bible notes: every chapter written so far is checked against its
 * English notes and against the Luther 1912 text it is meant to sit on.
 *
 * For each public/study-notes-de/<book>/<chapter>.json:
 * - same sections as the English (same verse ranges, same order);
 * - same number of notes per section as the English;
 * - every note's heading is found word for word in the Luther text of the
 *   chapter, so the reader can underline it (the same matcher the reader uses);
 * - no English left in a heading, no King James words in a heading.
 *
 *   npx tsx scripts/verify-german-notes.ts            all chapters written
 *   npx tsx scripts/verify-german-notes.ts john       one book
 *   npx tsx scripts/verify-german-notes.ts john 3     one chapter
 *
 * Needs public/study-notes (English), built by scripts/generate-study-notes-static.ts.
 */

import fs from "node:fs";
import path from "node:path";
import { deriveInsightCards } from "../lib/insightCards";
import type { BibleReaderStudySection } from "../lib/bibleReaderStudyNotes";

const root = process.cwd();
const deRoot = path.join(root, "public/study-notes-de");
const enRoot = path.join(root, "public/study-notes");
const lutRoot = path.join(root, "public/luther1912");
const [onlyBook, onlyChapter] = process.argv.slice(2);

const KJV_WORDS = /\b(thee|thou|thy|thine|ye|hath|doth|unto|shalt|saith|begat)\b/i;

let chapters = 0;
let notes = 0;
let placed = 0;
const problems: string[] = [];

if (!fs.existsSync(deRoot)) {
  console.log("no German notes yet");
  process.exit(0);
}

for (const book of fs.readdirSync(deRoot).sort()) {
  if (onlyBook && book !== onlyBook) continue;
  for (const file of fs.readdirSync(path.join(deRoot, book)).sort((a, b) => parseInt(a) - parseInt(b))) {
    const chapter = parseInt(file);
    if (onlyChapter && chapter !== Number(onlyChapter)) continue;
    const where = `${book} ${chapter}`;
    chapters += 1;
    let de: { sections: BibleReaderStudySection[] };
    try {
      de = JSON.parse(fs.readFileSync(path.join(deRoot, book, file), "utf8"));
    } catch (error) {
      problems.push(`${where}: not valid JSON (${(error as Error).message})`);
      continue;
    }
    const enFile = path.join(enRoot, book, file);
    const lutFile = path.join(lutRoot, book, file);
    if (!fs.existsSync(enFile) || !fs.existsSync(lutFile)) {
      problems.push(`${where}: no English notes or no Luther text to compare with`);
      continue;
    }
    const en: { sections: BibleReaderStudySection[] } = JSON.parse(fs.readFileSync(enFile, "utf8"));
    const verses: Array<{ number: number; text: string }> = JSON.parse(fs.readFileSync(lutFile, "utf8"));

    if (de.sections.length !== en.sections.length) {
      problems.push(`${where}: ${de.sections.length} sections, English has ${en.sections.length}`);
    }
    de.sections.forEach((section, index) => {
      const english = en.sections[index];
      if (!english) return;
      if (section.startVerse !== english.startVerse || section.endVerse !== english.endVerse || section.chapter !== english.chapter) {
        problems.push(`${where}: section ${index + 1} covers ${section.startVerse}-${section.endVerse}, English ${english.startVerse}-${english.endVerse}`);
      }
      const count = (s: BibleReaderStudySection) => s.categories.find((c) => c.id === "key-phrases")?.content.length ?? 0;
      if (count(section) !== count(english)) {
        problems.push(`${where}: section ${index + 1} has ${count(section)} notes, English ${count(english)}`);
      }
    });

    // Placement: the same matcher the reader uses. Like the reader, a heading
    // may land anywhere in the chapter (its own section's verses are tried
    // first); a few English notes sit in the section before the verse they
    // explain, and the German follows the English.
    for (const section of de.sections) {
      for (const phrase of deriveInsightCards([section], verses)) {
        notes += 1;
        const verse = verses.find((v) => v.number === phrase.verse);
        const found = verse && verse.text.replace(/\s+/g, " ").includes(phrase.underline);
        if (found && phrase.underline.length >= Math.min(phrase.noteTitle.length, 6) * 0.5) placed += 1;
        else problems.push(`${where}: heading not found in the Luther chapter: "${phrase.noteTitle}"`);
        if (KJV_WORDS.test(phrase.noteTitle)) problems.push(`${where}: English in heading: "${phrase.noteTitle}"`);
      }
    }
  }
}

console.log(`${chapters} chapters, ${notes} notes, ${placed} on the Luther text`);
for (const problem of problems.slice(0, 80)) console.log("  " + problem);
if (problems.length > 80) console.log(`  … and ${problems.length - 80} more`);
if (problems.length) process.exitCode = 1;
