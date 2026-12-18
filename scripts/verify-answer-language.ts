/**
 * Lil Louis answers in the language of the latest message, English by default
 * (2026-12-18). Offline: checks lib/answerLanguage.ts only.
 * Run: npx tsx scripts/verify-answer-language.ts
 */
import { answerLanguageFor } from "../lib/answerLanguage";

let failed = 0;
function check(label: string, ok: boolean) {
  console.log(`  ${ok ? "PASS" : "FAIL"}  ${label}`);
  if (!ok) failed++;
}

check("English question -> English", answerLanguageFor("Quick test: what is John 3:16 about? One sentence.", undefined) === "en");
check("English question in the German app -> English", answerLanguageFor("What does Genesis 1 mean?", "de") === "en");
check("German question -> German", answerLanguageFor("Was bedeutet Johannes 3,16?", undefined) === "de");
check("German question in the English app -> German", answerLanguageFor("Kannst du mir das Kapitel erklären?", "en") === "de");
check("umlaut alone tips a short message to German", answerLanguageFor("Grüße", undefined) === "de");
check("no clue, German app -> German", answerLanguageFor("Johannes 3,16", "de") === "de");
check("no clue, no app language -> English", answerLanguageFor("John 3:16", undefined) === "en");
check("empty message -> English", answerLanguageFor("", undefined) === "en");

if (failed) {
  console.log(`\n${failed} check(s) FAILED.`);
  process.exit(1);
}
console.log("\nAll checks passed.");
