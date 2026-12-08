// Proto AI Engineering, the AI engineering course (/engineering): the lessons in order, progress
// read from the marks (lib/engineering-marks.ts), the next lesson, the quiz review and the text in
// the reader's language. The text is imported dynamically and never on the server, so the Worker
// carries none of it; the routes render in the browser only (ssr: false). The course is in Russian
// for now, so every site language loads the Russian text and outline.
import { aieCode } from "@/content/aie-code";
import type { AieOutline, EngLessonPlan, EngLessonTexts } from "@/content/eng-lessons";
import type { ContentLocale } from "@/lib/locale";

import { lessonMark, productMark, quizMark, taskMark } from "./engineering-marks";

export const aieLessons: readonly EngLessonPlan[] = aieCode;
export const findLesson = (lessonId: string) => aieCode.find((lesson) => lesson.id === lessonId);
export const lessonsOfModule = (module: number) =>
  aieCode.filter((lesson) => lesson.module === module);
export const MODULE_COUNT = Math.max(...aieCode.map((lesson) => lesson.module)) + 1;
export const LAST_WEEK = Math.max(...aieCode.map((lesson) => lesson.week));
// Two semesters of 15 weeks. In each the first midterm follows its 7th week, the second midterm
// and the exam its last; the exam of the second is the Production Readiness Review.
export const SEMESTER_WEEKS = 15;
export const RK1_WEEK = 7;
export const SEMESTER_COUNT = Math.ceil(LAST_WEEK / SEMESTER_WEEKS);
export const semesterOfWeek = (week: number) => Math.floor((week - 1) / SEMESTER_WEEKS);
export const semesterOfModule = (module: number) =>
  semesterOfWeek(lessonsOfModule(module)[0]?.week ?? 1);
export const semesterWeeks = (semester: number) => ({
  rk1: semester * SEMESTER_WEEKS + RK1_WEEK,
  last: Math.min((semester + 1) * SEMESTER_WEEKS, LAST_WEEK),
});

export type AieLessonState = {
  done: boolean;
  quiz: boolean;
  tasks: boolean[];
  product: boolean[];
};

export function lessonState(steps: readonly string[], lesson: EngLessonPlan): AieLessonState {
  const has = new Set(steps);
  return {
    done: has.has(lessonMark(lesson.id)),
    quiz: has.has(quizMark(lesson.id)),
    tasks: lesson.practice.map((_, i) => has.has(taskMark(lesson.id, i))),
    product: Array.from({ length: lesson.product }, (_, i) => has.has(productMark(lesson.id, i))),
  };
}

export function courseProgress(steps: readonly string[]) {
  const states = aieCode.map((lesson) => lessonState(steps, lesson));
  return {
    done: states.filter((state) => state.done).length,
    total: aieCode.length,
    product: states.reduce((sum, state) => sum + state.product.filter(Boolean).length, 0),
    productTotal: aieCode.reduce((sum, lesson) => sum + lesson.product, 0),
  };
}

// The first lesson not closed yet; null once the course is done.
export const nextLesson = (steps: readonly string[]) =>
  aieCode.find((lesson) => !steps.includes(lessonMark(lesson.id))) ?? null;

// The quiz brings back a question from the lessons two and five back, as in the Proto AI course.
export function reviewSources(lessonId: string): EngLessonPlan[] {
  const index = aieCode.findIndex((lesson) => lesson.id === lessonId);
  return [2, 5].flatMap((distance) => {
    const source = index - distance >= 0 ? aieCode[index - distance] : undefined;
    return source ? [source] : [];
  });
}

type Loaders<T> = Readonly<Record<ContentLocale, () => Promise<T>>>;

// One text for every language until the translations are written; the imports stay inside the
// browser branch so that the server build drops them.
const everyLocale = <T>(load: () => Promise<T>): Loaders<T> => ({
  ru: load,
  kk: load,
  en: load,
  uz: load,
  ky: load,
});

const lessonTexts: Loaders<EngLessonTexts> | null = import.meta.env.SSR
  ? null
  : everyLocale(() => import("@/content/aie-lessons").then((module) => module.aieLessons));

const outlines: Loaders<AieOutline> | null = import.meta.env.SSR
  ? null
  : everyLocale(() => import("@/content/aie-outline").then((module) => module.aieOutline));

export const loadLessonTexts = (locale: ContentLocale) =>
  lessonTexts ? lessonTexts[locale]() : Promise.resolve(null);

export const loadOutline = (locale: ContentLocale) =>
  outlines ? outlines[locale]() : Promise.resolve(null);

// What the course and lesson routes need before they render. Their loaders import this module
// dynamically, so the route tree that every page loads carries none of the course.
export async function coursePage(locale: ContentLocale) {
  const outline = await loadOutline(locale);
  return outline ? { outline } : null;
}

export async function lessonPage(locale: ContentLocale, lessonId: string) {
  const lesson = findLesson(lessonId);
  if (!lesson) return null;
  const [outline, texts] = await Promise.all([loadOutline(locale), loadLessonTexts(locale)]);
  const text = texts?.[lesson.id];
  if (!outline || !texts || !text) return null;
  const review = reviewSources(lesson.id).map(
    (source) => [source.id, texts[source.id]?.quiz ?? []] as const,
  );
  return { lessonId: lesson.id, outline, text, review: Object.fromEntries(review) };
}
