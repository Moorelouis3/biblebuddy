/**
 * Bible Memory: the promises the three games make, checked offline.
 *
 *   npm run verify:memory
 *
 * No database and no network. It plays real King James verses out of
 * public/kjv through lib/bibleMemoryGames.ts with a seeded shuffle, so a
 * failure is repeatable.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  MAX_LEVEL,
  ORDER_MAX_WORDS,
  LEARN_LENGTH,
  TEST_LENGTH,
  buildLearnSession,
  buildTestSession,
  isKnown,
  WELL_KNOWN_REFERENCES,
  answerPoints,
  buildFadeQuestion,
  buildFillQuestion,
  buildLettersQuestion,
  firstLetter,
  isFadePickCorrect,
  medalFor,
  sessionStars,
  buildOrderQuestion,
  buildReferenceQuestion,
  canonicalBookName,
  displayWord,
  formatReference,
  isFillChoiceCorrect,
  isOrderCorrect,
  nextLevel,
  normalizeWord,
  orderForPractice,
  summariseSession,
  tokenize,
  type MemoryVerse,
} from "../lib/bibleMemoryGames";
import { BIBLE_BOOKS, getBookTotalChapters } from "../lib/bibleBookChapters";

let passed = 0;
function check(label: string, fn: () => void) {
  fn();
  passed += 1;
  console.log(`ok ${label}`);
}

function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

const root = path.resolve(__dirname, "..");
function kjv(book: string, chapter: number): Array<{ number: number; text: string }> {
  const slug = book.toLowerCase().replace(/\s+/g, "-");
  return JSON.parse(fs.readFileSync(path.join(root, "public", "kjv", slug, `${chapter}.json`), "utf8"));
}

let nextId = 0;
function verse(book: string, chapter: number, number: number, extra: Partial<MemoryVerse> = {}): MemoryVerse {
  const row = kjv(book, chapter).find((entry) => entry.number === number);
  assert.ok(row, `${book} ${chapter}:${number} exists in public/kjv`);
  nextId += 1;
  return {
    id: `verse-${nextId}`,
    book,
    chapter,
    verse: number,
    verse_end: null,
    translation: "KJV",
    verse_text: row.text,
    level: 0,
    correct_count: 0,
    mistake_count: 0,
    last_practised_at: null,
    known_at: null,
    created_at: "2026-11-12T00:00:00.000Z",
    ...extra,
  };
}

const NOW = new Date("2026-11-12T12:00:00.000Z");
const daysAgo = (days: number) => new Date(NOW.getTime() - days * 86_400_000).toISOString();

// A spread of shapes: very short, very long, repeated words, heavy punctuation.
const SAMPLE: Array<[string, number, number]> = [
  ["John", 11, 35], // "Jesus wept."
  ["John", 3, 16],
  ["Psalms", 23, 1],
  ["Genesis", 1, 1],
  ["Esther", 8, 9], // the longest verse in the Bible
  ["Psalms", 136, 1],
  ["Ecclesiastes", 1, 2], // "vanity" five times
  ["Romans", 8, 28],
  ["1 Thessalonians", 5, 17], // "Pray without ceasing."
  ["Isaiah", 6, 3], // "Holy, holy, holy"
  ["Philippians", 4, 13],
  ["Proverbs", 3, 5],
];
const verses = SAMPLE.map(([book, chapter, number]) => verse(book, chapter, number));

check("book names: reader slugs and Daily Verse names land on one spelling", () => {
  assert.equal(canonicalBookName("genesis"), "Genesis");
  assert.equal(canonicalBookName("1 samuel"), "1 Samuel");
  assert.equal(canonicalBookName("song-of-solomon"), "Song of Solomon");
  assert.equal(canonicalBookName("Psalm"), "Psalms");
  for (const book of BIBLE_BOOKS) assert.equal(canonicalBookName(book.toLowerCase()), book);
});

check("references: a single verse and a Daily Verse range", () => {
  assert.equal(formatReference({ book: "John", chapter: 3, verse: 16, verse_end: null }), "John 3:16");
  assert.equal(formatReference({ book: "Psalms", chapter: 23, verse: 1, verse_end: 3 }), "Psalms 23:1-3");
});

check("tokens: every one carries letters, and line breaks inside a verse vanish", () => {
  for (const item of verses) {
    const tokens = tokenize(item.verse_text);
    assert.ok(tokens.length >= 2, `${formatReference(item)} has words`);
    for (const token of tokens) assert.ok(normalizeWord(token), `"${token}" has letters`);
    assert.ok(!tokens.join(" ").includes("\n"));
  }
});

check("fill in the blank: exactly one valid choice, four distinct choices, never a word from the verse", () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    const rng = seeded(seed);
    for (const item of verses) {
      for (const level of [0, 1, 2, 3]) {
        const question = buildFillQuestion({ ...item, level }, verses.filter((other) => other.id !== item.id), rng);
        const inVerse = new Set(question.tokens.map(normalizeWord));
        assert.ok(question.blanks.length >= 1);
        assert.ok(question.blanks.length <= Math.min(3, level + 1), "more missing words only as the level rises");
        assert.ok(question.blanks.length < question.tokens.length, "the whole verse is never blank");
        for (const blank of question.blanks) {
          assert.equal(blank.choices.length, 4);
          assert.equal(new Set(blank.choices.map(normalizeWord)).size, 4, "no two choices are the same word");
          assert.equal(blank.choices.filter((choice) => isFillChoiceCorrect(blank, choice)).length, 1);
          assert.equal(normalizeWord(question.tokens[blank.index]), normalizeWord(blank.answer));
          for (const choice of blank.choices) {
            if (!isFillChoiceCorrect(blank, choice)) assert.ok(!inVerse.has(normalizeWord(choice)));
          }
          const capitals = blank.choices.map((choice) => /^[A-Z]/.test(choice));
          assert.ok(capitals.every((value) => value === capitals[0]), "a capital letter never singles out the answer");
        }
      }
    }
  }
});

check("fill in the blank: a blanked word appears once in its verse when the verse allows it", () => {
  const question = buildFillQuestion({ ...verse("John", 3, 16), level: 3 }, [], seeded(7));
  for (const blank of question.blanks) {
    const word = normalizeWord(blank.answer);
    assert.equal(question.tokens.filter((token) => normalizeWord(token) === word).length, 1);
  }
});

check("word order: long verses come in sections, the bank is the right words, and it starts out of order", () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    const rng = seeded(seed);
    for (const item of verses) {
      const question = buildOrderQuestion(item, rng);
      assert.ok(question.words.length >= 1 && question.words.length <= ORDER_MAX_WORDS);
      assert.deepEqual(
        question.bank.map((tile) => normalizeWord(tile.word)).sort(),
        question.words.map(normalizeWord).sort(),
      );
      assert.equal(new Set(question.bank.map((tile) => tile.id)).size, question.bank.length);
      const whole = [question.before, question.answerText, question.after].filter(Boolean).join(" ");
      assert.equal(whole, tokenize(item.verse_text).join(" "), "before + part + after is the whole verse");
      const distinct = new Set(question.words.map(normalizeWord)).size;
      if (distinct > 1) assert.ok(!isOrderCorrect(question.bank.map((tile) => tile.word), question.words));
    }
  }
});

check("word order: repeated words, capitals and punctuation are never a wrong answer", () => {
  const holy = buildOrderQuestion(verse("Isaiah", 6, 3), seeded(3));
  assert.ok(isOrderCorrect(holy.words, holy.words));
  // Swap two identical words: still the same verse.
  const firstHoly = holy.words.findIndex((word) => normalizeWord(word) === "holy");
  const secondHoly = holy.words.findIndex((word, index) => index > firstHoly && normalizeWord(word) === "holy");
  if (firstHoly >= 0 && secondHoly >= 0) {
    const swapped = holy.words.slice();
    [swapped[firstHoly], swapped[secondHoly]] = [swapped[secondHoly], swapped[firstHoly]];
    assert.ok(isOrderCorrect(swapped, holy.words));
  }
  assert.ok(isOrderCorrect(["jesus", "WEPT"], ["Jesus", "wept"]));
  assert.ok(!isOrderCorrect(["wept", "Jesus"], ["Jesus", "wept"]));
  assert.ok(!isOrderCorrect(["Jesus"], ["Jesus", "wept"]));
});

check("match the reference: four real, distinct options, one right, none from the same chapter", () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    const rng = seeded(seed);
    for (const item of verses) {
      for (const others of [[], verses.filter((other) => other.id !== item.id)]) {
        const question = buildReferenceQuestion(item, others, rng);
        assert.equal(question.options.length, 4);
        assert.equal(new Set(question.options).size, 4);
        assert.equal(question.options.filter((option) => option === question.answer).length, 1);
        for (const option of question.options) {
          if (option !== question.answer) assert.ok(!option.startsWith(`${item.book} ${item.chapter}:`));
        }
      }
    }
  }
});

check("match the reference: every spare reference is a real verse in public/kjv", () => {
  assert.ok(WELL_KNOWN_REFERENCES.length >= 20);
  for (const reference of WELL_KNOWN_REFERENCES) {
    const match = reference.match(/^(.+) (\d+):(\d+)$/);
    assert.ok(match, reference);
    const [, book, chapter, number] = match;
    assert.ok(BIBLE_BOOKS.includes(book), `${book} is a book`);
    assert.ok(Number(chapter) <= getBookTotalChapters(book));
    assert.ok(kjv(book, Number(chapter)).some((entry) => entry.number === Number(number)), reference);
  }
});

check("learning is one verse: ten steps, all on that verse, read first and said from memory last", () => {
  for (let seed = 1; seed <= 100; seed += 1) {
    for (const target of verses) {
      const others = verses.filter((other) => other.id !== target.id);
      const steps = buildLearnSession(target, others, seeded(seed));
      assert.equal(steps.length, LEARN_LENGTH);
      assert.ok(steps.every((step) => step.verseId === target.id), "no other verse is ever asked");
      assert.equal(steps[0].type, "read");
      assert.equal(steps[steps.length - 1].type, "recite");
      assert.equal(new Set(steps.map((step) => step.type)).size, 7, "all seven kinds of step turn up");
    }
  }
  // It gets harder as it goes: more blanks, then more of the verse faded.
  const steps = buildLearnSession(verses[1], [], seeded(3));
  const fills = steps.filter((step) => step.type === "fill");
  assert.ok(fills[0].type === "fill" && fills[1].type === "fill" && fills[0].blanks.length < fills[1].blanks.length);
  const fades = steps.filter((step) => step.type === "fade").map((step) => (step.type === "fade" ? step.hidden.length : 0));
  assert.ok(fades[0] <= fades[1] && fades[1] <= fades[2], fades.join(" "));
  // One saved verse is enough to learn it.
  assert.equal(buildLearnSession(verses[0], [], seeded(1)).length, LEARN_LENGTH);
});

check("the test is ten questions over known verses only, and a verse never meets one game twice in a row", () => {
  const stamp = "2026-11-20T00:00:00.000Z";
  const known = verses.slice(0, 4).map((item) => ({ ...item, known_at: stamp }));
  const learning = verses.slice(4);
  const everything = [...known, ...learning];
  const knownIds = new Set(known.map((item) => item.id));
  for (let seed = 1; seed <= 100; seed += 1) {
    // Handed every verse by mistake, it still only asks the known ones.
    const test = buildTestSession(everything, everything, NOW, seeded(seed));
    assert.equal(test.length, TEST_LENGTH);
    assert.ok(test.every((question) => knownIds.has(question.verseId)), "a verse still being learned is never tested");
    assert.ok(test.every((question) => question.type !== "read" && question.type !== "recite"));
    for (const item of known) {
      const games: string[] = test.filter((question) => question.verseId === item.id).map((question) => question.type);
      assert.equal(new Set(games).size, games.length, `${games.join(",")}`);
    }
    for (const count of [1, 2, 3, 5, 12]) {
      const some = verses.slice(0, count).map((item) => ({ ...item, known_at: stamp }));
      const run = buildTestSession(some, verses, NOW, seeded(seed));
      assert.equal(run.length, TEST_LENGTH);
      assert.equal(new Set(run.map((question) => question.verseId)).size, Math.min(count, TEST_LENGTH));
    }
  }
  assert.deepEqual(buildTestSession(learning, everything, NOW), [], "nothing known, nothing to test");
});

check("review: shaky and overdue verses come first, rested ones last", () => {
  const fresh = verse("John", 3, 16);
  const failed = verse("Romans", 8, 28, { level: 0, last_practised_at: daysAgo(0.01) });
  const dueSoon = verse("Psalms", 23, 1, { level: 1, last_practised_at: daysAgo(2) });
  const resting = verse("Genesis", 1, 1, { level: 3, last_practised_at: daysAgo(1) });
  const overdue = verse("Proverbs", 3, 5, { level: 3, last_practised_at: daysAgo(8) });
  const order = orderForPractice([resting, overdue, dueSoon, failed, fresh], NOW).map((item) => item.id);
  assert.equal(order[order.length - 1], resting.id);
  assert.ok(order.indexOf(failed.id) < order.indexOf(dueSoon.id));
  assert.ok(order.indexOf(dueSoon.id) < order.indexOf(overdue.id));
  assert.ok(order.indexOf(overdue.id) < order.indexOf(resting.id));
});

check("known is the reader's own word: only the I know it button writes it", () => {
  assert.equal(isKnown({ known_at: null }), false);
  assert.equal(isKnown({ known_at: "2026-11-26T08:00:00.000Z" }), true);
  const read = (file: string) => fs.readFileSync(path.join(root, file), "utf8");
  // The rules never decide it, and a practice score never writes it.
  assert.ok(!/known_at\s*[:=](?!\s*string)/.test(read("lib/bibleMemoryGames.ts")));
  const saving = read("lib/bibleMemory.ts");
  assert.equal(saving.split("known_at: known ?").length, 2, "one place writes known_at");
  assert.ok(!/MemoryProgressPatch[^;]*known_at/.test(saving), "saving progress cannot mark a verse known");
  assert.ok(read("components/memory/MemoryPractice.tsx").includes("setMemoryVerseKnown(userId, focus.id, true)"));
  assert.ok(read("supabase/migrations/20261126_memory_verses_known.sql").includes("known_at"));
});

check("levels: up one after a clean session, down one after a mistake, never outside 0 to 3", () => {
  assert.equal(nextLevel(0, false), 1);
  assert.equal(nextLevel(0, true), 0);
  assert.equal(nextLevel(2, true), 1);
  assert.equal(nextLevel(MAX_LEVEL, false), MAX_LEVEL);
  const [a, b, c] = [verse("John", 3, 16, { level: 1 }), verse("Romans", 8, 28, { level: 1 }), verse("Genesis", 1, 1)];
  const outcomes = summariseSession([a, b, c], [
    { verseId: a.id, correct: true },
    { verseId: a.id, correct: true },
    { verseId: b.id, correct: true },
    { verseId: b.id, correct: false },
  ]);
  assert.deepEqual(outcomes, [
    { verseId: a.id, correct: 2, mistakes: 0, level: 2 },
    { verseId: b.id, correct: 1, mistakes: 1, level: 0 },
  ]);
});

check("points: one capped action, registered everywhere it has to be", () => {
  const read = (file: string) => fs.readFileSync(path.join(root, file), "utf8");
  assert.ok(read("lib/actionTypes.ts").includes('"bible_memory_session_completed"'));
  assert.match(read("lib/levelSystem.ts"), /bible_memory_session_completed: \d+/);
  assert.match(read("lib/pointsEngine.ts"), /bible_memory_session_completed: 2,/);
  assert.ok(read("supabase/migrations/20261112_memory_verses.sql").includes("bible_memory_session_completed"));
});

check("first letters: every needed letter has a key, and there are spare keys", () => {
  for (let seed = 1; seed <= 40; seed += 1) {
    for (const v of verses) {
      const q = buildLettersQuestion(v, seeded(seed));
      assert.ok(q.tokens.length >= 1 && q.tokens.length <= 14);
      for (const token of q.tokens) assert.ok(q.keys.includes(firstLetter(token)), `${q.reference} needs ${firstLetter(token)}`);
      assert.ok(q.keys.length >= new Set(q.tokens.map(firstLetter)).size + 3);
      assert.equal(new Set(q.keys).size, q.keys.length);
    }
  }
});

check("fading verse: the hidden words in order are always right, and the two decoys are not in the verse", () => {
  for (let seed = 1; seed <= 40; seed += 1) {
    for (const v of verses) {
      const others = verses.filter((o) => o.id !== v.id);
      const q = buildFadeQuestion(v, others, seeded(seed));
      assert.ok(q.hidden.length >= 1);
      q.hidden.forEach((index, gap) => assert.ok(isFadePickCorrect(q, gap, q.tokens[index])));
      const hiddenWords = new Set(q.hidden.map((index) => normalizeWord(q.tokens[index])));
      const decoys = q.bank.filter((tile) => !hiddenWords.has(normalizeWord(tile.word)));
      assert.equal(decoys.length, 2, q.reference);
      const inVerse = new Set(q.tokens.map(normalizeWord));
      for (const d of decoys) assert.ok(!inVerse.has(normalizeWord(d.word)), `decoy ${d.word} is in ${q.reference}`);
    }
  }
});

check("fading verse: more fades as the verse is better known", () => {
  const long = verses.reduce((a, b) => (tokenize(a.verse_text).length >= tokenize(b.verse_text).length ? a : b));
  const at = (level: number) => buildFadeQuestion({ ...long, level }, [], seeded(7)).hidden.length;
  assert.ok(at(0) <= at(1) && at(1) <= at(2), `${at(0)} ${at(1)} ${at(2)}`);
});

check("medals and points", () => {
  assert.deepEqual([0, 1, 2, 3].map(medalFor), [null, "Bronze", "Silver", "Gold"]);
  assert.equal(answerPoints("fill", 2, 1), 1000);
  assert.equal(answerPoints("fill", 60, 1), 500);
  assert.equal(answerPoints("order", 10, 3), 1500);
  assert.equal(answerPoints("letters", 5, 5), 2000);
  assert.deepEqual([sessionStars(5, 5), sessionStars(3, 5), sessionStars(2, 5), sessionStars(1, 5)], [3, 2, 1, 0]);
});

// Luther 1912 (2026-11-28): German verses keep their umlauts and ß through
// every game, and nothing English leaks into their choices.
function luther(book: string, chapter: number, number: number): MemoryVerse {
  const slug = book.toLowerCase().replace(/\s+/g, "-");
  const rows: Array<{ number: number; text: string }> = JSON.parse(fs.readFileSync(path.join(root, "public", "luther1912", slug, `${chapter}.json`), "utf8"));
  const row = rows.find((entry) => entry.number === number);
  assert.ok(row, `${book} ${chapter}:${number} exists in public/luther1912`);
  return { ...verse(book, chapter, number), translation: "LUT", verse_text: row.text };
}

check("German verses: umlauts and ß are letters, and every game still has one right answer", () => {
  assert.equal(normalizeWord("Fuß,"), "fuss");
  assert.equal(normalizeWord("FUSS"), normalizeWord("Fuß"));
  assert.notEqual(normalizeWord("schön"), normalizeWord("schon"));
  assert.equal(normalizeWord("Übel;"), "übel");
  assert.equal(firstLetter("über"), "Ü");
  assert.equal(firstLetter("Ärger"), "Ä");
  assert.equal(firstLetter("Jesus"), "J");
  const german = [luther("Psalms", 23, 2), luther("John", 3, 16), luther("Genesis", 1, 1), luther("Psalms", 23, 1), luther("Romans", 8, 28)];
  const english = verses.slice(0, 3);
  const spareEnglish = new Set(["mercy", "glory", "faith", "grace", "heaven", "kingdom", "righteousness"]);
  for (let seed = 1; seed <= 60; seed += 1) {
    for (const item of german) {
      const others = [...german.filter((other) => other.id !== item.id), ...english];
      for (const token of tokenize(item.verse_text)) assert.ok(normalizeWord(token), `"${token}" has letters`);
      const fill = buildFillQuestion({ ...item, level: 2 }, others, seeded(seed));
      for (const blank of fill.blanks) {
        assert.equal(blank.choices.filter((choice) => isFillChoiceCorrect(blank, choice)).length, 1);
        assert.equal(new Set(blank.choices.map(normalizeWord)).size, 4);
        for (const choice of blank.choices) assert.ok(!spareEnglish.has(normalizeWord(choice)), `English "${choice}" among German choices`);
      }
      const letters = buildLettersQuestion(item, seeded(seed));
      for (const token of letters.tokens) assert.ok(letters.keys.includes(firstLetter(token)), `${letters.reference} needs ${firstLetter(token)}`);
      const order = buildOrderQuestion(item, seeded(seed));
      assert.deepEqual(order.bank.map((tile) => normalizeWord(tile.word)).sort(), order.words.map(normalizeWord).sort());
      const fade = buildFadeQuestion(item, others, seeded(seed));
      fade.hidden.forEach((index, gap) => assert.ok(isFadePickCorrect(fade, gap, fade.tokens[index])));
    }
  }
  // A tile keeps a capital umlaut at its start and ß at its end (it used to show "bel" for "Übel,").
  assert.equal(displayWord("Übel,"), "Übel");
  assert.equal(displayWord("„Fuß“."), "Fuß");
});

console.log(`\n${passed} checks passed`);
