/** Deutsch: chat. Voice and rules: see ../de.ts. */
import type { chatEn } from "../en/chat";

export const chatDe: Partial<Record<keyof typeof chatEn, string>> = {
  "chat.header.subtitle": "Mein Bibel-Chat",
  "chat.header.chatWith": "Chat mit {name}",
  "chat.newChat": "Neuer Chat",
  "chat.newChat.confirm": "Neuen Chat starten? Dein jetziges Gespräch wird dabei gelöscht.",

  "chat.you": "Du",
  "chat.youInitial": "D",
  "chat.yourPhoto": "Dein Profilbild",
  "chat.typing": "{name} schreibt ...",
  "chat.empty": "Stell mir eine Frage zu deiner Bibellese.",

  "chat.placeholder.embedded": "Stell eine Frage, teile einen Vers oder erzähl, was du gerade liest ...",
  "chat.placeholder.floating": "Schreib {name} ...",
  "chat.send": "Senden",
  "chat.sending": "Wird gesendet",
  "chat.sendingButton": "Sendet ...",
  "chat.voice.start": "Spracheingabe starten",
  "chat.voice.stop": "Spracheingabe beenden",
  "chat.aiNote": "Little Louis ist eine KI und kann Fehler machen.",

  "chat.consent.title": "Little Louis ist ein KI-Helfer",
  "chat.consent.body": "Er ist kein echter Mensch und kann Fehler machen. Damit er antworten kann, werden deine Nachrichten an OpenAI gesendet und in deinem Bible-Buddy-Konto gespeichert. Bitte teile keine privaten Angaben wie Adressen oder Gesundheitsdaten.",
  "chat.consent.privacy": "Datenschutzerklärung",
  "chat.consent.accept": "Verstanden, los geht’s",

  "chat.error.generic": "Entschuldige, da ist etwas schiefgelaufen. Versuch es gleich noch einmal.",
  "chat.error.noReply": "Entschuldige, das habe ich nicht verstanden.",

  "chat.greeting.1": "Wie kann ich dir heute helfen?",
  "chat.greeting.2": "Was kann ich heute für dich tun?",
  "chat.greeting.3": "Hast du heute eine Frage?",
  "chat.greeting.4": "Wobei brauchst du heute Hilfe?",
  "chat.greeting.5": "Wie kann ich dich heute begleiten?",
  "chat.greeting.6": "Gibt es etwas, wobei ich dir heute helfen kann?",
  "chat.greeting.7": "Wobei kann ich dir heute helfen?",
  "chat.greeting.8": "Brauchst du heute bei etwas Hilfe?",
  "chat.greeting.9": "Gibt es eine Frage, bei der ich dir heute helfen kann?",
  "chat.greeting.10": "Was kann ich dir heute zeigen?",

  // {chapterStudy} is always used after "bei" (dative), so its fallback is "deiner Bibelstudie".
  "chat.starter.louis": "Hey, danke, dass du mich ausgesucht hast. Ich sehe, du bist gerade bei {chapterStudy}. Lass es uns einfach und ruhig angehen. Dein nächster Schritt: {nextTask}. Ich helfe dir, es zu verstehen, ohne dass du dir zu viele Gedanken machen musst.",
  "chat.starter.walter": "Na, danke, dass du mich gewählt hast. Ich sehe, du bist gerade bei {chapterStudy}. Lass uns uns Zeit dafür nehmen. Dein nächster Schritt: {nextTask}. Ich helfe dir, genau hinzuhören, was der Herr dir zeigt.",
  "chat.starter.lindsey": "Ich freue mich wirklich, dass du mich ausgesucht hast. Ich sehe, du bist gerade bei {chapterStudy}. Lass es uns heute machbar halten. Dein nächster Schritt: {nextTask}. Gemeinsam verbinden wir das mit deinem echten Leben.",
  "chat.starter.steve": "Los geht’s. Danke, dass du mich ausgesucht hast. Ich sehe, du bist gerade bei {chapterStudy}, und dein nächster Schritt ist: {nextTask}. Wir halten das klar, fokussiert und wirklich machbar.",
  "chat.starter.chapterInStudy": "{chapter} in {study}",
  "chat.starter.yourStudy": "deiner Bibelstudie",
  "chat.starter.nextChapter": "die Vorbereitung auf das nächste Kapitel",
  "chat.starter.nextTask": "deine nächste Aufgabe in der Bibelstudie",

  "chat.route.dashboard": "Okay.\n\nIch bringe dich jetzt zur Startseite.",
  "chat.route.bible": "Okay.\n\nIch öffne jetzt die Bibel.",
  "chat.route.devotionals": "Okay.\n\nIch bringe dich jetzt zu den Plänen.",
  "chat.route.plans": "Okay.\n\nIch öffne jetzt die Pläne.",
  "chat.route.group": "Die Gruppe ist umgezogen – alle posten jetzt im Feed.\n\nIch öffne ihn für dich.",
  "chat.route.profile": "Okay.\n\nIch bringe dich jetzt zu deinem Profil.",
  "chat.route.settings": "Okay.\n\nIch öffne jetzt die Einstellungen.",
  "chat.route.studyTools": "Okay.\n\nIch bringe dich jetzt zu den Studienwerkzeugen.",
  "chat.route.trivia": "Okay.\n\nIch öffne jetzt das Bibelquiz.",
  "chat.route.scrambled": "Scrambled gehört jetzt zum Bibelquiz.\n\nIch öffne es jetzt für dich.",
  "chat.route.chapterTrivia": "Okay.\n\nIch öffne jetzt das Bibelquiz zu {reference}.",
  "chat.route.chapterScrambled": "Scrambled gehört jetzt zum Bibelquiz.\n\nIch öffne jetzt das Bibelquiz zu {reference}.",
  "chat.route.chapterNotes": "Okay.\n\nIch öffne {reference}.\n\nTippe dort auf „Kapitelnotizen“, dann bist du genau richtig.",
  "chat.route.chapter": "Okay.\n\nIch öffne jetzt {reference}.",
};
