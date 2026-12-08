// Student work on course assignments: drafts with their writing record, submission with an AI-use
// statement and an integrity pledge, the similarity report, and grading by the teacher.
import { z } from "zod";

import {
  aiLevels,
  defaultAssignment,
  emptyProcess,
  type AiLevel,
  type AssignmentData,
  type Disclosure,
  type WorkStatus,
  type WritingProcess,
} from "../../campus";
import { summarizeProcess } from "../../integrity";
import { newId } from "../crypto";
import { audit, fail, notify, parseJson, teacherProcedure, userProcedure, type Ctx } from "../core";
import {
  courseAccess,
  indexStatements,
  requireMember,
  similarityReport,
  type SimilarityReport,
} from "../campus-core";
import { syncItemColumn } from "../gradebook-core";

const MAX_FILE_BYTES = 1_000_000;

export type WorkRow = {
  id: string;
  item_id: string;
  course_id: string;
  user_id: string;
  status: WorkStatus;
  body: string;
  links: string;
  file_name: string | null;
  file_type: string | null;
  file_data: string | null;
  attempt: number;
  score: number | null;
  max_score: number | null;
  criteria: string;
  feedback: string | null;
  grader_id: string | null;
  ai_draft: string | null;
  disclosure: string | null;
  pledge: number;
  process: string;
  similarity: number | null;
  similarity_report: string | null;
  checked_at: string | null;
  submitted_at: string | null;
  graded_at: string | null;
  updated_at: string;
};

export const itemData = (text: string | null | undefined): AssignmentData => ({
  ...defaultAssignment,
  ...parseJson<Partial<AssignmentData>>(text, {}),
});

export function workView(row: WorkRow) {
  return {
    id: row.id,
    itemId: row.item_id,
    courseId: row.course_id,
    userId: row.user_id,
    status: row.status,
    body: row.body,
    links: parseJson<string[]>(row.links, []),
    fileName: row.file_name,
    hasFile: Boolean(row.file_data),
    attempt: row.attempt,
    score: row.score,
    maxScore: row.max_score,
    criteria: parseJson<(number | null)[]>(row.criteria, []),
    feedback: row.feedback,
    disclosure: parseJson<Disclosure | null>(row.disclosure, null),
    pledge: row.pledge === 1,
    process: { ...emptyProcess, ...parseJson<Partial<WritingProcess>>(row.process, {}) },
    similarity: row.similarity,
    submittedAt: row.submitted_at,
    gradedAt: row.graded_at,
    updatedAt: row.updated_at,
  };
}

export type WorkView = ReturnType<typeof workView>;

const processSchema = z.object({
  typed: z.number().int().min(0).max(5_000_000),
  pasted: z.number().int().min(0).max(5_000_000),
  pastes: z
    .array(z.object({ at: z.number().int().min(0), chars: z.number().int().min(0) }))
    .max(300),
  activeMs: z.number().int().min(0).max(1_000_000_000),
  sessions: z.number().int().min(0).max(10_000),
  timeline: z
    .array(z.object({ t: z.number().int().min(0), len: z.number().int().min(0) }))
    .max(400),
});

async function loadItem(ctx: Ctx, itemId: string) {
  const item = await ctx.db.first<{
    id: string;
    course_id: string;
    kind: string;
    title: string;
    data: string;
    published: number;
  }>("SELECT id, course_id, kind, title, data, published FROM course_items WHERE id = ?", itemId);
  if (!item || item.kind !== "assignment") fail("not_found");
  return item as NonNullable<typeof item>;
}

async function workRow(ctx: Ctx, id: string) {
  const row = await ctx.db.first<WorkRow>("SELECT * FROM works WHERE id = ?", id);
  if (!row) fail("not_found");
  return row as WorkRow;
}

async function staffIds(ctx: Ctx, courseId: string) {
  return (
    await ctx.db.all<{ user_id: string }>(
      "SELECT user_id FROM course_staff WHERE course_id = ?",
      courseId,
    )
  ).map((row) => row.user_id);
}

// The report keeps the matched passages so the teacher and the student see the same evidence.
async function checkSimilarity(ctx: Ctx, row: WorkRow) {
  const report = await similarityReport(ctx.db, row.body, (source) => source === `work:${row.id}`);
  await ctx.db.run(
    "UPDATE works SET similarity = ?, similarity_report = ?, checked_at = ? WHERE id = ?",
    report.score,
    JSON.stringify(report),
    ctx.iso,
    row.id,
  );
  return report;
}

