// How far a reader is in a lesson of the Proto AI course, now that a lesson is one page in the
// Engineering format: the two tasks, the quiz, the checklist where the lesson has one, and closing
// the lesson. A lesson closed by its button counts as done in full.
import type { Lesson } from "@/content/types";
import { checkId, quizPassed, type FlowState } from "@/lib/lesson-flow";
import { protoTaskMarks } from "@/lib/proto-marks";

export function protoLessonProgress(lesson: Lesson, state: FlowState) {
  const done = Boolean(state.completed[lesson.id]);
  const marks = state.steps[lesson.id] ?? [];
  const checklist = lesson.checklist ?? [];
  const parts = [
    ...protoTaskMarks.map((mark) => marks.includes(mark)),
    quizPassed(state.quiz[lesson.id]),
    ...(checklist.length > 0
      ? [checklist.every((_, index) => marks.includes(checkId(index)))]
      : []),
    done,
  ];
  const total = parts.length;
  return { done, total, count: done ? total : parts.filter(Boolean).length };
}
