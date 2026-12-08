// Shared server logic of the campus: the institution profile, who may see a course, and the text
// fingerprint index that powers the similarity reports.
import { getContent } from "@/content";
import type { Lesson } from "@/content/types";

import { defaultInstitution, type Institution } from "../campus";
import { coverage, fingerprints, matchedSpans, tokenize, type Span } from "../integrity";
import { fail, parseJson, type AuthedCtx } from "./core";
import type { Db, Statement } from "./db";

export async function getInstitution(db: Db): Promise<Institution> {
  const row = await db.first<{ value: string }>(
    "SELECT value FROM settings WHERE key = 'institution'",
  );
  return { ...defaultInstitution, ...parseJson<Partial<Institution>>(row?.value, {}) };
}

export type CourseRow = {
  id: string;
  code: string;
  title: string;
  summary: string;
  unit_id: string | null;
  owner_id: string;
  credits: number;
  term: string;
  language: string;
  level: string;
  status: "draft" | "published" | "archived";
  kind: "native" | "proto";
  hue: number;
  join_code: string;
  ai_level: number;
  outcomes: string;
  created_at: string;
  updated_at: string;
};

// Whether the signed-in user teaches the course, studies in it, or neither. Students study a
// course when enrolled themselves or when one of their academic groups is attached to it.
export async function courseAccess(ctx: AuthedCtx, courseId: string) {
  const course = await ctx.db.first<CourseRow>("SELECT * FROM courses WHERE id = ?", courseId);
  if (!course) fail("not_found");
  const staff =
    ctx.user.role === "admin" ||
    Boolean(
      await ctx.db.first(
        "SELECT 1 AS ok FROM course_staff WHERE course_id = ? AND user_id = ?",
        courseId,
        ctx.user.id,
      ),
    );
  const student = Boolean(
    await ctx.db.first(
      `SELECT 1 AS ok FROM enrollments WHERE course_id = ? AND user_id = ?
       UNION SELECT 1 AS ok FROM course_groups JOIN memberships ON memberships.group_id = course_groups.group_id
       WHERE course_groups.course_id = ? AND memberships.user_id = ?`,
      courseId,
      ctx.user.id,
      courseId,
      ctx.user.id,
    ),
  );
  return { course: course as CourseRow, staff, student };
}

export async function requireStaff(ctx: AuthedCtx, courseId: string) {
  const access = await courseAccess(ctx, courseId);
  if (!access.staff) fail("forbidden");
  return access.course;
}

export async function requireMember(ctx: AuthedCtx, courseId: string) {
  const access = await courseAccess(ctx, courseId);
  if (!access.staff && !access.student) fail("not_member");
  return access;
}

// Everyone who studies the course: direct enrolments and members of attached groups.
export function rosterQuery(courseId: string) {
  return {
    sql: `SELECT users.id, users.name, users.hue, users.email FROM users WHERE users.id IN (
            SELECT user_id FROM enrollments WHERE course_id = ?
            UNION SELECT memberships.user_id FROM course_groups
            JOIN memberships ON memberships.group_id = course_groups.group_id WHERE course_groups.course_id = ?
          ) AND users.id NOT IN (SELECT user_id FROM course_staff WHERE course_id = ?) ORDER BY users.name`,
    params: [courseId, courseId, courseId],
  };
}

// D1 accepts at most 100 bound values per statement.
const CHUNK = 90;

export function indexStatements(source: string, text: string): Statement[] {
  const prints = fingerprints(tokenize(text));
  const statements: Statement[] = [
    { sql: "DELETE FROM fingerprints WHERE source = ?", params: [source] },
  ];
  for (let i = 0; i < prints.length; i += 30) {
    const slice = prints.slice(i, i + 30);
    statements.push({
      sql: `INSERT INTO fingerprints (hash, source, pos) VALUES ${slice.map(() => "(?, ?, ?)").join(", ")}`,
      params: slice.flatMap((print) => [print.hash, source, print.pos]),
    });
  }
  return statements;
}

export async function indexText(db: Db, source: string, text: string) {
  await db.batch(indexStatements(source, text));
}

export function lessonText(lesson: Lesson) {
  const parts: string[] = [lesson.goal, lesson.outcome];
  for (const block of lesson.theory) {
    parts.push(block.h, ...(block.p ?? []), ...(block.list ?? []));
    if (block.rule) parts.push(block.rule);
    if (block.example) parts.push(block.example);
  }
  parts.push(...lesson.practice.steps, lesson.practice.deliverable);
  return parts.join("\n");
}

// The built-in course is part of the corpus too, so copying from its own lessons shows up.
export async function ensureLessonCorpus(db: Db) {
  const done = await db.first<{ value: string }>(
    "SELECT value FROM settings WHERE key = 'corpus_lessons'",
  );
  if (done) return;
  const statements: Statement[] = [];
  for (const lesson of getContent("ru").allLessons) {
    statements.push(...indexStatements(`lesson:${lesson.id}`, lessonText(lesson)));
  }
  statements.push({
    sql: "INSERT OR REPLACE INTO settings (key, value) VALUES ('corpus_lessons', '1')",
  });
  await db.batch(statements);
}

