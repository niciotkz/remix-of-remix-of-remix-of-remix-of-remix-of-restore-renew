import { rootRouteId, useRouteContext, useRouter } from "@tanstack/react-router";
import { createContext, useCallback, useContext } from "react";

import { getContent } from "@/content";
import { saveLocale, type ContentLocale, type Locale } from "@/lib/locale";
import { ui } from "@/lib/ui-strings";
import { lmsStrings } from "@/lms/strings";

// A lesson read in English (module 1) wraps its page in this, so everything inside it reads
// English text; the site language, links and the rest of the platform stay as they are.
const EnglishLesson = createContext(false);
export const EnglishLessonProvider = EnglishLesson.Provider;

// Translated text has a different length, so without this a language switch moves the reader
// to another part of a long lesson. Returns a callback that restores the same spot.
function rememberReadingPosition() {
  const middle = window.innerHeight / 2;
  const above = [...document.querySelectorAll("section[id]")].filter(
    (item) => item.getBoundingClientRect().top <= middle,
  );
  // Sections can nest, so take the innermost one under the middle of the screen.
  const section =
    above.reverse().find((item) => item.getBoundingClientRect().bottom >= middle) ?? above[0];
  if (!section) return () => {};

  const before = section.getBoundingClientRect();
  const progress = -before.top / before.height;
  return () => {
    const after = section.getBoundingClientRect();
    window.scrollBy({ top: after.top + progress * after.height, behavior: "instant" });
  };
}

export function useI18n() {
  const router = useRouter();
  const locale: Locale = useRouteContext({
    from: rootRouteId,
    select: (context) => context.locale,
  });

  const setLocale = useCallback(
    (next: Locale) => {
      saveLocale(next);
      const restorePosition = rememberReadingPosition();
      // Re-runs beforeLoad, loaders and head, so page content and titles switch together.
      void router.invalidate().then(() => requestAnimationFrame(restorePosition));
    },
    [router],
  );

  const english = useContext(EnglishLesson);
  // The language of the text on screen: English inside an English lesson, else the site's.
  const contentLocale: ContentLocale = english ? "en" : locale;
  return english
    ? { locale, contentLocale, setLocale, t: ui.en, lms: lmsStrings.en, content: getContent("en") }
    : {
        locale,
        contentLocale,
        setLocale,
        t: ui[locale],
        lms: lmsStrings[locale],
        content: getContent(locale),
      };
}
