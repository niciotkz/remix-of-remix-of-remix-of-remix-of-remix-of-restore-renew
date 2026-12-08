import type { ContentLocale } from "@/lib/locale";

import { enGrading, enSafetyRules, enTracks } from "./en/course";
import { enLlmSim } from "./en/llm-sim";
import { m1 as enM1 } from "./en/m1";
import { m1Checks as enChecks } from "./en/m1-checks";
import { m1Studio as enStudio } from "./en/m1-studio";
import { m2 as enM2 } from "./en/m2";
import { m2Checks as enChecks2 } from "./en/m2-checks";
import { m2Studio as enStudio2 } from "./en/m2-studio";
import { m3 as enM3 } from "./en/m3";
import { m3Checks as enChecks3 } from "./en/m3-checks";
import { m3Studio as enStudio3 } from "./en/m3-studio";
import { m4 as enM4 } from "./en/m4";
import { m4Checks as enChecks4 } from "./en/m4-checks";
import { m4Studio as enStudio4 } from "./en/m4-studio";
import { m5 as enM5 } from "./en/m5";
import { m5Checks as enChecks5 } from "./en/m5-checks";
import { m5Studio as enStudio5 } from "./en/m5-studio";
import { enSyllabus } from "./en/syllabus";

import { kkGrading, kkModules, kkSafetyRules } from "./kk";
import { kkLlmSim } from "./kk/llm-sim";
import { m1Checks as kkChecks } from "./kk/m1-checks";
import { m1Studio as kkStudio } from "./kk/m1-studio";
import { m2Checks as kkChecks2 } from "./kk/m2-checks";
import { m2Studio as kkStudio2 } from "./kk/m2-studio";
import { m3Checks as kkChecks3 } from "./kk/m3-checks";
import { m3Studio as kkStudio3 } from "./kk/m3-studio";
import { m4Checks as kkChecks4 } from "./kk/m4-checks";
import { m4Studio as kkStudio4 } from "./kk/m4-studio";
import { m5Checks as kkChecks5 } from "./kk/m5-checks";
import { m5Studio as kkStudio5 } from "./kk/m5-studio";
import { kkSyllabus } from "./kk/syllabus";
import { kkTracks } from "./kk/tracks";
import { kyGrading, kySafetyRules, kyTracks } from "./ky/course";
import { kyLlmSim } from "./ky/llm-sim";
import { m1 as kyM1 } from "./ky/m1";
import { m1Checks as kyChecks } from "./ky/m1-checks";
import { m1Studio as kyStudio } from "./ky/m1-studio";
import { m2 as kyM2 } from "./ky/m2";
import { m2Checks as kyChecks2 } from "./ky/m2-checks";
import { m2Studio as kyStudio2 } from "./ky/m2-studio";
import { m3 as kyM3 } from "./ky/m3";
import { m3Checks as kyChecks3 } from "./ky/m3-checks";
import { m3Studio as kyStudio3 } from "./ky/m3-studio";
import { m4 as kyM4 } from "./ky/m4";
import { m4Checks as kyChecks4 } from "./ky/m4-checks";
import { m4Studio as kyStudio4 } from "./ky/m4-studio";
import { m5 as kyM5 } from "./ky/m5";
import { m5Checks as kyChecks5 } from "./ky/m5-checks";
import { m5Studio as kyStudio5 } from "./ky/m5-studio";
import { kySyllabus } from "./ky/syllabus";
import { uzGrading, uzSafetyRules, uzTracks } from "./uz/course";
import { uzLlmSim } from "./uz/llm-sim";
import { m1 as uzM1 } from "./uz/m1";
import { m1Checks as uzChecks } from "./uz/m1-checks";
import { m1Studio as uzStudio } from "./uz/m1-studio";
import { m2 as uzM2 } from "./uz/m2";
import { m2Checks as uzChecks2 } from "./uz/m2-checks";
import { m2Studio as uzStudio2 } from "./uz/m2-studio";
import { m3 as uzM3 } from "./uz/m3";
import { m3Checks as uzChecks3 } from "./uz/m3-checks";
import { m3Studio as uzStudio3 } from "./uz/m3-studio";
import { m4 as uzM4 } from "./uz/m4";
import { m4Checks as uzChecks4 } from "./uz/m4-checks";
import { m4Studio as uzStudio4 } from "./uz/m4-studio";
import { m5 as uzM5 } from "./uz/m5";
import { m5Checks as uzChecks5 } from "./uz/m5-checks";
import { m5Studio as uzStudio5 } from "./uz/m5-studio";
import { uzSyllabus } from "./uz/syllabus";
import { llmSim } from "./llm-sim";
import { syllabus } from "./syllabus";
import { tracks } from "./tracks";
import { m1 } from "./m1";
import { m1Checks } from "./m1-checks";
import { m1Studio } from "./m1-studio";
import { m2 } from "./m2";
import { m2Checks } from "./m2-checks";
import { m2Studio } from "./m2-studio";
import { m3 } from "./m3";
import { m3Checks } from "./m3-checks";
import { m3Studio } from "./m3-studio";
import { m4 } from "./m4";
import { m4Checks } from "./m4-checks";
import { m4Studio } from "./m4-studio";
import { m5 } from "./m5";
import { m5Checks } from "./m5-checks";
import { m5Studio } from "./m5-studio";
import type { GradingRow, Module, SimContent, Syllabus, Track } from "./types";

