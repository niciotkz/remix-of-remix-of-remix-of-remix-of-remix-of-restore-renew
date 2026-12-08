import { describe, expect, it } from "vitest";

import { aieCode } from "@/content/aie-code";
import { aieLessons } from "@/content/aie-lessons";
import { aieMaterials } from "@/content/aie-materials";
import { aieOutline } from "@/content/aie-outline";
import {
  LAST_WEEK,
  lessonsOfModule,
  MODULE_COUNT,
  SEMESTER_COUNT,
  semesterOfModule,
  semesterOfWeek,
  semesterWeeks,
} from "@/lib/aie";
import {
  AIE_ID,
  AIE_LESSONS,
  AIE_PRODUCT_ITEMS,
  AIE_TASKS,
  isEngineeringMark,
  lessonMark,
  productMark,
  quizMark,
  taskMark,
} from "@/lib/engineering-marks";

// The course is in Russian for now (src/content/aie-lessons.ts and aie-outline.ts); the Python of
// every example, prediction and task is run in Python 3 before publishing (see aie-code.ts).
describe("Proto AI Engineering", () => {
  it("lists the lessons of the code in the marks module, one a week for two semesters", () => {
    expect(aieCode.map((lesson) => lesson.id)).toEqual([...AIE_LESSONS]);
    expect(aieCode.map((lesson) => lesson.week)).toEqual(aieCode.map((_, i) => i + 1));
    expect(LAST_WEEK).toBe(30);
    expect(MODULE_COUNT).toBe(9);
    expect(SEMESTER_COUNT).toBe(2);
    expect(semesterWeeks(0)).toEqual({ rk1: 7, last: 15 });
    expect(semesterWeeks(1)).toEqual({ rk1: 22, last: 30 });
    const modules = aieCode.map((lesson) => lesson.module);
    expect(modules).toEqual([...modules].sort((a, b) => a - b));
    // A module never spans two semesters.
    for (let m = 0; m < MODULE_COUNT; m++) {
      const lessons = lessonsOfModule(m);
      expect(lessons.length, `module ${m + 1}`).toBeGreaterThan(0);
      for (const lesson of lessons) {
        expect(semesterOfWeek(lesson.week), lesson.id).toBe(semesterOfModule(m));
      }
    }
  });

  it("gives every lesson its examples, tasks, quiz and product step", () => {
    for (const lesson of aieCode) {
      const text = aieLessons[lesson.id];
      if (!text) throw new Error(`${lesson.id} has no text`);
      expect(text.blocks.length, lesson.id).toBe(lesson.examples.length);
      expect(lesson.practice.length, lesson.id).toBe(AIE_TASKS);
      expect(text.practice.length, lesson.id).toBe(AIE_TASKS);
      expect(lesson.product, lesson.id).toBe(AIE_PRODUCT_ITEMS);
      expect(text.quiz.length, lesson.id).toBe(lesson.quiz.length);
      text.quiz.forEach((question, i) => {
        const answer = question.options[lesson.quiz[i] ?? -1];
        expect(answer, `${lesson.id} quiz ${i + 1}`).toBeDefined();
      });
      // The right answer does not always sit in the same place.
      expect(new Set(lesson.quiz).size, lesson.id).toBeGreaterThan(1);
      expect(aieOutline.lessons[lesson.id]?.checklist.length, lesson.id).toBe(lesson.product);
    }
    expect(Object.keys(aieLessons)).toEqual([...AIE_LESSONS]);
    expect(Object.keys(aieOutline.lessons)).toEqual([...AIE_LESSONS]);
    expect(aieOutline.modules).toHaveLength(MODULE_COUNT);
    expect(aieOutline.semesters).toHaveLength(SEMESTER_COUNT);
  });

  it("accepts the course's marks and nothing else", () => {
    for (const id of AIE_LESSONS) {
      expect(isEngineeringMark(AIE_ID, lessonMark(id))).toBe(true);
      expect(isEngineeringMark(AIE_ID, quizMark(id))).toBe(true);
      expect(isEngineeringMark(AIE_ID, taskMark(id, AIE_TASKS - 1))).toBe(true);
      expect(isEngineeringMark(AIE_ID, taskMark(id, AIE_TASKS))).toBe(false);
      expect(isEngineeringMark(AIE_ID, productMark(id, AIE_PRODUCT_ITEMS - 1))).toBe(true);
      expect(isEngineeringMark(AIE_ID, productMark(id, AIE_PRODUCT_ITEMS))).toBe(false);
    }
    expect(isEngineeringMark(AIE_ID, "l:nope")).toBe(false);
    expect(isEngineeringMark("eng.python", lessonMark("python"))).toBe(false);
  });

  it("cites sources only in lessons that exist", () => {
    for (const material of aieMaterials) {
      expect(material.url, material.title).toMatch(/^https:\/\//);
      expect(material.lessons.length, material.title).toBeGreaterThan(0);
      for (const id of material.lessons) expect(AIE_LESSONS, material.title).toContain(id);
    }
  });
});
