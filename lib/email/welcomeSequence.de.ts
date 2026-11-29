/**
 * The five-day welcome funnel in German, added 2026-11-28.
 *
 * A translation of WELCOME_SEQUENCE in welcomeSequence.ts, in Louis's voice,
 * with "du". Same five steps, same campaign ids, same images, same links: the
 * German email for step N is the same campaign as the English one, so a
 * subscriber's send record and step pointer are shared whatever their
 * language. app/api/cron/welcome-email/route.ts picks this version for a
 * subscriber whose email_subscribers.locale is "de".
 *
 * Every fact and every link of the English is kept, nothing is added. The one
 * exception is "(vorerst auf Englisch)" where the reader would open something
 * that is still English: the study notes, the study guides and the trivia
 * questions (see settings.bibleVersion.note in lib/i18n/messages/de.ts).
 * Study titles stay in English because that is what the Library shows.
 *
 * The line structure mirrors the English line for line, so the renderer turns
 * both into the same sequence of headings, bullets, images and buttons.
 * npm run verify:welcome-de checks that, and the links and images.
 */

import {
  ANDROID_URL,
  APP_STORE_URL,
  WELCOME_DAY2_IMAGE,
  WELCOME_DAY3_IMAGE,
  type WelcomeStep,
} from "./welcomeSequence";

const DAY_1 = `Hallo {{first_name}},

WILLKOMMEN BEI BIBLE BUDDY! 📖

Ich heiße Louis, und ich habe Bible Buddy entwickelt!

Ich hoffe wirklich, dass es dir gefällt.

Ursprünglich habe ich Bible Buddy gebaut, um mir selbst das Bibelstudium leichter zu machen.

Aber mit der Zeit ist daraus etwas geworden, das jetzt Tausende von Menschen nutzen, um Gottes Wort zu verstehen und zu studieren.

Und ich hoffe, dass es dir genauso hilft!

📱 HAST DU DIE APP SCHON HERUNTERGELADEN?

Falls noch nicht, kannst du Bible Buddy hier herunterladen:

🍎 [Im App Store laden](${APP_STORE_URL})
🤖 [Bei Google Play holen](${ANDROID_URL})

📖 SO KANN DIR BIBLE BUDDY HELFEN!

📘 STUDIENNOTIZEN
Versteh, was du liest, mit ausführlichen Studiennotizen direkt in den Bibelkapiteln (vorerst auf Englisch).
Kein Hin- und Herspringen mehr zwischen verschiedenen Websites, um herauszufinden, was ein Abschnitt bedeutet!

📚 BIBELSTUDIEN
Geh tiefer in Gottes Wort mit geführten Studien, die dich Tag für Tag durch die Schrift begleiten (vorerst auf Englisch).

🧠 BIBELQUIZ
Teste dein Wissen mit Quizfragen zu verschiedenen Bibelkapiteln, Geschichten und Themen (vorerst auf Englisch).

💬 GEMEINSCHAFT
Vernetz dich mit anderen Gläubigen, stell Fragen, teile, was du lernst, und wachse gemeinsam mit ihnen in Gottes Wort.

Darum geht es bei Bible Buddy.

Dir helfen, Gottes Wort zu STUDIEREN, zu VERSTEHEN und darin zu WACHSEN!

Ich hoffe, wir sehen uns in Bible Buddy!

Und behalte dein Postfach im Auge, denn morgen zeige ich dir, wie du mit den Studiennotizen besser verstehst, was du liest.

Gottes Segen,
Louis
Pastor und Inhaber von Bible Buddy 🙏🏾`;

