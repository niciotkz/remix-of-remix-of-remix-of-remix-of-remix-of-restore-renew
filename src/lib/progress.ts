export type QuizRecord = { best: number; total: number; at: string };

export type ProgressState = {
  completed: Record<string, string>;
  quiz: Record<string, QuizRecord>;
  // Marks inside a lesson taken in stages: closed stages and ticked self-check lines.
  steps: Record<string, string[]>;
};

const STORAGE_KEY = "ai-agents-course-progress";

export function emptyProgress(): ProgressState {
  return { completed: {}, quiz: {}, steps: {} };
}

export function loadProgress(): ProgressState {
  if (typeof window === "undefined") return emptyProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completed: parsed.completed ?? {},
      quiz: parsed.quiz ?? {},
      steps: parsed.steps ?? {},
    };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(state: ProgressState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function withCompletedLesson(
  state: ProgressState,
  lessonId: string,
  iso: string,
): ProgressState {
  const completed = { ...state.completed };
  if (completed[lessonId]) {
    delete completed[lessonId];
  } else {
    completed[lessonId] = iso;
  }
  return { ...state, completed };
}

export function withQuizResult(
  state: ProgressState,
  lessonId: string,
  correct: number,
  total: number,
  iso: string,
): ProgressState {
  const previous = state.quiz[lessonId];
  if (previous && previous.best >= correct) return state;
  return {
    ...state,
    quiz: { ...state.quiz, [lessonId]: { best: correct, total, at: iso } },
  };
}

export function withStep(
  state: ProgressState,
  lessonId: string,
  stepId: string,
  done: boolean,
): ProgressState {
  const marks = (state.steps[lessonId] ?? []).filter((id) => id !== stepId);
  if (done) marks.push(stepId);
  return { ...state, steps: { ...state.steps, [lessonId]: marks } };
}

export type ProgressStats = {
  completedCount: number;
  totalLessons: number;
  percent: number;
  quizCount: number;
  hoursDone: number;
};

export function progressStats(
  state: ProgressState,
  lessons: { id: string; hours: number }[],
): ProgressStats {
  const completedCount = lessons.filter((l) => state.completed[l.id]).length;
  const hoursDone = lessons.filter((l) => state.completed[l.id]).reduce((s, l) => s + l.hours, 0);
  return {
    completedCount,
    totalLessons: lessons.length,
    percent: lessons.length ? Math.round((completedCount / lessons.length) * 100) : 0,
    quizCount: lessons.filter((l) => state.quiz[l.id]).length,
    hoursDone,
  };
}
