/**
 * Which language to answer in, decided here rather than left to the model
 * (Louis, 2026-12-18: an English question got a German answer - "that's not
 * normal! make sure he answers in english"). gpt-4o-mini drifted into German
 * because the German instructions are the last long block of the prompt. So
 * the server reads the latest message and states the answer language as the
 * prompt's final word. English is the default; German only when the message
 * itself reads as German, or the app is set to German and the message gives
 * no sign of English.
 */
const GERMAN_MARKERS = new Set([
  "der", "die", "das", "und", "ist", "nicht", "ich", "du", "wie", "was", "warum", "wer",
  "mit", "für", "auf", "ein", "eine", "einen", "den", "dem", "des", "sich", "auch", "es",
  "zu", "von", "bitte", "danke", "gott", "bibel", "kannst", "mir", "mich", "mein", "meine",
  "wo", "wann", "oder", "aber", "noch", "schon", "hallo", "jesus", "sind", "bin", "hat", "habe",
  "über", "dass", "kapitel", "vers", "erkläre", "bedeutet", "heißt", "wieso", "weshalb",
]);
const ENGLISH_MARKERS = new Set([
  "the", "and", "is", "not", "i", "you", "how", "what", "why", "who", "with", "for", "on",
  "a", "an", "of", "to", "it", "this", "that", "please", "thanks", "god", "bible", "can",
  "me", "my", "where", "when", "or", "but", "hello", "hi", "are", "am", "has", "have",
  "about", "chapter", "verse", "explain", "mean", "means", "does", "do", "tell", "help",
]);

export function answerLanguageFor(latestUserText: string, appLanguage: unknown): "en" | "de" {
  const words = latestUserText.toLowerCase().match(/[a-zäöüß]+/g) ?? [];
  let german = /[äöüß]/i.test(latestUserText) ? 1 : 0;
  let english = 0;
  for (const w of words) {
    if (GERMAN_MARKERS.has(w)) german++;
    if (ENGLISH_MARKERS.has(w)) english++;
  }
  if (german > english) return "de";
  if (english > german) return "en";
  return appLanguage === "de" ? "de" : "en";
}