const DAY_2 = `Hallo {{first_name}},

Als ich angefangen habe, die Bibel zu studieren, hatte ich ALLES.

📚 Mehrere Bibelübersetzungen
💻 Verschiedene Bibelstudien-Websites
📱 Mehrere Bibelstudien-Apps
🎥 YouTube-Pastoren, die die Schrift erklären
📝 Notizbücher, Textmarker und Studienmaterial

All das habe ich benutzt, nur um zu verstehen, was ich da lese.

Und das Bibelstudium wurde zu einer richtigen Großproduktion!

Stell dir vor, du müsstest jedes Mal, wenn du Hunger hast, ein komplettes Thanksgiving-Festessen kochen.

Du hast gerade 12 Stunden gearbeitet.

Du bist müde.

Alles, was du willst, ist ein Sandwich.

Aber stattdessen musst du ein Fünf-Sterne-Menü zubereiten!

Irgendwann hättest du nicht mal mehr Lust zu essen! 😂

Genau so hat sich Bibelstudium für mich angefühlt.

Ich wollte Zeit in Gottes Wort verbringen, aber manchmal war die ganze Vorbereitung so viel, dass ich gar nicht erst anfangen wollte.

UND DAS IST EINER DER GRÜNDE, WARUM ICH BIBLE BUDDY GEBAUT HABE!

Ich wollte das Bibelstudium leichter machen, ohne dass die Tiefe beim Verstehen der Schrift verloren geht.

📖 DARF ICH VORSTELLEN: DIE STUDIENNOTIZEN!

Über die Jahre habe ich Studiennotizen gesammelt und geschrieben, die mir geholfen haben, verschiedene Abschnitte der Bibel zu verstehen.

Und jetzt habe ich diese Notizen in Bible Buddy gebracht (vorerst auf Englisch)!

Statt zwischen fünf verschiedenen Apps und Websites hin und her zu wechseln, kannst du die Schrift lesen und die Erklärungen DIREKT IN DER BIBEL entdecken!

So funktioniert es:

📖 SCHRITT 1: Öffne die Bibel in Bible Buddy und geh zu dem Buch und Kapitel, das du lesen willst.
👆🏾 SCHRITT 2: Tippe auf einen markierten Vers oder Ausdruck, um seine Studiennotiz zu sehen.
📚 SCHRITT 3: Oder schalte den STUDIENMODUS ein, dann siehst du alle verfügbaren Studiennotiz-Karten neben den Bibelversen. Tippe auf eine Karte, um die ganze Erklärung zu öffnen.

Das war's!

Keine komplizierte Einrichtung. Keine zehn verschiedenen Apps. Nur du und Gottes Wort.

👇🏾 SCHAU ES DIR AN!

![Bible Buddy Studiennotizen: Bibel öffnen, Buch wählen, Kapitel wählen, auf einen Vers tippen](${WELCOME_DAY2_IMAGE})

[BIBLE BUDDY ÖFFNEN](${APP_STORE_URL})
🤖 [Bei Google Play holen](${ANDROID_URL})

Ich hoffe, diese Notizen helfen dir, die Schrift so zu verstehen, wie sie es mir geholfen haben.

Und morgen zeige ich dir eine weitere Funktion, die das Studium von Gottes Wort noch leichter machen kann: BIBELSTUDIEN! 📚

Gottes Segen,
Louis
Pastor und Inhaber von Bible Buddy 🙏🏾`;

