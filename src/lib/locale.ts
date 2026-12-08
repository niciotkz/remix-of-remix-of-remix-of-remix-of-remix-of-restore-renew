import { createIsomorphicFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";

// The site's languages, in the order the language menu lists them. Russian is the default and
// Kazakh the second language of the university; English, Uzbek (Latin script) and Kyrgyz serve
// students from abroad and from the neighbouring countries.
export const locales = ["kk", "ru", "en", "uz", "ky"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ru";
// Short names for tight spots, full names (each written in its own language) for the menu.
export const localeNames: Record<Locale, string> = {
  kk: "Қаз",
  ru: "Рус",
  en: "Eng",
  uz: "Oʻzb",
  ky: "Кыр",
};
export const localeTitles: Record<Locale, string> = {
  kk: "Қазақша",
  ru: "Русский",
  en: "English",
  uz: "Oʻzbekcha",
  ky: "Кыргызча",
};
// Language tags with a region, for speech recognition and speech synthesis.
export const localeTags: Record<Locale, string> = {
  kk: "kk-KZ",
  ru: "ru-RU",
  en: "en-US",
  uz: "uz-UZ",
  ky: "ky-KG",
};

const LOCALE_COOKIE = "course-locale";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

export function parseLocale(value: string | null | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

export function localeFromCookieHeader(header: string): Locale {
  const match = header.match(new RegExp(`(?:^|;\\s*)${LOCALE_COOKIE}=([^;]*)`));
  return parseLocale(match?.[1]);
}

// A cookie rather than localStorage: the server has to know the language to render
// the page in it, otherwise readers would see a flash of Russian on every load.
export const getLocale = createIsomorphicFn()
  .server((): Locale => parseLocale(getCookie(LOCALE_COOKIE)))
  .client((): Locale => localeFromCookieHeader(document.cookie));

// The language lesson text is read in. Every site language has the course, and a lesson can
// also be read in English from another site language (the switch on the lesson page).
export type ContentLocale = Locale;

const LESSON_LANG_COOKIE = "lesson-lang";

// Whether the reader chose English for lessons. A cookie, like the site language,
// so the server renders the lesson in English without a flash.
export const getLessonEnglish = createIsomorphicFn()
  .server((): boolean => getCookie(LESSON_LANG_COOKIE) === "en")
  .client((): boolean =>
    new RegExp(`(?:^|;\\s*)${LESSON_LANG_COOKIE}=en(?:;|$)`).test(document.cookie),
  );

export function saveLessonEnglish(english: boolean): void {
  document.cookie = english
    ? `${LESSON_LANG_COOKIE}=en; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`
    : `${LESSON_LANG_COOKIE}=; path=/; max-age=0; samesite=lax`;
}

export function saveLocale(locale: Locale): void {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`;
  document.documentElement.lang = locale;
}
