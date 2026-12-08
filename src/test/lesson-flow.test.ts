import { describe, expect, it } from "vitest";

import { englishLessonIds, getContent } from "@/content";
import {
  checkId,
  flowProgress,
  lessonFlow,
  markableIds,
  quizPassMark,
  quizPassed,
  splitStep,
  type FlowState,
} from "@/lib/lesson-flow";
import { emptyProgress, withStep } from "@/lib/progress";

const ru = getContent("ru");
const translations = ["kk", "en", "uz", "ky"] as const;
const m1 = ru.modules[0]!;
const lesson = m1.lessons[0]!;
const flow = lessonFlow(lesson, "ru")!;
// Lessons written as a route of steps: all of module 1 and the rewritten lessons of module 2.
const staged = ru.allLessons.filter((item) => lessonFlow(item, "ru"));

describe("Lesson flow", () => {
  it("reads the step from a prefix in either language", () => {
    expect(splitStep("Шаг 2. Оцените каждую проблему", "ru")).toEqual({
      step: 2,
      text: "Оцените каждую проблему",
    });
    expect(splitStep("2-қадам. Әр мәселені бағалаңыз", "kk")).toEqual({
      step: 2,
      text: "Әр мәселені бағалаңыз",
    });
    expect(splitStep("Step 2. Score each problem", "en").step).toBe(2);
    expect(splitStep("2-qadam. Har bir muammoni baholang", "uz").step).toBe(2);
    expect(splitStep("2-кадам. Ар бир көйгөйдү баалаңыз", "ky").step).toBe(2);
    // A lesson not translated yet is shown in Russian: its steps still count.
    expect(splitStep("Шаг 2. Оцените каждую проблему", "uz").step).toBe(2);
    expect(splitStep("Зачем этот урок", "ru").step).toBeNull();
  });

  it("takes every staged lesson in stages: intro, five steps, reference, check, quiz, finish", () => {
    expect(staged.length).toBeGreaterThan(m1.lessons.length);
    for (const item of staged) {
      const kinds = lessonFlow(item, "ru")?.map((stage) => stage.kind);
      expect(kinds, item.id).toEqual([
        "intro",
        ...Array.from({ length: 5 }, () => "step"),
        "tools",
        "check",
        "quiz",
        "finish",
      ]);
    }
  });

  it("gives every practice step and homework task of a staged lesson to a step", () => {
    for (const item of staged) {
      const steps = (lessonFlow(item, "ru") ?? []).flatMap((stage) =>
        stage.kind === "step" ? [stage] : [],
      );
      for (const text of [...item.practice.steps, ...(item.homework ?? [])]) {
        expect(splitStep(text, "ru").step, `${item.id}: ${text}`).not.toBeNull();
      }
      expect(steps.flatMap((stage) => stage.tasks)).toHaveLength(item.practice.steps.length);
      expect(steps.flatMap((stage) => stage.homework)).toHaveLength(item.homework?.length ?? 0);
      // The minutes of the tasks still add up to the announced practice time.
      const minutes = steps.flatMap((stage) => stage.tasks).map((task) => task.minutes ?? 0);
      expect(minutes.reduce((sum, value) => sum + value, 0)).toBe(item.practice.minutes);
    }
  });

  it.each(translations)(
    "builds the same stages, checks, workshop and quiz answers in the %s text",
    (locale) => {
      const pick = (code: "ru" | (typeof translations)[number]) => {
        const set = getContent(code);
        return set.allLessons.map((item) => ({
          id: item.id,
          stages: lessonFlow(item, code)?.map((stage) =>
            stage.kind === "step"
              ? [stage.id, stage.blocks.length, stage.tasks.length, stage.homework.length]
              : [stage.id, "blocks" in stage ? stage.blocks.length : 0],
          ),
          marks: markableIds(item, code),
          quiz: item.quiz.map((q) => [q.options.length, q.correct]),
          checks: set.checks[item.id]?.map((q) => [q.options.length, q.correct]),
          studio: set.studio[item.id]?.map((s) => [s.example.length, s.fields.map((f) => f.id)]),
          terms: item.terms.length,
          templates: item.templates?.length,
          checklist: item.checklist?.length,
          mistakes: item.mistakes?.length,
        }));
      };
      expect(pick(locale)).toEqual(pick("ru"));
    },
  );

  it("offers the English text of every lesson translated into English", () => {
    const en = getContent("en");
    const translated = en.modules
      .filter((mod, i) => mod !== ru.modules[i])
      .flatMap((mod) => mod.lessons.map((item) => item.id));
    expect([...englishLessonIds]).toEqual(translated);
    expect(translated).toEqual(expect.arrayContaining(m1.lessons.map((item) => item.id)));
  });

  it("leaves a lesson without steps to the one-page view", () => {
    // Every course lesson is staged now, so a copy without step headings stands in for one.
    const plain = { ...lesson, theory: [{ h: "Теория без шагов", p: ["Текст."] }] };
    expect(lessonFlow(plain, "ru")).toBeNull();
    expect(markableIds(plain, "ru")).toEqual([]);
  });

  it("counts the quiz from 70% of correct answers", () => {
    expect(quizPassMark(7)).toBe(5);
    expect(quizPassMark(6)).toBe(5);
    expect(quizPassed({ best: 4, total: 7, at: "" })).toBe(false);
    expect(quizPassed({ best: 5, total: 7, at: "" })).toBe(true);
    expect(quizPassed(undefined)).toBe(false);
  });

  it("follows a reader through the stages to a lesson that can be finished", () => {
    let state: FlowState = emptyProgress();
    expect(flowProgress(lesson, flow, state)).toMatchObject({ count: 0, ready: false });
    expect(flowProgress(lesson, flow, state).next?.id).toBe("intro");

    for (const id of ["intro", "step-1", "step-2", "step-3", "step-4", "step-5", "tools"]) {
      state = withStep(state, lesson.id, id, true);
    }
    expect(flowProgress(lesson, flow, state).next?.id).toBe("check");

    // The self-check closes only when every line is ticked.
    const lines = lesson.checklist!.map((_, index) => checkId(index));
    for (const id of lines.slice(1)) state = withStep(state, lesson.id, id, true);
    expect(flowProgress(lesson, flow, state).next?.id).toBe("check");
    state = withStep(state, lesson.id, lines[0]!, true);
    expect(flowProgress(lesson, flow, state).next?.id).toBe("quiz");

    state = { ...state, quiz: { [lesson.id]: { best: 5, total: 7, at: "" } } };
    const ready = flowProgress(lesson, flow, state);
    expect(ready).toMatchObject({ count: flow.length - 1, ready: true });
    expect(ready.next?.id).toBe("finish");

    state = { ...state, completed: { [lesson.id]: "2026-11-12T00:00:00Z" } };
    expect(flowProgress(lesson, flow, state)).toMatchObject({ count: flow.length, next: null });
  });

  it("treats a lesson closed before stages existed as done in full", () => {
    const state = { ...emptyProgress(), completed: { [lesson.id]: "2026-11-01T00:00:00Z" } };
    expect(flowProgress(lesson, flow, state).count).toBe(flow.length);
  });

  it("removes a mark again", () => {
    let state = withStep(emptyProgress(), lesson.id, "intro", true);
    state = withStep(state, lesson.id, "intro", true);
    expect(state.steps[lesson.id]).toEqual(["intro"]);
    expect(withStep(state, lesson.id, "intro", false).steps[lesson.id]).toEqual([]);
  });

  it("gives every step of a staged lesson a workshop with the same fields in every language", () => {
    for (const item of staged) {
      const steps = ru.studio[item.id];
      expect(steps, item.id).toHaveLength(5);
      for (const step of steps ?? []) {
        expect(step.example.length).toBeGreaterThan(0);
        expect(step.fields.length).toBeGreaterThan(0);
        expect(new Set(step.fields.map((field) => field.id)).size).toBe(step.fields.length);
      }
    }
    const shape = (locale: "ru" | (typeof translations)[number]) =>
      Object.entries(getContent(locale).studio).map(([id, steps]) => [
        id,
        steps.map((step) => [step.example.length, step.fields.map((field) => field.id)]),
      ]);
    for (const locale of translations) expect(shape(locale), locale).toEqual(shape("ru"));
  });

  it("asks one quick question per step, with the same answer in every language", () => {
    for (const item of staged) {
      const questions = ru.checks[item.id];
      expect(questions, item.id).toHaveLength(5);
      for (const question of questions ?? []) {
        expect(question.options[question.correct], question.q).toBeDefined();
      }
    }
    const shape = (locale: "ru" | (typeof translations)[number]) =>
      Object.entries(getContent(locale).checks).map(([id, questions]) => [
        id,
        questions.map((question) => [question.options.length, question.correct]),
      ]);
    for (const locale of translations) expect(shape(locale), locale).toEqual(shape("ru"));
  });
});
