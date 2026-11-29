/**
 * The language Bible Buddy speaks to a reader: one setting for the whole app.
 *
 * Started 2026-11-28. Louis lives in Germany and wants to hand Bible Buddy to
 * German Christians: "a German-speaking person should be able to download
 * Bible Buddy and experience the entire platform in German." English first,
 * German second; other languages are added to APP_LANGUAGES and given a
 * message file, nothing else.
 *
 * This is NOT the Bible version. A reader may run the app in German and read
 * the King James, or the reverse; that choice lives in
 * lib/bibleVersionPreference.ts. Picking German here only suggests the German
 * Bible the first time (see suggestBibleVersionFor).
 *
 * Where it is kept: on the phone (localStorage) so the app opens in the right
 * language at once, and on the account (auth user metadata, `app_language`)
 * so it follows the reader to another device. The same shape as the Bible
 * version preference, on purpose.
 *
 * It is an experiment for now. The picker in Settings is shown to admins only
 * until Louis says German is ready to be seen (GERMAN_IS_PUBLIC below).
 */

/**
 * The database client, loaded only when a choice has to reach the account.
 * Importing it at the top made every screen that shows translated text, and
 * the offline verify scripts that load those screens, need the Supabase keys.
 */
const db = () => import("../supabaseClient").then((m) => m.supabase);

export type AppLanguage = "en" | "de";

export const APP_LANGUAGES: Array<{ value: AppLanguage; name: string; englishName: string }> = [
  { value: "en", name: "English", englishName: "English" },
  { value: "de", name: "Deutsch", englishName: "German" },
];

/** German is open to everyone (Louis, 2026-11-29: "cut the switch on"). False shows the picker to admins only. */
export const GERMAN_IS_PUBLIC = true;

const KEY = "bb:app-language:v1";
const CHANGE_EVENT = "bb:app-language-changed";
const ACCOUNT_FIELD = "app_language";
/** When the choice was made (ms). The newer of the phone's and the account's wins, so the last change on ANY device is the one that sticks. */
const KEY_AT = "bb:app-language-at:v1";
const ACCOUNT_AT_FIELD = "app_language_at";

export function isAppLanguage(value: unknown): value is AppLanguage {
  return value === "en" || value === "de";
}

/**
 * The language the phone or browser itself is set to, when Bible Buddy has it
 * (German today). The iPhone and Android apps are web views, and a web view
 * reports the device's language, so a phone set to German opens Bible Buddy in
 * German without anyone being asked (Louis, 2026-11-29: "whatever language
 * their phone is in Bible Buddy will be in").
 */
export function deviceLanguage(): AppLanguage {
  if (typeof navigator === "undefined") return "en";
  const tags = [...(navigator.languages ?? []), navigator.language].filter(Boolean);
  // The first language the person ranked that we have wins, so a phone set to
  // English first and German second stays English.
  for (const tag of tags) {
    const base = String(tag).toLowerCase().split("-")[0];
    if (base === "de") return "de";
    if (base === "en") return "en";
  }
  return "en";
}

/**
 * The reader's language: the one they picked, else the one their phone is
 * set to, else English.
 */
export function readAppLanguage(): AppLanguage {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(KEY);
    if (isAppLanguage(saved)) return saved;
  } catch {
    // Blocked storage: fall through to the phone's language.
  }
  return deviceLanguage();
}

function readLocalAt(): number {
  try {
    return Number(window.localStorage.getItem(KEY_AT)) || 0;
  } catch {
    return 0;
  }
}

