/**
 * Bible Memory: the game rules, with nothing else in the file (2026-11-12).
 *
 * Two ways in since 2026-11-26 (Louis: "do one verse at a time and have like
 * ten different questions or activities for that one verse... if you say that
 * you know it, then it goes to the master list, and then you can do the test"):
 *
 *   Learn  one verse, ten steps on that verse alone (buildLearnSession).
 *          At the end the reader says "I know it" or "Keep studying".
 *   Test   ten questions across the verses the reader has said they know,
 *          and only those (buildTestSession).
 *
 * "Known" is the reader's own word (known_at on the row), never something a
 * score decides for them.
 *
 * Everything here is a plain function of its inputs: no Supabase, no window,
 * no clock it did not get passed. That is what lets scripts/verify-memory.ts
 * play thousands of rounds offline and prove the three promises the games
 * make: one valid answer, repeated words never marked wrong, and no verse
 * called anything grander than it has earned.
 *
 * The saving and loading lives in lib/bibleMemory.ts.
 */

import { BIBLE_BOOKS } from "./bibleBookChapters";

export type MemoryVerse = {
  id: string;
  book: string;
  chapter: number;
  verse: number;
  verse_end: number | null;
  translation: string;
  verse_text: string;
  level: number;
  correct_count: number;
  mistake_count: number;
  last_practised_at: string | null;
  /** When the reader said "I know it". Null while the verse is still being learned. */
  known_at: string | null;
  created_at: string;
};

export type Rng = () => number;

/** Steps in one verse's learning session. */
export const LEARN_LENGTH = 10;
/** Questions in a test over the known verses. */
export const TEST_LENGTH = 10;
export const MAX_LEVEL = 3;

/**
 * Days a verse rests before it comes back, by level. Level 0 does not rest:
 * a verse somebody just got wrong should be in the very next session.
 */
export const REVIEW_WAIT_DAYS = [0, 1, 3, 7] as const;

const DAY_MS = 24 * 60 * 60 * 1000;

// ───────────────────────── references and text ─────────────────────────

/** "genesis", "1-samuel", "Psalm" -> "Genesis", "1 Samuel", "Psalms". */
export function canonicalBookName(input: string | null | undefined): string {
  const cleaned = String(input || "").trim().replace(/[-_]+/g, " ").replace(/\s+/g, " ");
  const lower = cleaned.toLowerCase();
  if (lower === "psalm") return "Psalms";
  if (lower === "song of songs") return "Song of Solomon";
  const hit = BIBLE_BOOKS.find((book) => book.toLowerCase() === lower);
  if (hit) return hit;
  return cleaned.replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

export function formatReference(verse: Pick<MemoryVerse, "book" | "chapter" | "verse" | "verse_end">): string {
  const range = verse.verse_end && verse.verse_end > verse.verse ? `-${verse.verse_end}` : "";
  return `${verse.book} ${verse.chapter}:${verse.verse}${range}`;
}

/** The KJV files carry line breaks inside a verse. One line, single spaces. */
export function cleanVerseText(text: string | null | undefined): string {
  return String(text || "").replace(/\s+/g, " ").trim();
}

/**
 * What two words are compared by: letters and digits only, lower case, in any
 * alphabet (2026-11-28, for Luther 1912). It used to keep a-z alone, which
 * turned "Fuß" into "fu", folded "schön" into "schon" and emptied a word like
 * "Ära" down to "ra". Umlauts are now letters of their own, and ß compares
 * like "ss" (so "FUSS" and "Fuß" are the same word). toLowerCase, not
 * toLocaleLowerCase: the same answer on every phone, whatever its locale
 * (a Turkish phone would otherwise lower "I" to a dotless "ı"). For English
 * text, which is plain A-Z, nothing changes.
 */
export function normalizeWord(word: string): string {
  return word.normalize("NFC").toLowerCase().replace(/ß/g, "ss").replace(/[^\p{L}\p{N}]/gu, "");
}

/** The word as shown on a tile: its own letters, punctuation taken off the ends. Any alphabet. */
export function displayWord(word: string): string {
  return word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{M}\p{N}]+$/gu, "");
}

/** A verse in a German Bible (Luther 1912), whose word lists are German too. */
function isGermanVerse(verse: Pick<MemoryVerse, "translation">): boolean {
  return String(verse.translation || "").trim().toUpperCase() === "LUT";
}

