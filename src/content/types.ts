export type TheoryBlock = {
  h: string;
  p?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
  rule?: string;
  example?: string;
  // An interactive block shown right after this one.
  widget?: "llm-simulator";
  // An infographic drawn under the heading, before the text: the gist at a glance.
  figure?: Figure;
};

// Infographics for theory blocks. Every kind carries its own wording, so each language
// writes it in its own lesson file; the numbers must match across languages.
type FigureBase = { title: string; caption?: string };

export type Figure = FigureBase &
  // Horizontal bars in percent; `accent` marks the bars the block is about.
  (
    | {
        kind: "bars";
        groups: { label: string; bars: { label: string; value: number; accent?: boolean }[] }[];
      }
    // Stages in order with a "you are here" marker on `current`.
    | { kind: "stages"; here: string; current: number; items: { title: string; text: string }[] }
    // A route of steps, each with a place tag (class or home) and its result.
    | { kind: "route"; items: { title: string; result: string; tag: string; home?: boolean }[] }
    // A formula of parts, each with the case's piece under it.
    | { kind: "formula"; parts: { label: string; value: string }[] }
    // Scores against a pass mark; `pass` marks the ones that went through.
    | {
        kind: "scores";
        max: number;
        mark: number;
        markLabel: string;
        items: { name: string; score: number; verdict: string; pass?: boolean }[];
      }
    // A time strip: segments sized by their minutes.
    | { kind: "timeline"; unit: string; items: { from: number; to: number; label: string }[] }
    // A chain from a symptom down to its root cause.
    | { kind: "chain"; start: string; end: string; items: string[] }
    // Two columns: what to avoid and what to do instead.
    | { kind: "contrast"; bad: string; good: string; rows: [bad: string, good: string][] }
    // Outcome cards; `tone` picks the colour.
    | { kind: "outcomes"; items: { title: string; text: string; tone: "go" | "change" | "stop" }[] }
    // A sum written out: values joined by operators (`ops` has one fewer item).
    | { kind: "equation"; items: { value: string; label: string }[]; ops: string[] }
    // Plain cards in a row, each with a note from the running case.
    | { kind: "cards"; items: { title: string; text: string; note: string }[] }
    // A funnel: each count is drawn against the first.
    | { kind: "funnel"; items: { value: number; label: string }[] }
    // A heat map of marks: "+", "±", "−" or "?"; `legend` explains them.
    | { kind: "matrix"; head: string[]; rows: { name: string; cells: string[] }[]; legend: string }
    // Three overlapping conditions with the result in the middle.
    | { kind: "venn"; center: string; items: { title: string; text: string }[] }
    // Headline numbers from real cases, each with what it counts and where it comes from.
    | { kind: "stats"; items: { value: string; label: string; source: string }[] }
  );

export type QuizItem = { q: string; options: string[]; correct: number; why: string };

export type Lesson = {
  id: string;
  num: number;
  title: string;
  hours: number;
  goal: string;
  outcome: string;
  theory: TheoryBlock[];
  terms: [string, string][];
  templates?: { name: string; body: string }[];
  practice: { title: string; minutes: number; steps: string[]; deliverable: string };
  homework?: string[];
  checklist?: string[];
  mistakes?: string[];
  quiz: QuizItem[];
};

export type GradingRow = readonly [item: string, points: number, lesson: string];

// One step of a lesson's workshop: how the running case did it, as label and text, and the
// fields a student fills in for their own project.
export type StudioStep = {
  example: [label: string, text: string][];
  fields: { id: string; label: string; hint: string }[];
};

export type DeckRobot = "wave" | "search" | "tablet" | "trophy";

type DeckBase = { nav: string; eyebrow: string; title: string; robot: DeckRobot };

// A module's summary presentation: a cover, a theory and a practice slide per lesson, and a
// final slide. Slides that share `nav` form one chapter, and `next` leads into the slide after.
// Everything but the wording is shared by both languages.
export type DeckCover = DeckBase & {
  kind: "cover";
  lead: string;
  // One stop per chapter that follows the cover.
  route: { label: string; title: string; text: string }[];
};

export type DeckTheory = DeckBase & {
  kind: "theory";
  lessonId: string;
  hook: { value: string; text: string; source: string };
  ideas: { term: string; text: string }[];
  next: string;
};

export type DeckPractice = DeckBase & {
  kind: "practice";
  lessonId: string;
  result: string;
  steps: { title: string; text: string }[];
  example: { text: string; wrong: string; right: string };
  next: string;
};

export type DeckFinal = DeckBase & {
  kind: "final";
  lead: string;
  parts: { title: string; points: number; text: string }[];
  next: string;
};

// A reference slide outside the lesson pairs: tools and rules side by side, with one rule
// that sums them up. Used for the deployment guide at the end of module 2.
export type DeckGuide = DeckBase & {
  kind: "guide";
  lead: string;
  items: { name: string; tag: string; text: string; points: string[] }[];
  rule: string;
  next: string;
};