const DAY_3 = `Hallo {{first_name}},

Manchmal macht ein Bibelleseplan es viel leichter, dranzubleiben und Gottes Wort zu verstehen.

Denn mal ehrlich.

Manchmal ist das Schwerste am Bibelstudium einfach herauszufinden, WO MAN ANFANGEN SOLL!

Und genau das mache ich als Bibellehrer mit am liebsten.

ICH LIEBE ES, BIBELSTUDIEN ZU SCHREIBEN! 📚

Über die Jahre habe ich verschiedene Bibelstudien geschrieben, die Menschen helfen, die Schrift zu verstehen, mehr über Gott zu lernen und im Glauben zu wachsen.

Und das Beste?

DU KANNST SIE ALLE KOSTENLOS IN BIBLE BUDDY STUDIEREN! 🙌🏾

Im Moment gibt es sechs verschiedene Studien (vorerst auf Englisch), darunter:

🌍 THE BEGINNING OF EVERYTHING: Eine 21-Tage-Studie durch 1. Mose 1–8, über die Schöpfung, Adam und Eva, Kain und Abel, Noah und die Sintflut.
🔥 THE TEMPTING OF JESUS: Eine 21-Tage-Studie über Jesus in der Wüste und wie er auf die Versuchung reagiert hat.
👑 21 WOMEN OF THE BIBLE: Eine 21-Tage-Studie über das Leben bemerkenswerter Frauen in der Schrift.
💪🏾 HIGHER HOPE: Eine 60-Tage-Bibelstudie darüber, wie du mit Gottes Wort eine Sucht überwindest.
📖 THE WISDOM OF PROVERBS: Eine 31-Tage-Studie über biblische Weisheit und wie du sie im Alltag anwendest.
🗓️ DIE BIBEL IN EINEM JAHR: Eine 365-Tage-Reise durch Gottes Wort.

ABER JETZT KOMMT MEIN LIEBSTER TEIL!

Du musst diese Studien nicht allein machen.

Mit Bible Buddy kannst du bei einer GRUPPEN-BIBELSTUDIE mitmachen, WANN ES DIR PASST!

Du kannst morgens studieren.

Du kannst abends studieren.

Du kannst studieren, wann immer du Zeit hast.

Jeden Tag kannst du:

📖 Den Bibeltext des Tages LESEN.
📝 Mit der täglichen Bibelstudien-Lektion LERNEN.
🧠 Mit Quizfragen TESTEN, was du gelernt hast.
💬 Über die Lektion SPRECHEN, indem du die tägliche Gesprächsfrage beantwortest, zusammen mit anderen, die dasselbe studieren.

Und weil alle Antworten in der Gemeinschaft geteilt werden, siehst du auch, was andere gerade lernen!

Es ist eine Bibelstudiengruppe, die in DEINEN Zeitplan passt.

📚 FINDE DEINE NÄCHSTE BIBELSTUDIE!

![Sechs kostenlose Bibelstudien in Bible Buddy](${WELCOME_DAY3_IMAGE})

[ENTDECKE DIE BIBELSTUDIEN IN BIBLE BUDDY](${APP_STORE_URL})
🤖 [Bei Google Play holen](${ANDROID_URL})

Ich hoffe, du findest eine Studie, die dir hilft, Gott näherzukommen und sein Wort jeden Tag ein bisschen besser zu verstehen.

Und morgen zeige ich dir noch einen Weg, wie Bibelstudium Spaß macht, während du testest, was du gelernt hast.

DAS BIBELQUIZ! 🧠

Gottes Segen,
Louis
Pastor und Inhaber von Bible Buddy 🙏🏾`;

