/** Deutsch: landing. Voice and rules: see ../de.ts. */
import type { landingEn } from "../en/landing";

export const landingDe: Partial<Record<keyof typeof landingEn, string>> = {
  // Top navigation and footer
  "landing.nav.features": "Funktionen",
  "landing.nav.about": "Über uns",
  "landing.nav.blog": "Blog",
  "landing.nav.login": "Anmelden",
  "landing.footer.about": "Über uns",
  "landing.footer.faq": "FAQ",
  "landing.footer.blog": "Blog",
  "landing.footer.contact": "Kontakt",
  "landing.footer.community": "Gemeinschaft",
  "landing.footer.privacy": "Datenschutz",
  "landing.footer.terms": "AGB",

  // Hero: "Bible Buddy hilft dir, sie zu" + " " + "verstehen."
  "landing.hero.line1": "Die meisten Bibel-Apps helfen dir, die Bibel zu lesen.",
  "landing.hero.line2Before": "Bible Buddy hilft dir, sie zu",
  "landing.hero.line2Highlight": "verstehen.",
  // "plain English" deliberately not carried over: the explanations are
  // simple, but most of them are still in English.
  "landing.hero.subtitle":
    "Erklärungen Vers für Vers, leicht verständlich, dazu Audios zum Mithören und ein freundlicher Bible Buddy an deiner Seite.",
  "landing.hero.freeNote": "Kostenloses Konto. Keine Kreditkarte.",
  "landing.hero.join": "Sei dabei: Über 7.000 Christen wachsen mit uns im Glauben.",
  "landing.hero.imageAlt": "Lil Louis, dein Bible Buddy, winkt und hält eine Bibel",
  "landing.hero.bubble": "Hey! Lass uns zusammen in Gottes Wort wachsen!",

  // Features: "Alles, was du" / "für deinen Weg mit der Bibel brauchst"
  "landing.features.titleStart": "Alles, was du",
  "landing.features.titleEnd": "für deinen Weg mit der Bibel brauchst",
  "landing.features.devotionals.title": "Tägliche Andachten",
  "landing.features.devotionals.body": "Praktisch und leicht verständlich",
  "landing.features.bibleYear.title": "Die Bibel in einem Jahr",
  "landing.features.bibleYear.body": "Ein einfacher Plan, mit dem du dranbleibst",
  "landing.features.ask.title": "Frag Bible Buddy",
  "landing.features.ask.body": "Antworten aus der Bibel, wann immer du willst",
  "landing.features.progress.title": "Dein Fortschritt",
  "landing.features.progress.body": "Sieh, wie du wächst, und bleib dran",
  "landing.features.community.title": "Gemeinschaft",
  "landing.features.community.body": "Wachse mit anderen auf der ganzen Welt",

  // Meet your Bible Buddy
  "landing.buddies.title": "Lerne deinen Bible Buddy kennen",
  "landing.buddies.body":
    "Such dir einen freundlichen Begleiter aus, der mit dir durch die Bibel geht. Jeder erklärt die Dinge auf seine Art, und du kannst jederzeit wechseln.",
  "landing.buddies.imageAlt": "Lil Louis, Walter, Lindsey und Steve, die vier Bible Buddys",
  "landing.buddies.louis": "Pastor",
  "landing.buddies.walter": "Prediger im Ruhestand",
  "landing.buddies.lindsey": "Lebensberaterin",
  "landing.buddies.steve": "Jugendpastor",

  // How it works
  "landing.steps.title": "So funktioniert's",
  "landing.steps.account.title": "Erstelle dein kostenloses Konto",
  "landing.steps.account.body": "Keine Karte, nichts zu bezahlen. Nie.",
  "landing.steps.reading.title": "Starte deine tägliche Lesung",
  "landing.steps.reading.body": "Eine Andacht oder die Bibel in einem Jahr.",
  "landing.steps.ask.title": "Stell deine Fragen",
  "landing.steps.ask.body": "Klare Antworten aus der Bibel.",
  "landing.steps.habit.title": "Mach es zur Gewohnheit",
  "landing.steps.habit.body": "Behalte deinen Fortschritt im Blick und bleib dran.",

  // Founder video
  "landing.video.title": "Wie die Idee zu Bible Buddy entstand",
  "landing.video.unsupported": "Dein Browser kann dieses Video nicht abspielen.",

  // FAQ
  "landing.faq.title": "Häufige Fragen",
  "landing.faq.who.q": "Für wen ist Bible Buddy?",
  "landing.faq.who.a":
    "Für ganz normale Christen, die die Bibel wirklich verstehen wollen, nicht für Theologen. Egal, ob du sie noch nie gelesen hast oder es schon versucht hast und nicht weitergekommen bist: Bible Buddy führt dich durch die Bibel und erklärt sie in einfachen Worten.",
  "landing.faq.free.q": "Ist Bible Buddy wirklich kostenlos?",
  "landing.faq.free.a":
    "Ja, komplett kostenlos. Jedes Kapitel, jede Studiennotiz, jede Andacht, alle Audios und alle Quizfragen. Es gibt kein Pro-Abo, keine Credits und kein Tageslimit. Du erstellst ein kostenloses Konto, damit Bible Buddy sich deinen Fortschritt auf allen Geräten merkt. Keine Kreditkarte, nichts zu bezahlen. Nie.",
  "landing.faq.translation.q": "Welche Bibelübersetzung nutzt ihr?",
  // Not a word-for-word copy of the English answer, which says the notes
  // explain everything "in plain English": true for an English reader, but a
  // German reader needs to know which parts are German today.
  "landing.faq.translation.a":
    "Auf Deutsch liest du die Lutherbibel von 1912. Die Studiennotizen, die Bibelstudien und die Spiele sind auf Grundlage der King James Version (KJV) geschrieben und deshalb vorerst noch auf Englisch.",
  "landing.faq.different.q": "Was ist an den Lektionen anders?",
  "landing.faq.different.a":
    "Die meisten Apps geben dir den Text und lassen dich damit allein. Bei Bible Buddy steckt die Erklärung direkt in der Lesung: Auslegung Vers für Vers, Audios zum Mithören, wo immer du bist, geschichtlicher Hintergrund und Quizfragen, damit es hängen bleibt.",
  "landing.faq.download.q": "Muss ich etwas herunterladen?",
  "landing.faq.download.a":
    "Nein. Bible Buddy läuft in deinem Browser, auf jedem Handy und jedem Computer. Mit zwei Fingertipps legst du es auf deinen Startbildschirm, und es funktioniert wie eine App.",
  "landing.faq.beginners.q": "Ist Bible Buddy auch für Einsteiger?",
  "landing.faq.beginners.a":
    "Genau für Einsteiger ist es gemacht. Fang mit dem Plan „Die Bibel in einem Jahr“ an: etwa 20 Minuten am Tag, lesen oder hören, und jedes Kapitel wird dir unterwegs erklärt.",

  // About
  "landing.about.body":
    "Bible Buddy ist eine kostenlose App, gebaut von einem einzigen Menschen mit einem Ziel: Menschen zu helfen, Gottes Wort zu verstehen. Jede Woche kommt etwas Neues dazu.",
  "landing.about.signature": "Louis, Pastor und Inhaber von Bible Buddy",

  // Closing call to action
  "landing.finalCta.title": "Bereit, in Gottes Wort zu wachsen?",
  "landing.finalCta.body": "Über 7.000 Christen lernen schon mit Bible Buddy. Sei dabei.",
  "landing.finalCta.freeNote": "Kostenloses Konto. Keine Kreditkarte.",

  // Store buttons (the wording of Apple's and Google's German badges) and the web link
  "landing.cta.appStoreSmall": "Laden im",
  "landing.cta.appStoreBig": "App Store",
  "landing.cta.playSmall": "Jetzt bei",
  "landing.cta.playBig": "Google Play",
  "landing.cta.web": "Im Browser weitermachen",
  "landing.cta.starting": "Wird geladen...",
};
