/**
 * Notification phrases in German: the stored English phrases seen on the live
 * database on 2026-11-28 come out in German, names and titles untouched, and
 * English readers get exactly what was stored.
 *
 *   npm run verify:notification-text
 */
import assert from "node:assert/strict";
import { localizeNotificationText as de } from "../lib/i18n/notificationText";

let passed = 0;
function ok(name: string, fn: () => void) {
  fn();
  passed += 1;
  console.log(`ok - ${name}`);
}

const STORED = [
  "replied to your comment",
  "replied to your post",
  "liked your post ❤️",
  "sent you a new message: What happen in June?",
  "Louis challenged you to Bible Trivia! Beat 120 points.",
  "Day 12 is ready: The Golden Calf",
  "Your 41-day streak is on the line! Day 33 - The Golden Calf (Exodus 32-34) is ready. 🔥",
  "posted Day 21 of The Beginning of Everything: What stood out to you?",
  "Bug fixed - Games: the board now loads",
];

ok("English readers get the stored phrase unchanged", () => {
  for (const text of STORED) assert.equal(de(text, "en"), text);
});

ok("every stored phrase has a German version", () => {
  for (const text of STORED) assert.notEqual(de(text, "de"), text, text);
});

ok("what people typed and titles stay as written", () => {
  assert.equal(de("sent you a new message: What happen in June?", "de"), "hat dir eine Nachricht geschickt: What happen in June?");
  assert.equal(de("Day 12 is ready: The Golden Calf", "de"), "Tag 12 ist bereit: The Golden Calf");
  assert.equal(
    de("Your 41-day streak is on the line! Day 33 - The Golden Calf (Exodus 32-34) is ready. 🔥", "de"),
    "Deine Serie von 41 Tagen steht auf dem Spiel! Tag 33 – The Golden Calf (Exodus 32-34) ist bereit. 🔥",
  );
  assert.equal(de("Louis challenged you to Bible Trivia! Beat 120 points.", "de"), "Louis fordert dich zum Bibelquiz heraus! Schlag 120 Punkte.");
});

ok("an unknown phrase is left alone rather than guessed", () => {
  assert.equal(de("did something new", "de"), "did something new");
  assert.equal(de("", "de"), "");
});

console.log(`${passed} checks passed`);
