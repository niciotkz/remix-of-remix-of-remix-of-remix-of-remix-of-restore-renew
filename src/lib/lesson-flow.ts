import type { Lesson, TheoryBlock } from "@/content/types";
import type { ContentLocale } from "@/lib/locale";
import type { QuizRecord } from "@/lib/progress";

// A lesson whose text is written as a route of steps is taken in stages: an introduction, the
// steps, a reference page, a self-check, the quiz and the finish. The text marks what belongs
// to a step with a prefix: "Шаг 2. …" in Russian, "2-қадам. …" in Kazakh, "Step 2. …" in English,
// "2-qadam. …" in Uzbek and "2-кадам. …" in Kyrgyz.
const stepPrefix: Record<ContentLocale, RegExp> = {
  ru: /^Шаг (\d+)\. /,
  kk: /^(\d+)-қадам\. /,
  en: /^Step (\d+)\. /,
  uz: /^(\d+)-qadam\. /,
  ky: /^(\d+)-кадам\. /,
};
// Minutes: «мин» in Russian and Kazakh, «min» in English, «daq» in Uzbek, «мүн» in Kyrgyz.
const minutesSuffix = / \((\d+) (?:мин|min|daq|мүн)\)$/;

export function splitStep(
  text: string,
  locale: ContentLocale,
): { step: number | null; text: string } {
  // A lesson a language has not translated yet is shown in Russian, so the site language's
  // prefix is tried first and then every other one: the prefixes cannot be mistaken for each other.
  for (const prefix of [stepPrefix[locale], ...Object.values(stepPrefix)]) {
    const match = text.match(prefix);
    if (match) return { step: Number(match[1]), text: text.slice(match[0].length) };
  }
  return { step: null, text };
}

export type FlowTask = { text: string; minutes: number | null };

export type StepStage = {
  id: string;
  kind: "step";
  num: number;
  title: string;
  blocks: TheoryBlock[];
  // What the practice gives to this step in class, and the homework that continues it.
  tasks: FlowTask[];
  homework: string[];
};

export type Stage =
  | { id: "intro"; kind: "intro"; blocks: TheoryBlock[] }
  | StepStage
  | { id: "tools"; kind: "tools"; blocks: TheoryBlock[] }
  | { id: "check"; kind: "check" }
  | { id: "quiz"; kind: "quiz" }
  | { id: "finish"; kind: "finish" };

// The stages of a lesson in the order they are taken, or null for a lesson without steps.
export function lessonFlow(lesson: Lesson, locale: ContentLocale): Stage[] | null {
  const steps = new Map<number, StepStage>();
  const intro: TheoryBlock[] = [];
  const extra: TheoryBlock[] = [];

  for (const block of lesson.theory) {
    const { step, text } = splitStep(block.h, locale);
    if (step === null) {
      (steps.size === 0 ? intro : extra).push(block);
      continue;
    }
    const stage: StepStage = steps.get(step) ?? {
      id: `step-${step}`,
      kind: "step",
      num: step,
      title: text,
      blocks: [],
      tasks: [],
      homework: [],
    };
    stage.blocks.push({ ...block, h: text });
    steps.set(step, stage);
  }
  if (steps.size === 0) return null;

  const ordered = [...steps.values()].sort((a, b) => a.num - b.num);
  const stepOf = (num: number | null) => steps.get(num ?? -1) ?? ordered.at(-1);
  for (const item of lesson.practice.steps) {
    const { step, text } = splitStep(item, locale);
    const minutes = text.match(minutesSuffix);
    stepOf(step)?.tasks.push({
      text: text.replace(minutesSuffix, ""),
      minutes: minutes ? Number(minutes[1]) : null,
    });
  }
  for (const item of lesson.homework ?? []) {
    const { step, text } = splitStep(item, locale);
    stepOf(step)?.homework.push(text);
  }

  return [
    { id: "intro", kind: "intro", blocks: intro },
    ...ordered,
    { id: "tools", kind: "tools", blocks: extra },
    ...(lesson.checklist?.length ? [{ id: "check", kind: "check" } as const] : []),
    { id: "quiz", kind: "quiz" },
    { id: "finish", kind: "finish" },
  ];
}

// The quiz counts from 70% of correct answers.
export const quizPassMark = (total: number) => Math.ceil(total * 0.7);
export const quizPassed = (record: QuizRecord | undefined) =>
  Boolean(record && record.best >= quizPassMark(record.total));

export const checkId = (index: number) => `check:${index}`;

// The marks a reader can set by hand: the stages closed with a button and the self-check lines.
export function markableIds(lesson: Lesson, locale: ContentLocale): string[] {
  const flow = lessonFlow(lesson, locale);
  if (!flow) return [];
  return [
    ...flow
      .filter((stage) => stage.kind === "intro" || stage.kind === "step" || stage.kind === "tools")
      .map((stage) => stage.id),
    ...(lesson.checklist ?? []).map((_, index) => checkId(index)),
  ];
}

export type FlowState = {
  completed: Record<string, string>;
  quiz: Record<string, QuizRecord>;
  steps: Record<string, string[]>;
};

export function stageDone(lesson: Lesson, stage: Stage, state: FlowState): boolean {
  // A lesson finished before stages existed, or closed on its page, counts as done in full.
  if (state.completed[lesson.id]) return true;
  const marks = state.steps[lesson.id] ?? [];
  if (stage.kind === "check") {
    return (lesson.checklist ?? []).every((_, index) => marks.includes(checkId(index)));
  }
  if (stage.kind === "quiz") return quizPassed(state.quiz[lesson.id]);
  if (stage.kind === "finish") return false;
  return marks.includes(stage.id);
}

export function flowProgress(lesson: Lesson, flow: Stage[], state: FlowState) {
  const done = flow.map((stage) => stageDone(lesson, stage, state));
  return {
    done,
    count: done.filter(Boolean).length,
    total: flow.length,
    // The first stage still to take: where "continue" leads.
    next: flow[done.indexOf(false)] ?? null,
    // Everything but the finish is done, so the lesson can be closed.
    ready: done.slice(0, -1).every(Boolean),
  };
}