// Slides of a lesson's own presentation (the Презентация tab of a Proto AI lesson, text in
// src/content/proto-slides.ts and its translations): one idea of the lesson per slide, each in a
// layout made for it. The module decks above use the kinds before these.
export type DeckLessonTitle = DeckBase & {
  kind: "lesson-title";
  lead: string;
  meta: readonly string[];
};

// A headline number with its source, smaller facts beside it and a case below.
export type DeckStat = DeckBase & {
  kind: "stat";
  value: string;
  text: string;
  source: string;
  facts: readonly { value: string; label: string }[];
  note?: string;
};

export type DeckPoints = DeckBase & {
  kind: "points";
  lead?: string;
  items: readonly { term: string; text: string }[];
  rule?: string;
};

// Steps in order, each with a tag (where or when it happens); `current` marks "you are here".
export type DeckRoute = DeckBase & {
  kind: "route";
  lead?: string;
  items: readonly { title: string; text: string; tag: string }[];
  current?: number;
  rule?: string;
};

// What to avoid and what to do instead, row by row; `topic` names what a row compares.
export type DeckCompare = DeckBase & {
  kind: "compare";
  labels: readonly [bad: string, good: string];
  rows: readonly { topic?: string; bad: string; good: string }[];
  rule?: string;
};

// A vague idea struck out, then the formula that turns it into a measurable statement.
export type DeckFormula = DeckBase & {
  kind: "formula";
  idea: string;
  parts: readonly { label: string; value: string }[];
  rule?: string;
};

// Candidates scored 0–2 on each criterion, with the verdict in the last column titled `total`.
export type DeckScores = DeckBase & {
  kind: "scores";
  criteria: readonly string[];
  total: string;
  items: readonly { name: string; scores: readonly number[]; verdict: string; pass: boolean }[];
  rule?: string;
};

export type DeckTimeline = DeckBase & {
  kind: "timeline";
  items: readonly { time: string; title: string; text: string }[];
  rule?: string;
};

// A chain of "why?" from a complaint down to its causes.
export type DeckChain = DeckBase & {
  kind: "chain";
  items: readonly { q: string; a: string }[];
  end: string;
};

export type DeckQuote = DeckBase & {
  kind: "quote";
  template: string;
  quote: string;
  note?: string;
};

export type DeckOutcomes = DeckBase & {
  kind: "outcomes";
  items: readonly { title: string; text: string; tone: "go" | "change" | "stop" }[];
  rule?: string;
};

// What to do in class and at home, and what it all produces.
export type DeckTasks = DeckBase & {
  kind: "tasks";
  groups: readonly { title: string; items: readonly string[] }[];
  result: string;
};

export type DeckSummary = DeckBase & {
  kind: "summary";
  points: readonly string[];
  next: string;
};

// A filled card: each field with its value and, where it holds a fact, the source of it.
export type DeckForm = DeckBase & {
  kind: "form";
  fields: readonly { label: string; value: string; source?: string }[];
  rule?: string;
};

type DeckTerm = { value: string; label: string };

// A calculation, one line each: the values joined by one operation (× unless `op` says ÷ or +) and
// the result (= unless `eq` says ≈). A line may start from the result of the line before it.
export type DeckEquation = DeckBase & {
  kind: "equation";
  lines: readonly {
    factors: readonly DeckTerm[];
    op?: "×" | "÷" | "+";
    eq?: "=" | "≈";
    result: DeckTerm;
  }[];
  rule?: string;
};

// Kinds of a thing side by side: what each one is and, below a line, an example or what it gives;
// `noteLabel` names that line.
export type DeckCards = DeckBase & {
  kind: "cards";
  lead?: string;
  noteLabel?: string;
  items: readonly { title: string; text: string; note: string }[];
  rule?: string;
};

// From what was found to what was kept, beside the log the numbers come from: the log's `found`
// adds up to the first step and its `fit` to the second.
export type DeckFunnel = DeckBase & {
  kind: "funnel";
  lead?: string;
  steps: readonly { value: number; label: string }[];
  head: readonly [source: string, query: string, found: string, fit: string];
  log: readonly { source: string; query: string; found: number; fit: number }[];
  rule?: string;
};

// A mark of the analogue matrix: good, partly, poor, could not check.
export type DeckMark = "+" | "±" | "−" | "?";

// Options by row and criteria by column. The `focus` columns are highlighted; with `gap` they make
// the gap no option fills (a white spot). `finding` says what the table shows.
export type DeckMatrix = DeckBase & {
  kind: "matrix";
  // The head of the column of names.
  corner: string;
  columns: readonly string[];
  rows: readonly { name: string; marks: readonly DeckMark[] }[];
  focus?: readonly number[];
  gap?: boolean;
  finding?: string;
  legend: string;
  rule?: string;
};

// What comes next and how likely it is: one bar per option in percent, the chosen one in accent.
export type DeckBars = DeckBase & {
  kind: "bars";
  lead?: string;
  prompt: string;
  bars: readonly { label: string; value: number; accent?: boolean }[];
  rule?: string;
};