export const modules: Module[] = [m1, m2, m3, m4, m5];
export const allLessons = withModule(modules);
// The workshop steps of the lessons that have one, by lesson id.
export const studio: Readonly<Record<string, (typeof m1Studio)[string]>> = {
  ...m1Studio,
  ...m2Studio,
  ...m3Studio,
  ...m4Studio,
  ...m5Studio,
};
// One quick question for every workshop step, by lesson id.
export const checks: Readonly<Record<string, (typeof m1Checks)[string]>> = {
  ...m1Checks,
  ...m2Checks,
  ...m3Checks,
  ...m4Checks,
  ...m5Checks,
};
export const totalHours = allLessons.reduce((s, l) => s + l.hours, 0);

// An opening quote is not part of the term: «Белое пятно» sorts and groups under «Б».
export const glossaryKey = (term: string) => term.replace(/^[«“"]/, "");

export const safetyRules = [
  "Только обезличенные или синтетические данные — в приложении и в чате с агентом.",
  "Ключи, пароли и строки подключения — только в переменных окружения.",
  "Доступ агента — только к нужному репозиторию (минимальные права).",
  "Результат ИИ «непроверенный», пока вы его не проверили.",
  "Необратимые действия — только с подтверждением человека.",
  "Ведите журнал работы с агентом и честно раскрывайте использование ИИ.",
];

export const grading: readonly GradingRow[] = [
  ["Паспорт проблемы, аналоги, гипотеза", 10, "Урок 3"],
  ["Контекст проекта и журнал работы с агентом", 10, "Урок 8"],
  ["MVP и промежуточная защита", 15, "Урок 9"],
  ["Отчёт о верификации и тестировании", 15, "Урок 10"],
  ["Итоговый прототип", 25, "Урок 11"],
  ["Защита и понимание архитектуры", 10, "Урок 12"],
  ["Апробация и подтверждение новизны", 15, "Урок 14"],
];

function withModule(list: Module[]) {
  return list.flatMap((m) => m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleCode: m.code })));
}

// Each alphabet's own order, written out: browser collation differs between engines and could
// make the server and a visitor's browser sort the glossary differently. Digraphs that are one
// letter (Uzbek oʻ, gʻ, sh, ch) are mapped to a single character first.
function alphabetOrder(order: string, digraphs: readonly (readonly [string, string])[] = []) {
  const key = (term: string) => {
    let word = glossaryKey(term).toLowerCase();
    for (const [pair, letter] of digraphs) word = word.replaceAll(pair, letter);
    return [...word].map((char) => String.fromCharCode(order.indexOf(char) + 2)).join("");
  };
  return (a: string, b: string) => {
    const [left, right] = [key(a), key(b)];
    return left < right ? -1 : left > right ? 1 : 0;
  };
}

const latin = "abcdefghijklmnopqrstuvwxyz";
const compare = {
  ru: (a: string, b: string) => glossaryKey(a).localeCompare(glossaryKey(b), "ru"),
  // Kazakh puts І after И and Ү before Ұ, which browser collation does not.
  kk: alphabetOrder(`0123456789аәбвгғдеёжзийкқлмнңоөпрстуұүфхһцчшщъыіьэюя${latin}`),
  en: alphabetOrder(`0123456789${latin}абвгдеёжзийклмнопрстуфхцчшщъыьэюя`),
  // The Uzbek Latin alphabet ends with oʻ, gʻ, sh, ch after z.
  uz: alphabetOrder("0123456789abdefghijklmnopqrstuvxyz\u0001\u0002\u0003\u0004cw", [
    ["oʻ", "\u0001"],
    ["gʻ", "\u0002"],
    ["sh", "\u0003"],
    ["ch", "\u0004"],
  ]),
  ky: alphabetOrder(`0123456789абвгдеёжзийклмнңоөпрстуүфхцчшщъыьэюя${latin}`),
} satisfies Record<ContentLocale, (a: string, b: string) => number>;