function writeLocal(language: AppLanguage, at?: number) {
  try {
    window.localStorage.setItem(KEY, language);
    if (at !== undefined) window.localStorage.setItem(KEY_AT, String(at));
  } catch {
    // Full or blocked storage: the language still holds for this visit.
  }
  // Screen readers, hyphenation and the browser's own translate offer all read this.
  document.documentElement.lang = language;
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

/** Hear about a change made on any screen. Returns unsubscribe. */
export function onAppLanguageChange(listener: () => void) {
  window.addEventListener(CHANGE_EVENT, listener);
  return () => window.removeEventListener(CHANGE_EVENT, listener);
}

/**
 * Copy the choice to the email list (email_subscribers.locale), which the
 * reader cannot write to directly; see app/api/preferences/language. Quietly
 * gives up when signed out or offline.
 */
function tellEmailList(language: AppLanguage, accessToken: string) {
  void fetch(`${window.location.origin}/api/preferences/language`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${accessToken}` },
    body: JSON.stringify({ language }),
  }).catch(() => {
    // The next change will try again.
  });
}

/**
 * The reader picked a language. Kept on the phone at once, told to every
 * screen that is listening, and written to the account in the background.
 */
export function saveAppLanguage(language: AppLanguage) {
  if (typeof window === "undefined" || !isAppLanguage(language)) return;
  const changed = readAppLanguage() !== language;
  const at = Date.now();
  writeLocal(language, changed ? at : undefined);
  if (!changed) return;
  void db()
    .then((supabase) => supabase.auth.getSession().then((result) => ({ supabase, ...result })))
    .then(({ supabase, data }) => {
      if (!data.session?.user) return;
      tellEmailList(language, data.session.access_token);
      return supabase.auth.updateUser({ data: { [ACCOUNT_FIELD]: language, [ACCOUNT_AT_FIELD]: at } });
    })
    .catch(() => {
      // Offline or signed out. The next change will try again.
    });
}

let pulled: Promise<void> | null = null;
let lastPullAt = 0;
let watching = false;

/**
 * Line the phone and the account up. Runs once per page load, and again when
 * the tab or app comes back to the front after a while.
 *
 * The account is the shared truth and is READ FRESH from the server (getUser),
 * not from the copy of the session the phone holds, which can be minutes
 * behind. Each side carries the time the choice was made; the newer one wins:
 *
 * - The account is newer: this device switches to it. So choosing German on the
 *   phone makes the laptop German the next time it loads or comes to the front.
 * - This device is newer: the account (and the email list) take it.
 * - A device that has never chosen takes the account's language; an account
 *   with none takes what the phone is set to.
 * - Neither side has a time (choices made before this existed): the account
 *   wins, because it is the one place every device shares.
 */
export function pullAppLanguageFromAccount(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (!watching) {
    watching = true;
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - lastPullAt < 30_000) return;
      pulled = null;
      void pullAppLanguageFromAccount();
    });
  }
  if (!pulled) {
    lastPullAt = Date.now();
    pulled = db()
      .then((supabase) => supabase.auth.getUser().then((result) => ({ supabase, ...result })))
      .then(async ({ supabase, data }) => {
        const user = data?.user;
        if (!user) return;
        const { data: sessionData } = await supabase.auth.getSession();
        const token = sessionData.session?.access_token ?? "";
        const saved = user.user_metadata?.[ACCOUNT_FIELD];
        const savedAt = Number(user.user_metadata?.[ACCOUNT_AT_FIELD]) || 0;
        let phoneChoice: string | null = null;
        try {
          phoneChoice = window.localStorage.getItem(KEY);
        } catch {
          phoneChoice = null;
        }
        const phoneAt = readLocalAt();

        if (!isAppLanguage(phoneChoice)) {
          // This device has never been told a language.
          if (isAppLanguage(saved)) {
            writeLocal(saved, savedAt);
            return;
          }
          const detected = deviceLanguage();
          if (detected !== "en") {
            const at = Date.now();
            writeLocal(detected, at);
            if (token) tellEmailList(detected, token);
            await supabase.auth.updateUser({ data: { [ACCOUNT_FIELD]: detected, [ACCOUNT_AT_FIELD]: at } });
          }
          return;
        }

        if (isAppLanguage(saved) && saved === phoneChoice) {
          // Same language: just keep the times in step.
          if (savedAt > phoneAt) writeLocal(saved, savedAt);
          return;
        }

        if (isAppLanguage(saved) && savedAt >= phoneAt) {
          // The account's choice is the newer one (or neither has a time): follow it.
          writeLocal(saved, savedAt);
          return;
        }

        // This device's choice is the newer one: the account and the email list catch up.
        if (phoneChoice !== "en" || isAppLanguage(saved)) {
          const at = phoneAt || Date.now();
          if (phoneAt === 0) writeLocal(phoneChoice, at);
          if (token) tellEmailList(phoneChoice, token);
          await supabase.auth.updateUser({ data: { [ACCOUNT_FIELD]: phoneChoice, [ACCOUNT_AT_FIELD]: at } });
        }
      })
      .catch(() => {
        // Offline or no session: the phone's own choice stands.
      });
  }
  return pulled;
}

/** Dates and numbers follow the language: 28. November 2026, 1.234. */
export function localeFor(language: AppLanguage): string {
  return language === "de" ? "de-DE" : "en-US";
}