export const workApi = {
  save: userProcedure(
    z.object({
      itemId: z.string().max(40),
      body: z.string().max(60_000),
      links: z.array(z.string().trim().url().max(500)).max(10),
      file: z
        .object({
          name: z.string().max(200),
          type: z.string().max(120),
          data: z.string().max(1_400_000),
        })
        .nullable()
        .optional(),
      removeFile: z.boolean().optional(),
      process: processSchema,
      disclosure: z
        .object({
          level: z
            .number()
            .int()
            .refine((value): value is AiLevel => aiLevels.includes(value as AiLevel)),
          tools: z.string().max(300),
          how: z.string().max(2000),
        })
        .nullable()
        .optional(),
      pledge: z.boolean().optional(),
      submit: z.boolean(),
    }),
    async (ctx, input) => {
      const item = await loadItem(ctx, input.itemId);
      const access = await requireMember(ctx, item.course_id);
      if (!access.student) fail("forbidden");
      if (input.file && input.file.data.length * 0.75 > MAX_FILE_BYTES) fail("too_large");
      const existing = await ctx.db.first<WorkRow>(
        "SELECT * FROM works WHERE item_id = ? AND user_id = ?",
        item.id,
        ctx.user.id,
      );
      if (existing && (existing.status === "submitted" || existing.status === "graded"))
        fail("conflict");
      if (input.submit && (!input.pledge || !input.disclosure)) fail("invalid");
      const data = itemData(item.data);
      const id = existing?.id ?? newId();
      const status: WorkStatus = input.submit ? "submitted" : (existing?.status ?? "draft");
      const fileName = input.removeFile ? null : (input.file?.name ?? existing?.file_name ?? null);
      const fileType = input.removeFile ? null : (input.file?.type ?? existing?.file_type ?? null);
      const fileData = input.removeFile ? null : (input.file?.data ?? existing?.file_data ?? null);
      const disclosure = input.disclosure
        ? JSON.stringify(input.disclosure)
        : (existing?.disclosure ?? null);
      if (existing) {
        await ctx.db.run(
          `UPDATE works SET status = ?, body = ?, links = ?, file_name = ?, file_type = ?, file_data = ?, disclosure = ?,
             pledge = ?, process = ?, attempt = attempt + ?, max_score = ?, submitted_at = COALESCE(?, submitted_at), updated_at = ?
           WHERE id = ?`,
          status,
          input.body,
          JSON.stringify(input.links),
          fileName,
          fileType,
          fileData,
          disclosure,
          input.pledge ? 1 : existing.pledge,
          JSON.stringify(input.process),
          input.submit ? 1 : 0,
          data.points,
          input.submit ? ctx.iso : null,
          ctx.iso,
          id,
        );
      } else {
        await ctx.db.run(
          `INSERT INTO works (id, item_id, course_id, user_id, status, body, links, file_name, file_type, file_data, disclosure,
             pledge, process, attempt, max_score, submitted_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          id,
          item.id,
          item.course_id,
          ctx.user.id,
          status,
          input.body,
          JSON.stringify(input.links),
          fileName,
          fileType,
          fileData,
          disclosure,
          input.pledge ? 1 : 0,
          JSON.stringify(input.process),
          input.submit ? 1 : 0,
          data.points,
          input.submit ? ctx.iso : null,
          ctx.iso,
        );
      }
      if (input.submit) {
        await ctx.db.run(
          "INSERT INTO work_events (id, work_id, actor_id, kind, note, at) VALUES (?, ?, ?, 'submitted', '', ?)",
          newId(),
          id,
          ctx.user.id,
          ctx.iso,
        );
        // The text joins the corpus only once handed in, and is checked against everything before it.
        await ctx.db.batch(indexStatements(`work:${id}`, input.body));
        await checkSimilarity(ctx, await workRow(ctx, id));
        for (const teacher of await staffIds(ctx, item.course_id)) {
          await notify(
            ctx,
            teacher,
            "work_submitted",
            { name: ctx.user.name, title: item.title },
            `/teach/work/${id}`,
          );
        }
      }
      return workView(await workRow(ctx, id));
    },
  ),

  file: userProcedure(z.object({ id: z.string().max(40) }), async (ctx, input) => {
    const row = await workRow(ctx, input.id);
    if (row.user_id !== ctx.user.id) {
      const access = await courseAccess(ctx, row.course_id);
      if (!access.staff) fail("forbidden");
    }
    if (!row.file_data) fail("not_found");
    return {
      name: row.file_name ?? "file",
      type: row.file_type ?? "application/octet-stream",
      data: row.file_data ?? "",
    };
  }),

  // Everything the student has to hand in across their courses.
  mine: userProcedure(z.object({}).optional(), async (ctx) => {
    const rows = await ctx.db.all<{
      item_id: string;
      title: string;
      data: string;
      course_id: string;
      course_title: string;
      course_code: string;
      hue: number;
      status: WorkStatus | null;
      score: number | null;
      max_score: number | null;
      work_id: string | null;
    }>(
      `SELECT course_items.id AS item_id, course_items.title, course_items.data, courses.id AS course_id,
         courses.title AS course_title, courses.code AS course_code, courses.hue,
         works.status, works.score, works.max_score, works.id AS work_id
       FROM course_items JOIN courses ON courses.id = course_items.course_id
       LEFT JOIN works ON works.item_id = course_items.id AND works.user_id = ?
       WHERE course_items.kind = 'assignment' AND course_items.published = 1 AND courses.status = 'published'
         AND courses.id IN (
           SELECT course_id FROM enrollments WHERE user_id = ?
           UNION SELECT course_groups.course_id FROM course_groups JOIN memberships ON memberships.group_id = course_groups.group_id
           WHERE memberships.user_id = ?)`,
      ctx.user.id,
      ctx.user.id,
      ctx.user.id,
    );
    return rows
      .map((row) => {
        const data = itemData(row.data);
        return {
          itemId: row.item_id,
          title: row.title,
          courseId: row.course_id,
          courseTitle: row.course_title,
          courseCode: row.course_code,
          hue: row.hue,
          dueAt: data.dueAt,
          points: data.points,
          aiLevel: data.aiLevel,
          status: row.status,
          score: row.score,
          maxScore: row.max_score,
          workId: row.work_id,
        };
      })
      .sort((a, b) => (a.dueAt ?? "9999").localeCompare(b.dueAt ?? "9999"));
  }),

  // Work waiting for the teacher in the courses they teach.
  queue: teacherProcedure(
    z.object({
      courseId: z.string().max(40).optional(),
      status: z.enum(["submitted", "returned", "graded", "all"]).optional(),
    }),
    async (ctx, input) => {
      const status = input.status ?? "submitted";
      const rows = await ctx.db.all<{
        id: string;
        status: WorkStatus;
        submitted_at: string | null;
        similarity: number | null;
        process: string;
        body: string;
        attempt: number;
        user_name: string;
        user_hue: number;
        item_title: string;
        course_id: string;
        course_code: string;
        disclosure: string | null;
        data: string;
      }>(
        `SELECT works.id, works.status, works.submitted_at, works.similarity, works.process, works.body, works.attempt,
           works.disclosure, users.name AS user_name, users.hue AS user_hue, course_items.title AS item_title,
           course_items.data, courses.id AS course_id, courses.code AS course_code
         FROM works JOIN users ON users.id = works.user_id JOIN course_items ON course_items.id = works.item_id
         JOIN courses ON courses.id = works.course_id
         WHERE works.status <> 'draft' ${status === "all" ? "" : "AND works.status = ?"}
           ${input.courseId ? "AND works.course_id = ?" : ""}
           ${ctx.user.role === "admin" ? "" : "AND works.course_id IN (SELECT course_id FROM course_staff WHERE user_id = ?)"}
         ORDER BY works.submitted_at DESC LIMIT 300`,
        ...(status === "all" ? [] : [status]),
        ...(input.courseId ? [input.courseId] : []),
        ...(ctx.user.role === "admin" ? [] : [ctx.user.id]),
      );
      return rows.map((row) => {
        const process = { ...emptyProcess, ...parseJson<Partial<WritingProcess>>(row.process, {}) };
        const disclosure = parseJson<Disclosure | null>(row.disclosure, null);
        const data = itemData(row.data);
        return {
          id: row.id,
          status: row.status,
          submittedAt: row.submitted_at,
          similarity: row.similarity,
          signals: summarizeProcess(process, row.body.length).signals,
          overPolicy: disclosure ? disclosure.level > data.aiLevel : false,
          attempt: row.attempt,
          userName: row.user_name,
          userHue: row.user_hue,
          itemTitle: row.item_title,
          courseId: row.course_id,
          courseCode: row.course_code,
        };
      });
    },
  ),

  // The full review: the work, its integrity record and the student's assistant log for this task.
  review: userProcedure(z.object({ id: z.string().max(40) }), async (ctx, input) => {
    const row = await workRow(ctx, input.id);
    const access = await courseAccess(ctx, row.course_id);
    const own = row.user_id === ctx.user.id;
    if (!access.staff && !own) fail("forbidden");
    const item = await ctx.db.first<{ title: string; body: string; data: string }>(
      "SELECT title, body, data FROM course_items WHERE id = ?",
      row.item_id,
    );
    const student = await ctx.db.first<{ name: string; hue: number; email: string }>(
      "SELECT name, hue, email FROM users WHERE id = ?",
      row.user_id,
    );
    const logs = await ctx.db.all<{
      id: string;
      tool: string;
      input: string;
      output: string;
      mode: string;
      at: string;
    }>(
      "SELECT id, tool, input, output, mode, at FROM ai_logs WHERE user_id = ? AND item_id = ? ORDER BY at",
      row.user_id,
      row.item_id,
    );
    const events = await ctx.db.all<{ kind: string; note: string; at: string; actor: string }>(
      `SELECT work_events.kind, work_events.note, work_events.at, users.name AS actor FROM work_events
       JOIN users ON users.id = work_events.actor_id WHERE work_id = ? ORDER BY at`,
      row.id,
    );
    const view = workView(row);
    const data = itemData(item?.data);
    return {
      work: view,
      staff: access.staff,
      course: { id: access.course.id, code: access.course.code, title: access.course.title },
      item: { id: row.item_id, title: item?.title ?? "", body: item?.body ?? "", data },
      student: {
        id: row.user_id,
        name: student?.name ?? "",
        hue: student?.hue ?? 220,
        email: student?.email ?? "",
      },
      report: parseJson<SimilarityReport | null>(row.similarity_report, null),
      process: summarizeProcess(view.process, row.body.length),
      aiDraft: access.staff ? parseJson<unknown>(row.ai_draft, null) : null,
      logs,
      events,
    };
  }),

  recheck: teacherProcedure(z.object({ id: z.string().max(40) }), async (ctx, input) => {
    const row = await workRow(ctx, input.id);
    const access = await courseAccess(ctx, row.course_id);
    if (!access.staff) fail("forbidden");
    return checkSimilarity(ctx, row);
  }),

  grade: teacherProcedure(
    z.object({
      id: z.string().max(40),
      criteria: z.array(z.number().min(0).nullable()).max(30),
      score: z.number().min(0),
      feedback: z.string().trim().max(5000),
      status: z.enum(["graded", "returned"]),
    }),
    async (ctx, input) => {
      const row = await workRow(ctx, input.id);
      const access = await courseAccess(ctx, row.course_id);
      if (!access.staff) fail("forbidden");
      const item = await ctx.db.first<{ id: string; title: string; data: string }>(
        "SELECT id, title, data FROM course_items WHERE id = ?",
        row.item_id,
      );
      const data = itemData(item?.data);
      const score = Math.min(input.score, data.points);
      await ctx.db.run(
        "UPDATE works SET status = ?, score = ?, max_score = ?, criteria = ?, feedback = ?, grader_id = ?, graded_at = ?, updated_at = ? WHERE id = ?",
        input.status,
        input.status === "graded" ? score : row.score,
        data.points,
        JSON.stringify(input.criteria),
        input.feedback,
        ctx.user.id,
        ctx.iso,
        ctx.iso,
        row.id,
      );
      await ctx.db.run(
        "INSERT INTO work_events (id, work_id, actor_id, kind, note, at) VALUES (?, ?, ?, ?, ?, ?)",
        newId(),
        row.id,
        ctx.user.id,
        input.status,
        input.feedback.slice(0, 300),
        ctx.iso,
      );
      if (input.status === "graded" && item) {
        const columnId = await syncItemColumn(
          ctx.db,
          {
            id: item.id,
            courseId: row.course_id,
            title: item.title,
            period: data.period,
            weight: data.weight,
            points: data.points,
          },
          newId,
        );
        await ctx.db.run(
          "INSERT INTO grade_cells (column_id, user_id, value, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT (column_id, user_id) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at",
          columnId,
          row.user_id,
          score,
          ctx.iso,
        );
      }
      await notify(
        ctx,
        row.user_id,
        input.status === "graded" ? "work_graded" : "work_returned",
        { title: item?.title ?? "", score, max: data.points },
        `/c/${row.course_id}/i/${row.item_id}`,
      );
      await audit(ctx, `work.${input.status}`, row.id, { score });
      const next = await ctx.db.first<{ id: string }>(
        `SELECT id FROM works WHERE status = 'submitted' AND course_id = ? AND id <> ? ORDER BY submitted_at LIMIT 1`,
        row.course_id,
        row.id,
      );
      return { ok: true, nextId: next?.id ?? null };
    },
  ),
};
