// The practice of the Proto AI course lessons in the Engineering format: a puzzle that puts a
// process in order and two writing tasks per lesson, in five languages (src/content/proto-tasks.ts
// and its translations). Every language has the course's lessons with the same lines and numbers,
// every model answer meets its rules and no starter does; the server accepts the task marks and the
// lesson progress counts the tasks, the quiz, the checklist and the closed lesson.
import { describe, expect, it } from "vitest";

import { allLessons } from "@/content";
import { protoTasks as en } from "@/content/en/proto-tasks";
import { protoTasks as kk } from "@/content/kk/proto-tasks";
import { protoTasks as ky } from "@/content/ky/proto-tasks";
import { protoTasks as ru, type ProtoTasks } from "@/content/proto-tasks";
import { protoTasks as uz } from "@/content/uz/proto-tasks";
import { isLessonMark } from "@/lms/course";
import { checkId } from "@/lib/lesson-flow";
import { loadProtoTasks } from "@/lib/proto-load";
import { PROTO_TASKS, protoTaskMark, protoTaskMarks } from "@/lib/proto-marks";
import { protoLessonProgress } from "@/lib/proto-progress";
import { checkText } from "@/lib/text-check";

const languages: Record<string, ProtoTasks> = { ru, kk, en, uz, ky };
const translations = ["kk", "en", "uz", "ky"] as const;
const cyrillic = /[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]/;
// "25 000", "25,000" and "0,004" against "0.004" give the same digit groups.
const numbers = (text: string) => (text.match(/\d+/g) ?? []).sort();

// Every text of a lesson with its place, to compare languages field by field.
function fields(tasks: ProtoTasks, lessonId: string): [string, string][] {
  const lesson = tasks[lessonId];
  if (!lesson) return [];
  return [
    ["order.task", lesson.order.task],
    ...lesson.order.lines.map((line, i): [string, string] => [`order.lines[${i}]`, line]),
    ...lesson.tasks.flatMap((task, i): [string, string][] => [
      [`tasks[${i}].task`, task.task],
      [`tasks[${i}].hint`, task.hint],
      [`tasks[${i}].starter`, task.starter],
      [`tasks[${i}].sample`, task.sample],
    ]),
  ];
}

describe("Proto AI lesson practice", () => {
  it("has a puzzle and two writing tasks for every lesson in every language", () => {
    const ids = allLessons.map((lesson) => lesson.id).sort();
    for (const [locale, tasks] of Object.entries(languages)) {
      expect(Object.keys(tasks).sort(), locale).toEqual(ids);
      for (const id of ids) {
        const lesson = tasks[id]!;
        expect(lesson.tasks, `${locale} ${id}`).toHaveLength(PROTO_TASKS);
        expect(lesson.order.lines.length, `${locale} ${id}`).toBeGreaterThanOrEqual(5);
        expect(lesson.order.lines.length, `${locale} ${id}`).toBe(ru[id]!.order.lines.length);
        // Lines that read the same could swap places and still count as wrong.
        expect(new Set(lesson.order.lines).size, `${locale} ${id}`).toBe(lesson.order.lines.length);
      }
    }
  });

  it("accepts every model answer and no starter", () => {
    for (const [locale, tasks] of Object.entries(languages)) {
      for (const [id, lesson] of Object.entries(tasks)) {
        lesson.tasks.forEach((task, i) => {
          expect(checkText(task.sample, task.rules), `${locale} ${id} ${i + 1}`).toEqual([]);
          expect(
            checkText(task.starter, task.rules).length,
            `${locale} ${id} ${i + 1}`,
          ).toBeGreaterThan(0);
        });
      }
    }
  });

  it("keeps the numbers of the running case in every translation", () => {
    for (const locale of translations) {
      for (const id of Object.keys(ru)) {
        const theirs = new Map(fields(languages[locale]!, id));
        for (const [place, text] of fields(ru, id)) {
          expect(numbers(theirs.get(place) ?? ""), `${locale} ${id} ${place}`).toEqual(
            numbers(text),
          );
        }
      }
    }
  });

  it("is translated, not copied from Russian", () => {
    for (const locale of translations) {
      for (const id of Object.keys(ru)) {
        const theirs = new Map(fields(languages[locale]!, id));
        for (const [place, text] of fields(ru, id)) {
          const own = theirs.get(place) ?? "";
          // A line of Latin terms or a borrowed term («Юнит-экономика») may read the same.
          if (!cyrillic.test(text) || text.split(/\s+/).length <= 2) continue;
          expect(own, `${locale} ${id} ${place}`).not.toBe(text);
          if (locale === "en" || locale === "uz") {
            expect(cyrillic.test(own), `${locale} ${id} ${place}: ${own}`).toBe(false);
          }
        }
      }
    }
  });

  it("writes Uzbek oʻ and gʻ with U+02BB and the tutuq with U+02BC", () => {
    const text = fields(uz, "")
      .concat(Object.keys(uz).flatMap((id) => fields(uz, id)))
      .map(([, value]) => value)
      .join("\n");
    expect(text).not.toMatch(/[oOgG]['‘’`]/);
    expect(text).not.toMatch(/[oOgG]ʼ/);
    expect(text).toMatch(/oʻ/);
  });

  it("lets the server accept the task marks of every lesson", () => {
    expect(protoTaskMarks).toEqual(["task:1", "task:2"]);
    for (const lesson of allLessons) {
      for (const mark of protoTaskMarks) expect(isLessonMark(lesson.id, mark)).toBe(true);
      expect(isLessonMark(lesson.id, protoTaskMark(PROTO_TASKS))).toBe(false);
    }
  });

  it("counts a lesson's progress from its tasks, quiz, checklist and closing", () => {
    const lesson = allLessons.find((item) => (item.checklist?.length ?? 0) > 0)!;
    const empty = { completed: {}, quiz: {}, steps: {} };
    expect(protoLessonProgress(lesson, empty)).toEqual({ done: false, total: 5, count: 0 });

    const marks = [...protoTaskMarks, ...(lesson.checklist ?? []).map((_, i) => checkId(i))];
    const working = {
      completed: {},
      quiz: { [lesson.id]: { best: 6, total: 8, at: "2026-12-01T00:00:00.000Z" } },
      steps: { [lesson.id]: marks },
    };
    expect(protoLessonProgress(lesson, working)).toEqual({ done: false, total: 5, count: 4 });

    const closed = { ...empty, completed: { [lesson.id]: "2026-12-01T00:00:00.000Z" } };
    expect(protoLessonProgress(lesson, closed)).toEqual({ done: true, total: 5, count: 5 });
  });

  it("loads nothing on the server", async () => {
    // Vitest runs as the server would (import.meta.env.SSR), so the loader has no language.
    await expect(loadProtoTasks("ru")).resolves.toBeTypeOf("object");
  });
});