const DAY_4 = `Hallo {{first_name}},

Lass mich dich etwas fragen.

Wenn du ein Kapitel der Bibel zu Ende gelesen hast, woher weißt du, ob du wirklich verstanden hast, was du gerade gelesen hast?

Denn es gibt einen RIESIGEN Unterschied zwischen etwas lesen und es verstehen.

Stell dir vor, du liest ein komplettes Algebra-Lehrbuch.

Du liest jedes Kapitel.

Du schaffst jede Seite.

Aber wenn dir dann jemand eine Algebra-Aufgabe gibt, HAST DU KEINE AHNUNG, WIE DU SIE LÖSEN SOLLST! 😂

Klar, du hast das Buch gelesen.

ABER HAST DU WIRKLICH ETWAS GELERNT?

Und manchmal machen wir mit der Bibel genau dasselbe.

Wir lesen ein Kapitel, klappen die Bibel zu und machen weiter.

Aber haben wir verstanden, was passiert ist?

Wissen wir, warum es passiert ist?

Könnten wir es jemand anderem erklären?

ICH MÖCHTE, DASS DU DIR ETWAS MERKST!

Unsere Aufgabe als Christen ist nicht nur, die Bibel zu LESEN.

Es geht darum, die Frohe Botschaft WEITERZUGEBEN!

ABER OHNE GOTTES WORT ZU VERSTEHEN, KANNST DU ES NICHT WEITERGEBEN! 📖

Und das ist einer der Gründe, warum ich das Bibelquiz (vorerst auf Englisch) in Bible Buddy eingebaut habe.

🧠 BEIM QUIZ GEHT ES NICHT NUR UM DIE RICHTIGE ANTWORT!

Es geht darum zu prüfen, ob du dem, was du studierst, wirklich folgst und es verstehst.

In Bible Buddy kannst du:

📖 WIEDERHOLEN, WAS DU GELESEN HAST: Beantworte Fragen zu biblischen Geschichten, Kapiteln und verschiedenen Themen.
🧠 DEIN VERSTÄNDNIS PRÜFEN: Sieh, was du noch weißt und was du vielleicht noch einmal studieren solltest.
💡 ETWAS NEUES LERNEN: Manchmal hilft dir eine Frage, etwas zu bemerken, das du beim Lesen übersehen hast.

Und mach dir keine Sorgen, ob du jede Frage richtig hast.

DAS IST KEINE PRÜFUNG, DIE DU BESTEHEN MUSST!

Es ist ein weiteres Werkzeug, das dir hilft, in deinem Verständnis von Gottes Wort zu wachsen.

Denn das Ziel ist nicht einfach, die Bibel durchzulesen.

DAS ZIEL IST ZU VERSTEHEN, WAS DU LIEST!

🎮 BEREIT, ES AUSZUPROBIEREN?

[PROBIER DAS BIBELQUIZ IN BIBLE BUDDY](${APP_STORE_URL})
🤖 [Bei Google Play holen](${ANDROID_URL})

Und morgen zeige ich dir, wie du das, was du lernst, in Bible Buddy mit anderen Gläubigen besprechen kannst.

Gottes Segen,
Louis
Pastor und Inhaber von Bible Buddy 🙏🏾`;