/**
 * The verse as words, punctuation still attached. A scrap with no letters in
 * it (a lone dash) joins the word before it so it can never become a tile.
 */
export function tokenize(text: string): string[] {
  const tokens: string[] = [];
  for (const piece of cleanVerseText(text).split(" ")) {
    if (!piece) continue;
    if (!normalizeWord(piece) && tokens.length) {
      tokens[tokens.length - 1] = `${tokens[tokens.length - 1]} ${piece}`;
      continue;
    }
    if (normalizeWord(piece)) tokens.push(piece);
  }
  return tokens;
}

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const copy = items.slice();
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(rng() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

// ───────────────────────── progress and review ─────────────────────────

function clampLevel(level: number) {
  return Math.min(MAX_LEVEL, Math.max(0, Math.round(Number(level) || 0)));
}

/** Has the reader said they know this verse? Only their word counts. */
export function isKnown(verse: Pick<MemoryVerse, "known_at">): boolean {
  return Boolean(verse.known_at);
}

/** Has this verse rested long enough to be asked again? */
export function isDue(verse: Pick<MemoryVerse, "level" | "last_practised_at">, now: Date): boolean {
  if (!verse.last_practised_at) return true;
  const last = Date.parse(verse.last_practised_at);
  if (!Number.isFinite(last)) return true;
  return now.getTime() >= last + REVIEW_WAIT_DAYS[clampLevel(verse.level)] * DAY_MS;
}

/**
 * Which verses a session should ask about, most in need first: verses that
 * are due before verses still resting, then the shakiest, then the ones left
 * alone longest.
 */
export function orderForPractice(verses: readonly MemoryVerse[], now: Date): MemoryVerse[] {
  const lastTime = (verse: MemoryVerse) => (verse.last_practised_at ? Date.parse(verse.last_practised_at) || 0 : 0);
  return verses.slice().sort((a, b) => {
    const dueA = isDue(a, now) ? 0 : 1;
    const dueB = isDue(b, now) ? 0 : 1;
    if (dueA !== dueB) return dueA - dueB;
    if (clampLevel(a.level) !== clampLevel(b.level)) return clampLevel(a.level) - clampLevel(b.level);
    return lastTime(a) - lastTime(b);
  });
}

/** One clean session moves a verse up a level; any mistake moves it down one. */
export function nextLevel(level: number, hadMistake: boolean): number {
  return clampLevel(clampLevel(level) + (hadMistake ? -1 : 1));
}

// ───────────────────────── game 1: fill in the blank ─────────────────────────

export type FillBlank = {
  /** Position in `tokens`. */
  index: number;
  /** The missing word as it should be shown once revealed. */
  answer: string;
  /** Four words to choose from; exactly one matches the answer. */
  choices: string[];
};

export type FillQuestion = {
  type: "fill";
  verseId: string;
  reference: string;
  translation: string;
  tokens: string[];
  blanks: FillBlank[];
};

// Too small or too common to be worth asking for, and too easy to guess.
const SMALL_WORDS = new Set([
  "the", "and", "that", "unto", "with", "for", "but", "not", "his", "her", "him", "they", "them", "thee", "thou",
  "thy", "you", "your", "our", "are", "was", "were", "shall", "will", "have", "hath", "had", "from", "this", "all",
  "which", "who", "whom", "when", "then", "there", "their", "into", "upon", "also", "said", "saith", "what",
]);

// Real Bible words, used to fill out the choices when the person has not
// saved enough other verses to borrow from.
const SPARE_WORDS = [
  "mercy", "glory", "faith", "grace", "spirit", "kingdom", "heaven", "earth", "light", "truth", "peace", "heart",
  "strength", "righteousness", "salvation", "wisdom", "promise", "covenant", "blessing", "people", "servant",
  "shepherd", "mountain", "water", "bread", "voice", "morning", "children", "father", "house", "temple", "prayer",
  "praise", "commandment", "judgment", "hope", "love", "joy", "life", "word", "world", "name", "hand", "way",
];

// The same two lists for a German verse (Luther 1912 spelling, so "daß" too).
// Kept apart from the English ones: "die" and "will" are small words in one
// language and real words in the other.
const SMALL_WORDS_DE = new Set([
  "der", "die", "das", "den", "dem", "des", "und", "ein", "eine", "einen", "einem", "einer", "nicht", "sich", "mit",
  "von", "auf", "ist", "sind", "war", "wird", "werden", "hat", "haben", "ich", "ihr", "ihn", "ihm", "sein", "seine",
  "seinen", "seinem", "ihre", "auch", "aber", "dass", "denn", "wie", "was", "wer", "als", "noch", "für",
  "über", "unter", "aus", "bei", "nach", "vor", "wenn", "sprach", "spricht", "euch", "uns", "mich", "dich", "mir",
  "dir", "alle", "aller", "allen", "also", "darum", "sondern", "oder",
]);

const SPARE_WORDS_DE = [
  "Gnade", "Herrlichkeit", "Glaube", "Geist", "Reich", "Himmel", "Erde", "Licht", "Wahrheit", "Friede", "Herz",
  "Stärke", "Gerechtigkeit", "Heil", "Weisheit", "Verheißung", "Bund", "Segen", "Volk", "Knecht", "Hirte", "Berg",
  "Wasser", "Brot", "Stimme", "Morgen", "Kinder", "Vater", "Haus", "Tempel", "Gebet", "Lob", "Gebot", "Gericht",
  "Hoffnung", "Liebe", "Freude", "Leben", "Wort", "Welt", "Name", "Hand", "Weg", "Barmherzigkeit",
];

/** The other verses in the same language as this one (only those lend wrong choices). */
function sameLanguage(verse: MemoryVerse, others: readonly MemoryVerse[]): readonly MemoryVerse[] {
  const german = isGermanVerse(verse);
  return others.filter((other) => isGermanVerse(other) === german);
}

const smallWordsFor =(verse: Pick<MemoryVerse, "translation">) => (isGermanVerse(verse) ? SMALL_WORDS_DE : SMALL_WORDS);
const spareWordsFor = (verse: Pick<MemoryVerse, "translation">) => (isGermanVerse(verse) ? SPARE_WORDS_DE : SPARE_WORDS);

function blankCountForLevel(level: number) {
  return clampLevel(level) + 1 > 3 ? 3 : clampLevel(level) + 1;
}

/**
 * Words safe to blank: they appear once in the verse, so a blank can only
 * mean one word. Falls back to shorter and then to any word, because "Jesus
 * wept." still deserves a question.
 */
function blankableIndexes(tokens: readonly string[], small: ReadonlySet<string> = SMALL_WORDS): number[] {
  const counts = new Map<string, number>();
  for (const token of tokens) counts.set(normalizeWord(token), (counts.get(normalizeWord(token)) || 0) + 1);
  const once = tokens.map((_, index) => index).filter((index) => counts.get(normalizeWord(tokens[index])) === 1);

  const strong = once.filter((index) => {
    const word = normalizeWord(tokens[index]);
    return word.length >= 4 && !small.has(word);
  });
  if (strong.length) return strong;
  const medium = once.filter((index) => normalizeWord(tokens[index]).length >= 3);
  if (medium.length) return medium;
  if (once.length) return once;
  return tokens.map((_, index) => index);
}

export function buildFillQuestion(
  verse: MemoryVerse,
  otherVerses: readonly MemoryVerse[],
  rng: Rng = Math.random,
): FillQuestion {
  const tokens = tokenize(verse.verse_text);
  const inThisVerse = new Set(tokens.map(normalizeWord));
  const small = smallWordsFor(verse);
  const candidates = blankableIndexes(tokens, small);
  const wanted = Math.min(blankCountForLevel(verse.level), candidates.length, Math.max(1, tokens.length - 1));
  const chosen = shuffle(candidates, rng).slice(0, Math.max(1, wanted)).sort((a, b) => a - b);

  // Wrong choices never come from this verse: a word that is printed on the
  // screen two lines up is a giveaway, and a word that fits the blank as well
  // as the answer would make two valid answers. They come from verses in the
  // same language: an English word among German choices is a giveaway too.
  const borrowed = sameLanguage(verse, otherVerses)
    .flatMap((other) => tokenize(other.verse_text))
    .map(displayWord)
    .filter((word) => normalizeWord(word).length >= 4 && !small.has(normalizeWord(word)));
  const pool: string[] = [];
  const seen = new Set<string>();
  for (const word of [...shuffle(borrowed, rng), ...shuffle(spareWordsFor(verse), rng)]) {
    const key = normalizeWord(word);
    if (!key || seen.has(key) || inThisVerse.has(key)) continue;
    seen.add(key);
    pool.push(word.toLowerCase());
  }

  const blanks = chosen.map((index, order) => {
    const answer = displayWord(tokens[index]);
    const wrong = pool.slice(order * 3, order * 3 + 3);
    // The pool is 40-odd words deep, so this only tops up in theory.
    for (const spare of pool) {
      if (wrong.length >= 3) break;
      if (!wrong.includes(spare)) wrong.push(spare);
    }
    // A capital letter must not point at the answer: if the missing word is
    // capitalised ("God", or the first word of the verse), so are the others.
    const capitalised = /^\p{Lu}/u.test(answer);
    const dressed = wrong.map((word) => (capitalised ? word.charAt(0).toUpperCase() + word.slice(1) : word));
    return { index, answer, choices: shuffle([answer, ...dressed], rng) };
  });

  return {
    type: "fill",
    verseId: verse.id,
    reference: formatReference(verse),
    translation: verse.translation,
    tokens,
    blanks,
  };
}

export function isFillChoiceCorrect(blank: FillBlank, choice: string): boolean {
  return normalizeWord(choice) === normalizeWord(blank.answer);
}

// ───────────────────────── game 2: put the words in order ─────────────────────────

export type OrderTile = { id: number; word: string };

export type OrderQuestion = {
  type: "order";
  verseId: string;
  reference: string;
  translation: string;
  /** The verse before and after the part being rebuilt, shown for context. */
  before: string;
  after: string;
  /** The part to rebuild, in the right order, with its punctuation. */
  answerText: string;
  /** The same words as tiles, in the right order. */
  words: string[];
  /** The tiles, shuffled. */
  bank: OrderTile[];
};

/** More than this many words and the verse is practised a section at a time. */
export const ORDER_MAX_WORDS = 12;

export function buildOrderQuestion(verse: MemoryVerse, rng: Rng = Math.random): OrderQuestion {
  const tokens = tokenize(verse.verse_text);
  let start = 0;
  let end = tokens.length;
  if (tokens.length > ORDER_MAX_WORDS) {
    const sections = Math.ceil(tokens.length / 10);
    const size = Math.ceil(tokens.length / sections);
    const section = Math.min(sections - 1, Math.floor(rng() * sections));
    start = section * size;
    end = Math.min(tokens.length, start + size);
  }

  const part = tokens.slice(start, end);
  const words = part.map(displayWord);
  const tiles = words.map((word, id) => ({ id, word }));

  // A shuffle that lands in the right order is not a question. Try again a
  // few times; a one-word section, or one made of the same word, stays as is.
  let bank = shuffle(tiles, rng);
  for (let attempt = 0; attempt < 8 && isOrderCorrect(bank.map((tile) => tile.word), words) && words.length > 1; attempt += 1) {
    bank = shuffle(tiles, rng);
  }
  if (words.length > 1 && isOrderCorrect(bank.map((tile) => tile.word), words)) bank = tiles.slice().reverse();

  return {
    type: "order",
    verseId: verse.id,
    reference: formatReference(verse),
    translation: verse.translation,
    before: tokens.slice(0, start).join(" "),
    after: tokens.slice(end).join(" "),
    answerText: part.join(" "),
    words,
    bank,
  };
}

/**
 * Compared word by word on letters alone, so "The" and "the" are the same
 * tile and it never matters which of two identical words went first.
 */
export function isOrderCorrect(placed: readonly string[], words: readonly string[]): boolean {
  if (placed.length !== words.length) return false;
  return placed.every((word, index) => normalizeWord(word) === normalizeWord(words[index]));
}

// ───────────────────────── game 3: match the reference ─────────────────────────

export type ReferenceQuestion = {
  type: "reference";
  verseId: string;
  translation: string;
  text: string;
  options: string[];
  answer: string;
};

// Real references, used as wrong choices when the person has not saved three
// other verses yet. Every one of these exists in the Bible.
export const WELL_KNOWN_REFERENCES = [
  "Genesis 1:1", "Exodus 20:12", "Joshua 1:9", "Psalms 23:1", "Psalms 46:10", "Psalms 119:105", "Proverbs 3:5",
  "Proverbs 22:6", "Isaiah 40:31", "Isaiah 41:10", "Jeremiah 29:11", "Micah 6:8", "Matthew 5:16", "Matthew 6:33",
  "Matthew 11:28", "Matthew 28:19", "Mark 10:27", "Luke 6:31", "John 1:1", "John 3:16", "John 14:6", "Acts 1:8",
  "Romans 3:23", "Romans 6:23", "Romans 8:28", "Romans 12:2", "1 Corinthians 13:4", "2 Corinthians 5:17",
  "Galatians 5:22", "Ephesians 2:8", "Philippians 4:13", "Colossians 3:23", "2 Timothy 1:7", "Hebrews 11:1",
  "James 1:5", "1 Peter 5:7", "1 John 4:19", "Revelation 3:20",
];

export function buildReferenceQuestion(
  verse: MemoryVerse,
  otherVerses: readonly MemoryVerse[],
  rng: Rng = Math.random,
): ReferenceQuestion {
  const answer = formatReference(verse);
  const sameChapter = `${verse.book} ${verse.chapter}:`;
  const wrong: string[] = [];
  const add = (reference: string) => {
    // Another verse from the same chapter is left out: when the saved verse is
    // a range, a neighbour could sit inside it and be right as well.
    if (reference === answer || reference.startsWith(sameChapter) || wrong.includes(reference)) return;
    wrong.push(reference);
  };
  for (const other of shuffle(otherVerses, rng)) add(formatReference(other));
  for (const reference of shuffle(WELL_KNOWN_REFERENCES, rng)) {
    if (wrong.length >= 3) break;
    add(reference);
  }

  return {
    type: "reference",
    verseId: verse.id,
    translation: verse.translation,
    text: cleanVerseText(verse.verse_text),
    options: shuffle([answer, ...wrong.slice(0, 3)], rng),
    answer,
  };
}

// ───────────────────────── game 4: first letters ─────────────────────────

/**
 * Added 2026-11-24. The verse is shown as first letters only ("F G s l t
 * w..."), and the person taps the first letter of each word in turn, from
 * memory. It is the oldest trick for learning a verse by heart.
 */
export type LettersQuestion = {
  type: "letters";
  verseId: string;
  reference: string;
  translation: string;
  /** The words of the part being asked, with punctuation. */
  tokens: string[];
  /** The verse before and after that part, shown so a section in the middle has its place. */
  before: string;
  after: string;
  /** The letter keys to tap: every first letter needed, plus a few that are not. */
  keys: string[];
};

/** More than this many words and the verse is asked a section at a time. */
export const LETTERS_MAX_WORDS = 14;
/** Wrong taps allowed before the question counts as missed. */
export const LETTERS_SLIPS = 2;

/** "über" -> "Ü", "Jesus" -> "J". The whole first letter, in any alphabet. */
export function firstLetter(word: string): string {
  const [first = ""] = Array.from(normalizeWord(word));
  return first.toUpperCase();
}

function sectionOf(tokens: readonly string[], max: number, rng: Rng): [number, number] {
  if (tokens.length <= max) return [0, tokens.length];
  const sections = Math.ceil(tokens.length / max);
  const size = Math.ceil(tokens.length / sections);
  const section = Math.min(sections - 1, Math.floor(rng() * sections));
  const start = section * size;
  return [start, Math.min(tokens.length, start + size)];
}

export function buildLettersQuestion(verse: MemoryVerse, rng: Rng = Math.random): LettersQuestion {
  const all = tokenize(verse.verse_text);
  const [start, end] = sectionOf(all, LETTERS_MAX_WORDS, rng);
  const tokens = all.slice(start, end);
  const needed = [...new Set(tokens.map(firstLetter).filter(Boolean))];
  const spare = shuffle("ABCDEFGHIJKLMNOPRSTUWY".split("").filter((letter) => !needed.includes(letter)), rng);
  // Eight keys at least, so the answer is never just "the only keys there are".
  // Sorted the way a reader expects the alphabet: Ä beside A, not after Z.
  // For A to Z alone this is the same order as before.
  const keys = [...needed, ...spare.slice(0, Math.max(3, 8 - needed.length))].sort((a, b) => a.localeCompare(b, "de"));
  return {
    type: "letters",
    verseId: verse.id,
    reference: formatReference(verse),
    translation: verse.translation,
    tokens,
    before: all.slice(0, start).join(" "),
    after: all.slice(end).join(" "),
    keys,
  };
}

// ───────────────────────── game 5: the fading verse ─────────────────────────

/**
 * Added 2026-11-24. The whole verse is on screen with some words gone, and the
 * missing words wait in a bank; tap them back in order. The better the verse
 * is known (its level), the more of it fades: a third, then half, then three
 * quarters.
 */
export type FadeQuestion = {
  type: "fade";
  verseId: string;
  reference: string;
  translation: string;
  tokens: string[];
  /** The verse around a long verse's section, shown dimmed. */
  before: string;
  after: string;
  /** Positions in `tokens` that are hidden, in reading order. */
  hidden: number[];
  /** The hidden words plus two that do not belong, shuffled. */
  bank: OrderTile[];
};

export const FADE_SHARE = [0.34, 0.5, 0.75, 0.75] as const;

export function buildFadeQuestion(verse: MemoryVerse, otherVerses: readonly MemoryVerse[], rng: Rng = Math.random): FadeQuestion {
  const all = tokenize(verse.verse_text);
  const [start, end] = sectionOf(all, 24, rng);
  const tokens = all.slice(start, end);
  const share = FADE_SHARE[clampLevel(verse.level)];
  const want = Math.max(1, Math.min(tokens.length, Math.round(tokens.length * share), 10));
  const hidden = shuffle(tokens.map((_, index) => index), rng).slice(0, want).sort((a, b) => a - b);
  const inVerse = new Set(tokens.map(normalizeWord));
  // German keeps a decoy's own capital: its nouns are capitalised wherever
  // they stand, so a lower-case "gnade" among the tiles would give itself away.
  const german = isGermanVerse(verse);
  const decoys: string[] = [];
  for (const word of [...shuffle(sameLanguage(verse, otherVerses).flatMap((other) => tokenize(other.verse_text)).map(displayWord), rng), ...shuffle(spareWordsFor(verse), rng)]) {
    const key = normalizeWord(word);
    if (key.length < 3 || inVerse.has(key) || decoys.some((d) => normalizeWord(d) === key)) continue;
    decoys.push(german ? word : word.toLowerCase());
    if (decoys.length >= 2) break;
  }
  const words = [...hidden.map((index) => displayWord(tokens[index])), ...decoys];
  return {
    type: "fade",
    verseId: verse.id,
    reference: formatReference(verse),
    translation: verse.translation,
    tokens,
    before: all.slice(0, start).join(" "),
    after: all.slice(end).join(" "),
    hidden,
    bank: shuffle(words.map((word, id) => ({ id, word })), rng),
  };
}

/** A tile is right for a gap when its letters match the hidden word's (so two identical words are interchangeable). */
export function isFadePickCorrect(question: FadeQuestion, gap: number, word: string): boolean {
  const index = question.hidden[gap];
  return index !== undefined && normalizeWord(question.tokens[index]) === normalizeWord(word);
}

// ───────────────────────── medals ─────────────────────────

export type Medal = "Bronze" | "Silver" | "Gold";

/** A known verse's medal by its level: one clean test earns Bronze, three in a row Gold. */
export function medalFor(level: number): Medal | null {
  const value = clampLevel(level);
  return value >= 3 ? "Gold" : value === 2 ? "Silver" : value === 1 ? "Bronze" : null;
}

// ───────────────────────── points ─────────────────────────

/**
 * Speed points like Bible Trivia (2026-11-24): 500 for a right answer, up to
 * 500 more for a quick one, times the streak (x1.5 from three right in a row,
 * x2 from five). The building games get a longer clock than the tapping ones.
 * Points are for the fun of it; they are not XP.
 */
export function answerPoints(type: MemoryQuestion["type"], seconds: number, streak: number): number {
  const [full, none] = type === "fill" || type === "reference" ? [6, 25] : [15, 60];
  const speed = seconds <= full ? 500 : seconds >= none ? 0 : Math.round(500 * (1 - (seconds - full) / (none - full)));
  const multiplier = streak >= 5 ? 2 : streak >= 3 ? 1.5 : 1;
  return Math.round((500 + speed) * multiplier);
}

/** 1 to 3 stars by the share right, the same cut-offs as Bible Trivia. */
export function sessionStars(right: number, total: number): number {
  const share = total ? right / total : 0;
  return share >= 0.9 ? 3 : share >= 0.6 ? 2 : share >= 0.3 ? 1 : 0;
}

export const HEARTS = 3;

// ───────────────────────── a session ─────────────────────────

/** Step one of learning: the verse in full, to be read out loud. Not a question, never scored. */
export type ReadQuestion = { type: "read"; verseId: string; reference: string; translation: string; text: string };

/** The last step: the verse hidden, said from memory, and the reader marks themself. */
export type ReciteQuestion = { type: "recite"; verseId: string; reference: string; translation: string; text: string };

export type MemoryQuestion =
  | FillQuestion
  | OrderQuestion
  | ReferenceQuestion
  | LettersQuestion
  | FadeQuestion
  | ReadQuestion
  | ReciteQuestion;

type GameType = "fill" | "letters" | "order" | "fade" | "reference";
const GAME_ORDER: GameType[] = ["fill", "letters", "order", "fade", "reference"];

function buildGame(game: GameType, verse: MemoryVerse, others: readonly MemoryVerse[], rng: Rng): MemoryQuestion {
  if (game === "fill") return buildFillQuestion(verse, others, rng);
  if (game === "order") return buildOrderQuestion(verse, rng);
  if (game === "letters") return buildLettersQuestion(verse, rng);
  if (game === "fade") return buildFadeQuestion(verse, others, rng);
  return buildReferenceQuestion(verse, others, rng);
}

/**
 * Learning one verse: ten steps, every one about this verse and no other.
 *
 * It climbs. Read it, find one missing word, place it in the Bible, find
 * three missing words, rebuild it, then watch more and more of it fade, and
 * finish by saying it with nothing on the screen. The other saved verses are
 * only borrowed from for wrong choices.
 */
export function buildLearnSession(
  verse: MemoryVerse,
  otherVerses: readonly MemoryVerse[],
  rng: Rng = Math.random,
): MemoryQuestion[] {
  // The builders read the verse's level to decide how hard to be. Learning
  // sets its own difficulty per step, whatever the verse's test level is.
  const at = (level: number): MemoryVerse => ({ ...verse, level });
  const whole = {
    verseId: verse.id,
    reference: formatReference(verse),
    translation: verse.translation,
    text: cleanVerseText(verse.verse_text),
  };
  return [
    { type: "read", ...whole },
    buildFillQuestion(at(0), otherVerses, rng),
    buildReferenceQuestion(verse, otherVerses, rng),
    buildFillQuestion(at(2), otherVerses, rng),
    buildOrderQuestion(verse, rng),
    buildFadeQuestion(at(0), otherVerses, rng),
    buildLettersQuestion(verse, rng),
    buildFadeQuestion(at(1), otherVerses, rng),
    buildFadeQuestion(at(2), otherVerses, rng),
    { type: "recite", ...whole },
  ];
}

/**
 * The test: ten questions, and only over verses the reader has said they
 * know. With ten or more known, the ten most in need get one each. With
 * fewer they take turns, and a verse that comes round again meets a different
 * game. `allVerses` is only borrowed from for wrong choices.
 */
export function buildTestSession(
  known: readonly MemoryVerse[],
  allVerses: readonly MemoryVerse[],
  now: Date,
  rng: Rng = Math.random,
): MemoryQuestion[] {
  const pool = known.filter(isKnown);
  if (!pool.length) return [];
  const ordered = orderForPractice(pool, now).slice(0, TEST_LENGTH);
  const firstGame = Math.floor(rng() * GAME_ORDER.length);

  const questions: MemoryQuestion[] = [];
  for (let index = 0; index < TEST_LENGTH; index += 1) {
    const slot = index % ordered.length;
    const round = Math.floor(index / ordered.length);
    const verse = ordered[slot];
    const others = allVerses.filter((other) => other.id !== verse.id);
    questions.push(buildGame(GAME_ORDER[(firstGame + slot + round) % GAME_ORDER.length], verse, others, rng));
  }
  return questions;
}

export type AnswerResult = { verseId: string; correct: boolean };

export type VerseOutcome = {
  verseId: string;
  correct: number;
  mistakes: number;
  level: number;
};

/** What a finished session does to each verse it touched. */
export function summariseSession(verses: readonly MemoryVerse[], results: readonly AnswerResult[]): VerseOutcome[] {
  const outcomes: VerseOutcome[] = [];
  for (const verse of verses) {
    const mine = results.filter((result) => result.verseId === verse.id);
    if (!mine.length) continue;
    const mistakes = mine.filter((result) => !result.correct).length;
    outcomes.push({
      verseId: verse.id,
      correct: mine.length - mistakes,
      mistakes,
      level: nextLevel(verse.level, mistakes > 0),
    });
  }
  return outcomes;
}
