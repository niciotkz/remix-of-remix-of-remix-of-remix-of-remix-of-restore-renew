// The shape of a Proto AI Engineering lesson: the AI engineering course that takes a Proto AI
// prototype to production. The structure and the code (src/content/aie-code.ts) are shared by all
// languages; the text is aie-lessons.ts (Russian for now, shown in every site language) and the
// titles, goals and product checklists are aie-outline.ts. The practice of Proto AI lessons reuses
// the task and check types (src/content/proto-tasks.ts).
// Research and decisions: docs/research/2026-12-ai-engineering-course.md.

// A code example. `run: false` shows it without the Run button: it needs a server, the internet
// or a real model, which the browser does not have. `fails: true` marks an example that is meant
// to stop with an error (reading the error is the point). SQL runs in SQLite on a fresh database
// prepared by `setup`. Shell commands and file trees are `lang: "bash"` or `"text"`; a prompt (its
// tags and {{placeholders}} stand out) is `"prompt"`, a request or a schema is `"json"`.
export type EngCode = {
  code: string;
  lang?: "python" | "sql" | "bash" | "text" | "en" | "prompt" | "json";
  run?: false;
  fails?: true;
  setup?: string;
};

export type EngCodeTask = {
  starter: string;
  solution: string;
  // Boolean expressions, one per line, run after the student's code (python-runner.ts).
  check: string;
};

// A rule a written answer must meet, checked in the browser by src/lib/text-check.ts: every
// phrase is in the answer, at least one of them is, none of these words is, the first word is
// one of these, the length in words is within the range, a phrase occurs at least so many times.
export type EngTextCheck =
  | { all: readonly string[] }
  | { any: readonly string[] }
  | { none: readonly string[] }
  | { starts: readonly string[] }
  | { words: readonly [number, number] }
  | { count: readonly [string, number] };

// A writing task: the student edits the starter text until it meets the rules; the solution is a
// model answer that meets them too.
export type EngWritingTask = {
  starter: string;
  solution: string;
  rules: readonly EngTextCheck[];
};

export type EngPractice = EngCodeTask | EngWritingTask;

export type EngLessonPlan = {
  id: string;
  // The module (0-based) and the week of the 15-week semester (1-based).
  module: number;
  week: number;
  minutes: number;
  // AI Assessment Scale level for the lesson's own tasks.
  ai: number;
  // One per theory block; null when a block has no code.
  examples: readonly (EngCode | null)[];
  // Read the code, predict what it prints, then run it (PRIMM).
  predict: { code: string; output: string };
  // A Parsons problem: these lines in the right order.
  parsons: readonly string[];
  // Tasks checked in the browser: the student's code runs, then `check` runs after it.
  practice: readonly EngPractice[];
  // The right option of each quiz question.
  quiz: readonly number[];
  // The number of items in the checklist of the product step (aie-outline.ts has their text).
  product: number;
};

export type EngLessonText = {
  // Markdown; each block may be followed by the code example of the same index.
  blocks: readonly { title: string; text: string }[];
  predict: { question: string; explain: string };
  parsons: string;
  practice: readonly { task: string; hint: string }[];
  mistakes: readonly string[];
  quiz: readonly { q: string; options: readonly string[]; why: string }[];
  // The product step: what the student does with their own prototype today.
  product: string;
};

export type EngLessonTexts = Readonly<Record<string, EngLessonText>>;

// The course text every page may show: modules, lesson titles and goals, the checklists of the
// product steps (they add up to the gates of the Production Readiness Review) and the programme.
export type AieOutline = {
  modules: readonly { title: string; lead: string; gate: string }[];
  lessons: Readonly<Record<string, { title: string; goal: string; checklist: readonly string[] }>>;
  // What a student can do after the course.
  outcomes: readonly string[];
  // The two semesters of 15 weeks: a title, then the two midterms and the exam, one line each.
  semesters: readonly { title: string; rk1: string; rk2: string; exam: string }[];
};