export type SimilarityMatch = {
  source: string;
  kind: "work" | "item" | "lesson" | "submission" | "project";
  title: string;
  owner: string | null;
  share: number;
  snippet: string;
  theirSnippet: string;
};

export type SimilarityReport = {
  score: number;
  words: number;
  spans: Span[];
  matches: SimilarityMatch[];
};

async function sourceInfo(db: Db, source: string) {
  const [kind, id = ""] = source.split(":") as [string, string];
  if (kind === "work") {
    const row = await db.first<{ body: string; title: string; owner: string }>(
      `SELECT works.body, course_items.title, users.name AS owner FROM works
       JOIN course_items ON course_items.id = works.item_id JOIN users ON users.id = works.user_id WHERE works.id = ?`,
      id,
    );
    return row
      ? { kind: "work" as const, title: row.title, owner: row.owner, text: row.body }
      : null;
  }
  if (kind === "item") {
    const row = await db.first<{ body: string; title: string; course: string }>(
      `SELECT course_items.body, course_items.title, courses.title AS course FROM course_items
       JOIN courses ON courses.id = course_items.course_id WHERE course_items.id = ?`,
      id,
    );
    return row
      ? { kind: "item" as const, title: `${row.course}: ${row.title}`, owner: null, text: row.body }
      : null;
  }
  if (kind === "lesson") {
    const lesson = getContent("ru").allLessons.find((item) => item.id === id);
    return lesson
      ? {
          kind: "lesson" as const,
          title: `Proto AI: ${lesson.title}`,
          owner: null,
          text: lessonText(lesson),
        }
      : null;
  }
  if (kind === "submission") {
    const row = await db.first<{ body: string; lesson_id: string; owner: string }>(
      `SELECT submissions.body, submissions.lesson_id, users.name AS owner FROM submissions
       JOIN users ON users.id = submissions.user_id WHERE submissions.id = ?`,
      id,
    );
    if (!row) return null;
    const lesson = getContent("ru").allLessons.find((item) => item.id === row.lesson_id);
    return {
      kind: "submission" as const,
      title: `Proto AI: ${lesson?.title ?? row.lesson_id}`,
      owner: row.owner,
      text: row.body,
    };
  }
  if (kind === "project") {
    const row = await db.first<{ title: string; problem: string; solution: string; owner: string }>(
      `SELECT projects.title, projects.problem, projects.solution, users.name AS owner FROM projects
       JOIN users ON users.id = projects.owner_id WHERE projects.id = ?`,
      id,
    );
    return row
      ? {
          kind: "project" as const,
          title: row.title,
          owner: row.owner,
          text: `${row.title}\n${row.problem}\n${row.solution}`,
        }
      : null;
  }
  return null;
}

const excerpt = (text: string, span: Span | undefined) => {
  if (!span) return "";
  const piece = text.slice(span.start, span.end);
  return piece.length > 320 ? `${piece.slice(0, 320)}…` : piece;
};

// Which known texts share passages with `text`, and how much of it they cover. `exclude` drops
// sources by prefix, e.g. the work itself or everything the same author wrote before.
export async function similarityReport(
  db: Db,
  text: string,
  exclude: (source: string) => boolean,
  kinds?: readonly SimilarityMatch["kind"][],
): Promise<SimilarityReport> {
  await ensureLessonCorpus(db);
  const tokens = tokenize(text);
  const hashes = [...new Set(fingerprints(tokens).map((print) => print.hash))];
  const bySource = new Map<string, Set<number>>();
  for (let i = 0; i < hashes.length; i += CHUNK) {
    const slice = hashes.slice(i, i + CHUNK);
    const rows = await db.all<{ hash: number; source: string }>(
      `SELECT DISTINCT hash, source FROM fingerprints WHERE hash IN (${slice.map(() => "?").join(", ")})`,
      ...slice,
    );
    for (const row of rows) {
      if (exclude(row.source)) continue;
      if (kinds && !kinds.some((kind) => row.source.startsWith(`${kind}:`))) continue;
      let set = bySource.get(row.source);
      if (!set) bySource.set(row.source, (set = new Set()));
      set.add(row.hash);
    }
  }
  const union = new Set<number>();
  const ranked = [...bySource.entries()]
    .map(([source, shared]) => {
      for (const hash of shared) union.add(hash);
      return { source, shared, share: coverage(text, shared) };
    })
    .filter((entry) => entry.share >= 0.02)
    .sort((a, b) => b.share - a.share)
    .slice(0, 6);
  const matches: SimilarityMatch[] = [];
  for (const entry of ranked) {
    const info = await sourceInfo(db, entry.source);
    if (!info) continue;
    matches.push({
      source: entry.source,
      kind: info.kind,
      title: info.title,
      owner: info.owner,
      share: Math.round(entry.share * 1000) / 1000,
      snippet: excerpt(text, matchedSpans(text, entry.shared)[0]),
      theirSnippet: excerpt(info.text, matchedSpans(info.text, entry.shared)[0]),
    });
  }
  return {
    score: Math.round(coverage(text, union) * 1000) / 1000,
    words: tokens.length,
    spans: matchedSpans(text, union),
    matches,
  };
}
