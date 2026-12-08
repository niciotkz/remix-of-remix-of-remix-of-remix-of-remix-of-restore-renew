// The marks a student may set in Proto AI Engineering, the AI engineering course. They live in the
// same progress state as lesson stages (localStorage for guests, table lesson_steps for accounts)
// under the id "eng.aie", which no course lesson uses, and the server checks every mark against
// this list. The lessons are listed here rather than read from src/content/aie-code.ts so that the
// server bundle carries no lesson code; src/test/aie.test.ts keeps the two in step.
export const AIE_ID = "eng.aie";

export const AIE_LESSONS = [
  "python",
  "flow",
  "collections",
  "text",
  "testing",
  "objects",
  "tools",
  "vectors",
  "gradients",
  "stats",
  "sql",
  "data",
  "ml",
  "classify",
  "validate",
  "neural",
  "training",
  "transformer",
  "llm",
  "api",
  "prompts",
  "rag",
  "agents",
  "evals",
  "judge",
  "finetune",
  "mlops",
  "deploy",
  "trust",
  "launch",
] as const;

// The course is worth 10 credits (300 hours) over two semesters of 15 weeks.
export const AIE_CREDITS = 10;

// Every lesson has two practice tasks and a product step of three checklist items.
export const AIE_TASKS = 2;
export const AIE_PRODUCT_ITEMS = 3;

// A lesson closed, its quiz passed (70% or more), a practice task solved, an item of its product
// step done in the student's own product.
export const lessonMark = (lessonId: string) => `l:${lessonId}`;
export const quizMark = (lessonId: string) => `q:${lessonId}`;
export const taskMark = (lessonId: string, index: number) => `t:${lessonId}:${index + 1}`;
export const productMark = (lessonId: string, index: number) => `p:${lessonId}:${index + 1}`;

const allowed = new Set<string>();
for (const id of AIE_LESSONS) {
  allowed.add(lessonMark(id));
  allowed.add(quizMark(id));
  for (let i = 0; i < AIE_TASKS; i++) allowed.add(taskMark(id, i));
  for (let i = 0; i < AIE_PRODUCT_ITEMS; i++) allowed.add(productMark(id, i));
}

export const isEngineeringId = (lessonId: string) => lessonId === AIE_ID;

export const isEngineeringMark = (lessonId: string, stepId: string) =>
  lessonId === AIE_ID && allowed.has(stepId);
