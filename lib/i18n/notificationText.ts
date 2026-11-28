/**
 * Notification sentences in the reader's language.
 *
 * A notification is stored as a finished English phrase, written by the
 * database trigger or by whoever sent it: "replied to your comment",
 * "Day 12 is ready: The Golden Calf". The sender's language is not the
 * reader's, so the sentence is translated when it is SHOWN (the bell in
 * components/AppShell.tsx) and when it is SENT (app/api/push/process), not
 * when it is stored. Nothing in the database changes.
 *
 * Only the fixed frame is translated. Names, study titles, day titles and
 * message text a person typed stay exactly as written. A phrase that matches
 * no pattern is shown as it was: English beats a wrong guess.
 *
 * Plain module, no React: the push sender imports it on the server.
 */

import type { AppLanguage } from "./language";

type Rule = [RegExp, (...groups: string[]) => string];

const GERMAN: Rule[] = [
  [/^replied to your comment\.?$/i, () => "hat auf deinen Kommentar geantwortet"],
  [/^replied to your post\.?$/i, () => "hat auf deinen Beitrag geantwortet"],
  [/^commented on your post\.?$/i, () => "hat deinen Beitrag kommentiert"],
  [/^liked your post( ❤️)?$/i, (heart) => `gefällt dein Beitrag${heart || ""}`],
  [/^liked your comment( ❤️)?$/i, (heart) => `gefällt dein Kommentar${heart || ""}`],
  [/^sent you a new message:\s*([\s\S]*)$/i, (text) => `hat dir eine Nachricht geschickt: ${text}`],
  [/^sent you a new message\.?$/i, () => "hat dir eine Nachricht geschickt"],
  [/^sent you a new alert\.?$/i, () => "hat dir eine neue Mitteilung geschickt"],
  [/^sent you a buddy request\.?$/i, () => "möchte dein Buddy sein"],
  [/^accepted your buddy request\.?$/i, () => "hat deine Buddy-Anfrage angenommen"],
  [/^is now your buddy\.?$/i, () => "ist jetzt dein Buddy"],
  [/^mentioned you\.?$/i, () => "hat dich erwähnt"],
  [/^mentioned you in a comment\.?$/i, () => "hat dich in einem Kommentar erwähnt"],
  [/^mentioned you in a post\.?$/i, () => "hat dich in einem Beitrag erwähnt"],
  [/^posted Day (\d+) of ([^:]+):\s*([\s\S]*)$/i, (day, study, rest) => `hat Tag ${day} von ${study} gepostet: ${rest}`],
  [/^posted Day (\d+) of ([\s\S]+)$/i, (day, study) => `hat Tag ${day} von ${study} gepostet`],
  [/^challenged you to Bible Trivia! Beat (\d+) points\.?$/i, (points) => `fordert dich zum Bibelquiz heraus! Schlag ${points} Punkte.`],
  [/^(.+?) challenged you to Bible Trivia! Beat (\d+) points\.?$/i, (who, points) => `${who} fordert dich zum Bibelquiz heraus! Schlag ${points} Punkte.`],
  [
    /^Your (\d+)-day streak is on the line! Day (\d+) - ([\s\S]+?) is ready\.?(\s*🔥)?$/i,
    (streak, day, title, fire) => `Deine Serie von ${streak} Tagen steht auf dem Spiel! Tag ${day} – ${title} ist bereit.${fire || ""}`,
  ],
  [/^Day (\d+) is ready:\s*([\s\S]*)$/i, (day, title) => `Tag ${day} ist bereit: ${title}`],
  [/^Day (\d+) is ready\.?$/i, (day) => `Tag ${day} ist bereit`],
  [/^Bug fixed - ([\s\S]*)$/i, (rest) => `Fehler behoben – ${rest}`],
  [/^Duplicate bug closed - ([\s\S]*)$/i, (rest) => `Doppelte Meldung geschlossen – ${rest}`],
  [/^Report closed \(not a bug\) - ([\s\S]*)$/i, (rest) => `Meldung geschlossen (kein Fehler) – ${rest}`],
];

/** The phrase in the reader's language. English, or anything unrecognised, comes back unchanged. */
export function localizeNotificationText(text: string, language: AppLanguage): string {
  if (language !== "de" || !text) return text;
  const trimmed = text.trim();
  for (const [pattern, build] of GERMAN) {
    const match = trimmed.match(pattern);
    if (match) return build(...match.slice(1).map((group) => group ?? ""));
  }
  return text;
}
