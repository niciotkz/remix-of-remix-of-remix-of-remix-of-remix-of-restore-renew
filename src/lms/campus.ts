// Rules of the campus that both the server and the pages use: the institution profile, the
// credit-system grading scale used in Kazakhstan, and the AI Assessment Scale for assignments.

export type InstitutionType = "university" | "college";

export type Institution = {
  type: InstitutionType;
  name: string;
  shortName: string;
  // Final grade = admission rating × weight + exam × (1 − weight); the admission rating is the mean
  // of the two midterm ratings (РК1, РК2).
  admissionWeight: number;
  // Minimal admission rating to sit the exam, and the minimal exam score, both out of 100.
  admissionMin: number;
  examMin: number;
};

export const defaultInstitution: Institution = {
  type: "university",
  name: "Proto University",
  shortName: "Proto U",
  admissionWeight: 0.6,
  admissionMin: 50,
  examMin: 50,
};

export type Letter =
  | "A"
  | "A-"
  | "B+"
  | "B"
  | "B-"
  | "C+"
  | "C"
  | "C-"
  | "D+"
  | "D"
  | "FX"
  | "F";

// Letter, lowest percentage, GPA points and the traditional mark.
export const letterScale: readonly { letter: Letter; min: number; gpa: number; mark: 5 | 4 | 3 | 2 }[] = [
  { letter: "A", min: 95, gpa: 4, mark: 5 },
  { letter: "A-", min: 90, gpa: 3.67, mark: 5 },
  { letter: "B+", min: 85, gpa: 3.33, mark: 4 },
  { letter: "B", min: 80, gpa: 3, mark: 4 },
  { letter: "B-", min: 75, gpa: 2.67, mark: 4 },
  { letter: "C+", min: 70, gpa: 2.33, mark: 3 },
  { letter: "C", min: 65, gpa: 2, mark: 3 },
  { letter: "C-", min: 60, gpa: 1.67, mark: 3 },
  { letter: "D+", min: 55, gpa: 1.33, mark: 3 },
  { letter: "D", min: 50, gpa: 1, mark: 3 },
  { letter: "FX", min: 25, gpa: 0.5, mark: 2 },
  { letter: "F", min: 0, gpa: 0, mark: 2 },
];

export function letterFor(score: number) {
  const rounded = Math.round(score);
  return letterScale.find((step) => rounded >= step.min) ?? letterScale[letterScale.length - 1]!;
}

export type Period = "rk1" | "rk2" | "exam";
export const periods: readonly Period[] = ["rk1", "rk2", "exam"];

export type GradeColumn = {
  id: string;
  title: string;
  period: Period;
  weight: number;
  max: number;
};

export type PeriodScores = Record<Period, number | null>;

// Each period is the weighted mean of its columns, scaled to 100; empty cells count as zero once
// the column has at least one mark in the group (the work was due), and are ignored otherwise.
export function periodScores(
  columns: readonly GradeColumn[],
  cell: (columnId: string) => number | null,
  graded: (columnId: string) => boolean,
): PeriodScores {
  const result: PeriodScores = { rk1: null, rk2: null, exam: null };
  for (const period of periods) {
    let weight = 0;
    let sum = 0;
    for (const column of columns) {
      if (column.period !== period || column.max <= 0) continue;
      const value = cell(column.id);
      if (value === null && !graded(column.id)) continue;
      weight += column.weight;
      sum += column.weight * Math.min(1, Math.max(0, (value ?? 0) / column.max));
    }
    result[period] = weight > 0 ? Math.round((sum / weight) * 1000) / 10 : null;
  }
  return result;
}

export type FinalGrade = {
  admission: number | null;
  // True while one of the two midterm periods has no marks yet: the rating is the other one so far.
  provisional: boolean;
  admitted: boolean;
  final: number | null;
  letter: Letter | null;
  gpa: number | null;
  mark: 5 | 4 | 3 | 2 | null;
};

export function finalGrade(scores: PeriodScores, institution: Institution): FinalGrade {
  const { rk1, rk2, exam } = scores;
  const provisional = rk1 === null || rk2 === null;
  const admission =
    rk1 === null && rk2 === null
      ? null
      : provisional
        ? (rk1 ?? rk2)
        : Math.round(((rk1 + rk2) / 2) * 10) / 10;
  const admitted = !provisional && admission !== null && admission >= institution.admissionMin;
  if (admission === null || exam === null || provisional) {
    return { admission, provisional, admitted, final: null, letter: null, gpa: null, mark: null };
  }
  const raw = admission * institution.admissionWeight + exam * (1 - institution.admissionWeight);
  // Not admitted, or failed the exam: the course is not passed whatever the sum is.
  const final = Math.round((admitted && exam >= institution.examMin ? raw : Math.min(raw, 49)) * 10) / 10;
  const step = letterFor(final);
  return { admission, provisional, admitted, final, letter: step.letter, gpa: step.gpa, mark: step.mark };
}

// The AI Assessment Scale (Perkins, Furze, Roe, 2024): how much generative AI an assignment allows.
export type AiLevel = 1 | 2 | 3 | 4 | 5;
export const aiLevels: readonly AiLevel[] = [1, 2, 3, 4, 5];

export type Rubric = { criterion: string; points: number; hint?: string | undefined }[];

export type AssignmentData = {
  points: number;
  dueAt: string | null;
  period: Period;
  weight: number;
  aiLevel: AiLevel;
  rubric: Rubric;
  // Shown to the student as what to hand in.
  deliverable: string;
};

export const defaultAssignment: AssignmentData = {
  points: 100,
  dueAt: null,
  period: "rk1",
  weight: 1,
  aiLevel: 2,
  rubric: [],
  deliverable: "",
};

export type Disclosure = {
  level: AiLevel;
  tools: string;
  how: string;
};

// What the editor records while a student writes: enough to show how the text came to be,
// never the keystrokes themselves.
export type WritingProcess = {
  typed: number;
  pasted: number;
  pastes: { at: number; chars: number }[];
  activeMs: number;
  sessions: number;
  timeline: { t: number; len: number }[];
};

export const emptyProcess: WritingProcess = {
  typed: 0,
  pasted: 0,
  pastes: [],
  activeMs: 0,
  sessions: 0,
  timeline: [],
};

export type ItemKind = "lesson" | "assignment" | "quiz" | "link";
export type CourseStatus = "draft" | "published" | "archived";
export type CourseLevel = "college" | "bachelor" | "master" | "doctoral" | "open";
export const courseLevels: readonly CourseLevel[] = ["college", "bachelor", "master", "doctoral", "open"];

export type WorkStatus = "draft" | "submitted" | "returned" | "graded";