type Parts = {
  modules: Module[];
  studio: typeof studio;
  checks: typeof checks;
  syllabus: Syllabus;
  tracks: readonly Track[];
  safetyRules: string[];
  grading: readonly GradingRow[];
  llmSim: SimContent;
  compare: (a: string, b: string) => number;
};

function build({ compare: order, ...parts }: Parts) {
  const lessons = withModule(parts.modules);
  return {
    ...parts,
    allLessons: lessons,
    totalHours: lessons.reduce((s, l) => s + l.hours, 0),
    glossary: parts.modules
      .flatMap((m) =>
        m.lessons.flatMap((l) => l.terms.map(([t, d]) => ({ t, d, code: m.code, lessonId: l.id }))),
      )
      .sort((a, b) => order(a.t, b.t)),
    templates: parts.modules.flatMap((m) =>
      m.lessons.flatMap((l) =>
        (l.templates ?? []).map((t) => ({ ...t, code: m.code, lessonId: l.id, lesson: l.title })),
      ),
    ),
  };
}

const ruParts: Omit<Parts, "compare"> = {
  modules,
  studio,
  checks,
  syllabus,
  tracks,
  safetyRules,
  grading,
  llmSim,
};

// Every site language has all five modules. A language that adds a module later than Russian
// shows the Russian one in its place until it is translated.
const enModules: Module[] = [enM1, enM2, enM3, enM4, enM5];
const uzModules: Module[] = [uzM1, uzM2, uzM3, uzM4, uzM5];
const kyModules: Module[] = [kyM1, kyM2, kyM3, kyM4, kyM5];

const content = {
  ru: build({ ...ruParts, compare: compare.ru }),
  kk: build({
    modules: kkModules,
    studio: {
      ...kkStudio,
      ...kkStudio2,
      ...kkStudio3,
      ...kkStudio4,
      ...kkStudio5,
    } as typeof studio,
    checks: {
      ...kkChecks,
      ...kkChecks2,
      ...kkChecks3,
      ...kkChecks4,
      ...kkChecks5,
    } as typeof checks,
    syllabus: kkSyllabus,
    tracks: kkTracks,
    safetyRules: kkSafetyRules,
    grading: kkGrading,
    llmSim: kkLlmSim,
    compare: compare.kk,
  }),
  en: build({
    ...ruParts,
    modules: enModules,
    studio: {
      ...studio,
      ...enStudio,
      ...enStudio2,
      ...enStudio3,
      ...enStudio4,
      ...enStudio5,
    } as typeof studio,
    checks: {
      ...checks,
      ...enChecks,
      ...enChecks2,
      ...enChecks3,
      ...enChecks4,
      ...enChecks5,
    } as typeof checks,
    syllabus: enSyllabus,
    tracks: enTracks,
    safetyRules: enSafetyRules,
    grading: enGrading,
    llmSim: enLlmSim,
    compare: compare.en,
  }),
  uz: build({
    ...ruParts,
    modules: uzModules,
    studio: {
      ...studio,
      ...uzStudio,
      ...uzStudio2,
      ...uzStudio3,
      ...uzStudio4,
      ...uzStudio5,
    } as typeof studio,
    checks: {
      ...checks,
      ...uzChecks,
      ...uzChecks2,
      ...uzChecks3,
      ...uzChecks4,
      ...uzChecks5,
    } as typeof checks,
    syllabus: uzSyllabus,
    tracks: uzTracks,
    safetyRules: uzSafetyRules,
    grading: uzGrading,
    llmSim: uzLlmSim,
    compare: compare.uz,
  }),
  ky: build({
    ...ruParts,
    modules: kyModules,
    studio: {
      ...studio,
      ...kyStudio,
      ...kyStudio2,
      ...kyStudio3,
      ...kyStudio4,
      ...kyStudio5,
    } as typeof studio,
    checks: {
      ...checks,
      ...kyChecks,
      ...kyChecks2,
      ...kyChecks3,
      ...kyChecks4,
      ...kyChecks5,
    } as typeof checks,
    syllabus: kySyllabus,
    tracks: kyTracks,
    safetyRules: kySafetyRules,
    grading: kyGrading,
    llmSim: kyLlmSim,
    compare: compare.ky,
  }),
} satisfies Record<ContentLocale, ReturnType<typeof build>>;

export const glossary = content.ru.glossary;
export const templates = content.ru.templates;

// The lessons a reader can switch to English from another site language.
export const englishLessonIds: ReadonlySet<string> = new Set(
  enModules.filter((m) => !modules.includes(m)).flatMap((m) => m.lessons.map((l) => l.id)),
);

export function getContent(locale: ContentLocale) {
  return content[locale];
}