const DAY_5 = `Hallo {{first_name}},

Ich möchte dir von einem meiner liebsten Teile von Bible Buddy erzählen.

DIE BIBLE BUDDY GEMEINSCHAFT! 🙌🏾

Lass mich erklären, warum ich sie gebaut habe.

Ich verbringe viel Zeit in den sozialen Medien.

Und als Christ versuche ich, so gut es geht, auf der christlichen Seite davon zu bleiben.

Ich will sehen, wie Menschen über Jesus reden, Bibelverse teilen, sich gegenseitig ermutigen und im Glauben wachsen.

Aber du weißt ja, wie soziale Medien funktionieren.

In der einen Minute schaust du ein Bibelstudien-Video.

In der nächsten siehst du etwas, das absolut nichts mit Gott zu tun hat. 😂

Und manchmal ist es egal, wie oft du dem Algorithmus sagst, dass dich das nicht interessiert.

ER FINDET TROTZDEM DEN WEG ZURÜCK!

Also habe ich angefangen nachzudenken.

Was wäre, wenn wir einen Ort hätten, an dem Christen ohne all diese Ablenkungen zusammenkommen können?

Einen Ort, an dem wir teilen können, was wir aus der Schrift lernen.

Fragen stellen.

Einander ermutigen.

Und Menschen kennenlernen, die auch versuchen, Gott näherzukommen.

DESHALB HABE ICH DEN BIBLE BUDDY FEED GEBAUT! 📖

Ich wollte einen Ort schaffen, an dem sich unsere Gespräche um Gottes Wort drehen.

Wo du ein Bibelkapitel zu Ende studierst, teilst, was du gelernt hast, und hörst, was ein anderer Gläubiger aus demselben Abschnitt mitgenommen hat.

Denn manchmal entdeckt jemand anderes etwas in der Schrift, das du komplett übersehen hast!

UND DAS IST DAS SCHÖNE DARAN, DIE BIBEL GEMEINSAM ZU STUDIEREN! 🙌🏾

In der Bible Buddy Gemeinschaft kannst du:

📖 TEILEN, WAS DU LERNST: Poste deine Gedanken, Lieblingsverse und Erkenntnisse aus deinem Bibelstudium.
💬 ANDERE GLÄUBIGE KENNENLERNEN: Stell Fragen, mach bei Diskussionen mit und lerne von den anderen.
🙏🏾 JEMAND ANDEREN ERMUTIGEN: Du weißt nie, wann etwas, das du teilst, genau das ist, was ein anderer Christ gerade hören musste.

Und über etwas habe ich in letzter Zeit viel nachgedacht.

Wir wissen alle, wie leicht man 20 oder 30 Minuten damit verbringt, durch soziale Medien zu scrollen.

ABER WAS WÄRE, WENN WIR EINEN TEIL DIESER ZEIT DAMIT VERBRINGEN, ÜBER JESUS ZU LESEN?

Stell dir vor, du öffnest deinen Feed und siehst Menschen, die teilen, was Gott ihnen heute Morgen gezeigt hat.

Jemand stellt eine Frage zu 1. Mose.

Eine andere Person teilt etwas, das sie über Jesus gelernt hat.

Und wieder jemand anderes ermutigt einen Gläubigen, der einen schweren Tag hat.

DURCH SO EINEN FEED WILL ICH SCROLLEN! 😂📖

Und genau so eine Gemeinschaft möchte ich mit dir zusammen aufbauen.

Ein Ort, an dem wir voneinander lernen, einander ermutigen und Jesus näherkommen.

💬 [TRITT DER BIBLE BUDDY GEMEINSCHAFT BEI](${APP_STORE_URL})
🤖 [Bei Google Play holen](${ANDROID_URL})

Stell dich vor, teile etwas, das du aus der Schrift lernst, oder mach bei einem Gespräch mit!

Denn Gottes Wort zu studieren ist wichtig.

ABER WIR WAREN NIE DAFÜR GEMACHT, DIESEN WEG ALLEIN ZU GEHEN. ❤️

Gottes Segen,
Louis
Pastor und Inhaber von Bible Buddy 🙏🏾`;

/**
 * Fill {{first_name}} in a German email. There is no "friend" stand-in as in
 * English: with no name the space before the token goes too, so the greeting
 * reads "Hallo," and never "Hallo ,".
 */
export function fillGerman(value: string, firstName: string | null | undefined): string {
  const name = (firstName || "").trim();
  return String(value || "").replace(/ ?\{\{\s*first_name\s*\}\}/g, name ? ` ${name}` : "");
}

export const WELCOME_SEQUENCE_DE: WelcomeStep[] = [
  {
    step: 1,
    campaignId: "welcome-1",
    subject: "Willkommen bei Bible Buddy! 📖",
    body: DAY_1,
    pendingAsset: null,
  },
  {
    step: 2,
    campaignId: "welcome-2",
    subject: "Was tust du, wenn du Gottes Wort nicht verstehst? 📖",
    body: DAY_2,
    pendingAsset: null,
  },
  {
    step: 3,
    campaignId: "welcome-3",
    subject: "Manchmal macht ein Plan es leichter 📖",
    body: DAY_3,
    pendingAsset: null,
  },
  {
    step: 4,
    campaignId: "welcome-4",
    subject: "Verstehst du, was du liest? 📖",
    body: DAY_4,
    pendingAsset: null,
  },
  {
    step: 5,
    campaignId: "welcome-5",
    subject: "Was wäre, wenn soziale Medien dich näher zu Gott bringen? 🙏🏾",
    body: DAY_5,
    pendingAsset: null,
  },
];