// Ideas inside one another, from the widest to the narrowest, which is highlighted.
export type DeckNest = DeckBase & {
  kind: "nest";
  items: readonly { label: string; value: string }[];
  rule?: string;
};

// Three conditions drawn as circles; `center` names the place where all three meet.
export type DeckVenn = DeckBase & {
  kind: "venn";
  center: string;
  items: readonly [DeckVennItem, DeckVennItem, DeckVennItem];
  rule?: string;
};

type DeckVennItem = { title: string; text: string };

// A claim, what it rests on and people's own words behind it.
export type DeckEvidence = DeckBase & {
  kind: "evidence";
  claim: { label: string; text: string };
  basis: { label: string; text: string };
  quotes: readonly { text: string; source: string }[];
  rule?: string;
};

export type DeckLessonSlide =
  | DeckLessonTitle
  | DeckStat
  | DeckPoints
  | DeckRoute
  | DeckCompare
  | DeckFormula
  | DeckScores
  | DeckTimeline
  | DeckChain
  | DeckQuote
  | DeckOutcomes
  | DeckTasks
  | DeckSummary
  | DeckForm
  | DeckEquation
  | DeckCards
  | DeckFunnel
  | DeckMatrix
  | DeckVenn
  | DeckEvidence
  | DeckBars
  | DeckNest;

export type DeckSlide =
  DeckCover | DeckTheory | DeckPractice | DeckGuide | DeckFinal | DeckLessonSlide;

export type Module = {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  hours: number;
  result: string;
  intro?: string[];
  deck?: DeckSlide[];
  lessons: Lesson[];
};

// A learning track: a route through the course's modules for one audience.
export type Track = {
  id: "full" | "science" | "startup" | "faculty";
  title: string;
  short: string;
  audience: string;
  description: string;
  moduleIds: readonly string[];
  // Advice for this audience on top of a module's lessons.
  focus: Readonly<Record<string, string>>;
};

// The programme document shown at /syllabus, in the author's own wording.
export type SyllabusTable = { head: readonly string[]; rows: readonly (readonly string[])[] };

export type SyllabusWeek = { week: number; topic: string; competency: string; artifact: string };

export type Syllabus = {
  eyebrow: string;
  title: string;
  subtitle: string;
  note: string;
  highlights: readonly { value: string; label: string }[];
  general: SyllabusTable & { title: string };
  goal: {
    title: string;
    goalLabel: string;
    goal: string;
    tasksLabel: string;
    tasks: readonly string[];
  };
  concept: { title: string; stages: readonly { name: string; text: string }[] };
  competencies: SyllabusTable & { title: string };
  plan: {
    title: string;
    note: string;
    head: readonly [week: string, topic: string, competency: string, artifact: string];
    blocks: readonly { title: string; weeks: readonly SyllabusWeek[] }[];
  };
  examples: SyllabusTable & { title: string; note: string };
  project: {
    title: string;
    lead: string;
    requirements: readonly { name: string; text: string }[];
    nuanceLabel: string;
    nuance: string;
    deliverablesTitle: string;
    deliverables: readonly string[];
  };
  grading: {
    title: string;
    head: readonly [item: string, points: string, when: string];
    rows: readonly { item: string; points: number; when: string }[];
    totalLabel: string;
    criteriaTitle: string;
    criteria: SyllabusTable;
    passRule: string;
  };
  policy: { title: string; items: readonly string[] };
  resources: { title: string; items: readonly string[] };
  organization: { title: string; paragraphs: readonly string[] };
};

// A simulator reply: pieces follow each other, and an array is a choice between options.
// A plain option has weight 1; `w` makes it more likely, `then` lets it go its own way.
export type SimOption = string | { w: number; then: readonly SimPiece[] };
export type SimPiece = string | readonly SimOption[];

export type SimScenario = {
  reply: readonly SimPiece[];
  // The share of probability that goes to off-script tokens; the default suits plain facts.
  noise?: number;
  note?: string;
  next?: { label: string; prompt: string };
};

export type SimScenarioId =
  | "capital"
  | "capitalEn"
  | "pushback"
  | "falsePremise"
  | "sources"
  | "news"
  | "math"
  | "mathEasy"
  | "creative"
  | "remember"
  | "recallKnown"
  | "recallUnknown"
  | "homework"
  | "homeworkEn"
  | "token"
  | "contextWindow"
  | "temperature"
  | "hallucination"
  | "embedding"
  | "attention"
  | "llm"
  | "training"
  | "identity"
  | "greeting"
  | "thanks"
  | "fallback";

export type SimContent = {
  system: string;
  idle: { context: string; next: readonly (readonly [string, number])[] };
  noiseTokens: readonly string[];
  tailTokens: readonly string[];
  presets: readonly { id: SimScenarioId; title: string; prompt: string }[];
  scenarios: Record<SimScenarioId, SimScenario>;
  // Scenarios a language trades after routing. In the English version English is the interface
  // language, so English prompts get the main scenarios and Russian ones show the other language.
  swap?: Partial<Record<SimScenarioId, SimScenarioId>>;
};
