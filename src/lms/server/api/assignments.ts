import { z } from "zod";

import { checklistLength, gradedPoints, lessonIds, trackLessons } from "../../course";
import { XP } from "../../gamification";
import type { SubmissionStatus, SubmissionView } from "../../types";
import { newId } from "../crypto";
import type { Db } from "../db";
import {
  awardXp,
  currentXp,
  fail,
  isTeacher,
  notify,
  parseJson,
  settleAwards,
  teacherProcedure,
  userProcedure,
  type AuthedCtx,
} from "../core";

const lessonId = z.string().refine((value) => lessonIds.has(value));
// Files are kept in the database, so they stay small; bigger work goes in as a link.
const MAX_FILE_BYTES = 1_000_000;

type SubmissionRow = {
  id: string;
  user_id: string;
  user_name: string;
  user_hue: number;
  lesson_id: string;
  status: SubmissionStatus;
  body: string;
  links: string;
  file_name: string | null;
  file_type: string | null;
  has_file: number;
  attempt: number;
  score: number | null;
  max_score: number | null;
  feedback: string | null;
  checklist: string;
  reviewer_name: string | null;
  submitted_at: string | null;
  reviewed_at: string | null;
  updated_at: string;
};

const SELECT = `SELECT submissions.id, submissions.user_id, author.name AS user_name, author.hue AS user_hue,
  submissions.lesson_id, submissions.status, submissions.body, submissions.links, submissions.file_name,
  submissions.file_type, submissions.file_data IS NOT NULL AS has_file, submissions.attempt, submissions.score,
  submissions.max_score, submissions.feedback, submissions.checklist, reviewer.name AS reviewer_name,
  submissions.submitted_at, submissions.reviewed_at, submissions.updated_at
  FROM submissions JOIN users author ON author.id = submissions.user_id
  LEFT JOIN users reviewer ON reviewer.id = submissions.reviewer_id`;

async function dueAt(db: Db, userId: string, lesson: string) {
  const row = await db.first<{ due_at: string | null }>(
    `SELECT MIN(class_sessions.due_at) AS due_at FROM class_sessions
     JOIN memberships ON memberships.group_id = class_sessions.group_id AND memberships.user_id = ?
     WHERE class_sessions.lesson_id = ?`,
    userId,
    lesson,
  );
  return row?.due_at ?? null;
}

async function view(db: Db, row: SubmissionRow): Promise<SubmissionView> {
  const events = await db.all<{ kind: string; note: string; at: string; actor_name: string }>(
    `SELECT submission_events.kind, submission_events.note, submission_events.at, users.name AS actor_name
     FROM submission_events JOIN users ON users.id = submission_events.actor_id
     WHERE submission_events.submission_id = ? ORDER BY submission_events.at`,
    row.id,
  );
  return {
    id: row.id,
    userId: row.user_id,
    userName: row.user_name,
    userHue: row.user_hue,
    lessonId: row.lesson_id,
    status: row.status,
    body: row.body,
    links: parseJson<string[]>(row.links, []),
    fileName: row.file_name,
    fileType: row.file_type,
    hasFile: Boolean(row.has_file),
    attempt: row.attempt,
    score: row.score,
    maxScore: row.max_score ?? gradedPoints[row.lesson_id] ?? null,
    feedback: row.feedback,
    checklist: parseJson<boolean[]>(row.checklist, []),
    reviewerName: row.reviewer_name,
    submittedAt: row.submitted_at,
    reviewedAt: row.reviewed_at,
    updatedAt: row.updated_at,
    dueAt: await dueAt(db, row.user_id, row.lesson_id),
    events: events.map((event) => ({
      kind: event.kind,
      note: event.note,
      at: event.at,
      actorName: event.actor_name,
    })),
  };
}

// A teacher sees work of the groups they teach; an admin sees everything.
async function canReview(ctx: AuthedCtx, studentId: string) {
  if (ctx.user.role === "admin") return true;
  const row = await ctx.db.first(
    `SELECT 1 FROM memberships JOIN groups ON groups.id = memberships.group_id
     WHERE memberships.user_id = ? AND groups.teacher_id = ?`,
    studentId,
    ctx.user.id,
  );
  return Boolean(row);
}

async function addEvent(ctx: AuthedCtx, submissionId: string, kind: string, note = "") {
  await ctx.db.run(
    "INSERT INTO submission_events (id, submission_id, actor_id, kind, note, at) VALUES (?, ?, ?, ?, ?, ?)",
    newId(),
    submissionId,
    ctx.user.id,
    kind,
    note,
    ctx.iso,
  );
}

const work = z.object({
  lessonId,
  body: z.string().max(30_000),
  links: z.array(z.string().trim().url().max(500)).max(5),
  file: z
    .object({ name: z.string().max(200), type: z.string().max(120), data: z.string() })
    .nullable()
    .optional(),
  removeFile: z.boolean().optional(),
});

export const assignmentsApi = {
  mine: userProcedure(z.object({}).optional(), async (ctx) => {
    const rows = await ctx.db.all<{
      lesson_id: string;
      status: SubmissionStatus;
      score: number | null;
      updated_at: string;
    }>(
      "SELECT lesson_id, status, score, updated_at FROM submissions WHERE user_id = ?",
      ctx.user.id,
    );
    const due = await ctx.db.all<{ lesson_id: string; due_at: string }>(
      `SELECT class_sessions.lesson_id, MIN(class_sessions.due_at) AS due_at FROM class_sessions
       JOIN memberships ON memberships.group_id = class_sessions.group_id AND memberships.user_id = ?
       WHERE class_sessions.due_at IS NOT NULL GROUP BY class_sessions.lesson_id`,
      ctx.user.id,
    );
    const byLesson = new Map(rows.map((row) => [row.lesson_id, row]));
    const dueByLesson = new Map(due.map((row) => [row.lesson_id, row.due_at]));
    return trackLessons(ctx.user.trackId).map((lesson) => ({
      lessonId: lesson.id,
      status: byLesson.get(lesson.id)?.status ?? null,
      score: byLesson.get(lesson.id)?.score ?? null,
      maxScore: gradedPoints[lesson.id] ?? null,
      updatedAt: byLesson.get(lesson.id)?.updated_at ?? null,
      dueAt: dueByLesson.get(lesson.id) ?? null,
    }));
  }),

  get: userProcedure(z.object({ lessonId }), async (ctx, input) => {
    const row = await ctx.db.first<SubmissionRow>(
      `${SELECT} WHERE submissions.user_id = ? AND submissions.lesson_id = ?`,
      ctx.user.id,
      input.lessonId,
    );
    return {
      submission: row ? await view(ctx.db, row) : null,
      dueAt: await dueAt(ctx.db, ctx.user.id, input.lessonId),
    };
  }),

  save: userProcedure(work.extend({ submit: z.boolean() }), async (ctx, input) => {
    if (input.file && input.file.data.length > MAX_FILE_BYTES * 1.37) fail("too_large");
    const existing = await ctx.db.first<{ id: string; status: SubmissionStatus; attempt: number }>(
      "SELECT id, status, attempt FROM submissions WHERE user_id = ? AND lesson_id = ?",
      ctx.user.id,
      input.lessonId,
    );
    // Work under review or already accepted is frozen until the teacher returns it.
    if (existing && (existing.status === "submitted" || existing.status === "accepted"))
      fail("conflict");
    const before = await currentXp(ctx, ctx.user.id);
    const id = existing?.id ?? newId();
    const status: SubmissionStatus = input.submit ? "submitted" : (existing?.status ?? "draft");
    const attempt = (existing?.attempt ?? 0) + (input.submit ? 1 : 0);
    const fileUpdate = input.file
      ? ", file_name = ?, file_type = ?, file_data = ?"
      : input.removeFile
        ? ", file_name = NULL, file_type = NULL, file_data = NULL"
        : "";
    const fileParams = input.file ? [input.file.name, input.file.type, input.file.data] : [];

    if (existing) {
      await ctx.db.run(
        `UPDATE submissions SET status = ?, body = ?, links = ?, attempt = ?, updated_at = ?,
         submitted_at = CASE WHEN ? THEN ? ELSE submitted_at END${fileUpdate} WHERE id = ?`,
        status,
        input.body,
        JSON.stringify(input.links),
        attempt,
        ctx.iso,
        input.submit ? 1 : 0,
        ctx.iso,
        ...fileParams,
        id,
      );
    } else {
      await ctx.db.run(
        `INSERT INTO submissions (id, user_id, lesson_id, status, body, links, attempt, max_score, updated_at, submitted_at,
         file_name, file_type, file_data) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        id,
        ctx.user.id,
        input.lessonId,
        status,
        input.body,
        JSON.stringify(input.links),
        attempt,
        gradedPoints[input.lessonId] ?? null,
        ctx.iso,
        input.submit ? ctx.iso : null,
        input.file?.name ?? null,
        input.file?.type ?? null,
        input.file?.data ?? null,
      );
    }
    if (input.submit) {
      await addEvent(ctx, id, "submitted");
      await awardXp(ctx, ctx.user.id, "submit", input.lessonId, XP.submit);
      const teachers = await ctx.db.all<{ teacher_id: string }>(
        `SELECT DISTINCT groups.teacher_id FROM memberships JOIN groups ON groups.id = memberships.group_id
         WHERE memberships.user_id = ?`,
        ctx.user.id,
      );
      for (const teacher of teachers) {
        await notify(
          ctx,
          teacher.teacher_id,
          "submission",
          { name: ctx.user.name, lessonId: input.lessonId },
          `/teach/review/${id}`,
        );
      }
    }
    return { award: await settleAwards(ctx, ctx.user.id, before) };
  }),

  file: userProcedure(z.object({ id: z.string().max(40) }), async (ctx, input) => {
    const row = await ctx.db.first<{
      user_id: string;
      file_name: string | null;
      file_type: string | null;
      file_data: string | null;
    }>("SELECT user_id, file_name, file_type, file_data FROM submissions WHERE id = ?", input.id);
    if (!row?.file_data) fail("not_found");
    if (
      row &&
      row.user_id !== ctx.user.id &&
      !(isTeacher(ctx.user) && (await canReview(ctx, row.user_id)))
    )
      fail("forbidden");
    return {
      name: row?.file_name ?? "file",
      type: row?.file_type ?? "application/octet-stream",
      data: row?.file_data ?? "",
    };
  }),

  queue: teacherProcedure(
    z.object({
      status: z.enum(["submitted", "returned", "accepted", "all"]),
      groupId: z.string().max(40).optional(),
    }),
    async (ctx, input) => {
      const filters = ["submissions.status <> 'draft'"];
      const params: string[] = [];
      if (input.status !== "all") {
        filters.push("submissions.status = ?");
        params.push(input.status);
      }
      if (ctx.user.role !== "admin") {
        filters.push(
          `submissions.user_id IN (SELECT memberships.user_id FROM memberships JOIN groups ON groups.id = memberships.group_id WHERE groups.teacher_id = ?)`,
        );
        params.push(ctx.user.id);
      }
      if (input.groupId) {
        filters.push("submissions.user_id IN (SELECT user_id FROM memberships WHERE group_id = ?)");
        params.push(input.groupId);
      }
      const rows = await ctx.db.all<SubmissionRow>(
        `${SELECT} WHERE ${filters.join(" AND ")} ORDER BY submissions.submitted_at DESC LIMIT 200`,
        ...params,
      );
      return rows.map((row) => ({
        id: row.id,
        userName: row.user_name,
        userHue: row.user_hue,
        lessonId: row.lesson_id,
        status: row.status,
        attempt: row.attempt,
        score: row.score,
        maxScore: row.max_score ?? gradedPoints[row.lesson_id] ?? null,
        submittedAt: row.submitted_at,
        hasFile: Boolean(row.has_file),
      }));
    },
  ),

  review: teacherProcedure(z.object({ id: z.string().max(40) }), async (ctx, input) => {
    const row = await ctx.db.first<SubmissionRow>(`${SELECT} WHERE submissions.id = ?`, input.id);
    if (!row) fail("not_found");
    if (row && !(await canReview(ctx, row.user_id))) fail("forbidden");
    return view(ctx.db, row as SubmissionRow);
  }),

  grade: teacherProcedure(
    z.object({
      id: z.string().max(40),
      decision: z.enum(["accept", "return"]),
      score: z.number().int().min(0).max(100).nullable(),
      feedback: z.string().max(10_000),
      checklist: z.array(z.boolean()).max(20),
    }),
    async (ctx, input) => {
      const row = await ctx.db.first<{
        user_id: string;
        lesson_id: string;
        status: SubmissionStatus;
      }>("SELECT user_id, lesson_id, status FROM submissions WHERE id = ?", input.id);
      if (!row) fail("not_found");
      const submission = row as { user_id: string; lesson_id: string; status: SubmissionStatus };
      if (!(await canReview(ctx, submission.user_id))) fail("forbidden");
      if (submission.status === "draft") fail("conflict");
      const max = gradedPoints[submission.lesson_id] ?? null;
      const score = max === null ? null : Math.min(input.score ?? 0, max);
      const checklist = input.checklist.slice(0, checklistLength(submission.lesson_id));
      const before = await currentXp(ctx, submission.user_id);
      await ctx.db.run(
        `UPDATE submissions SET status = ?, score = ?, max_score = ?, feedback = ?, checklist = ?, reviewer_id = ?,
         reviewed_at = ?, updated_at = ? WHERE id = ?`,
        input.decision === "accept" ? "accepted" : "returned",
        score,
        max,
        input.feedback,
        JSON.stringify(checklist),
        ctx.user.id,
        ctx.iso,
        ctx.iso,
        input.id,
      );
      await addEvent(
        ctx,
        input.id,
        input.decision === "accept" ? "accepted" : "returned",
        input.feedback.slice(0, 500),
      );
      if (input.decision === "accept") {
        await awardXp(
          ctx,
          submission.user_id,
          "accepted",
          submission.lesson_id,
          XP.accepted + (score ?? 0),
        );
      }
      await notify(
        ctx,
        submission.user_id,
        input.decision === "accept" ? "accepted" : "returned",
        { lessonId: submission.lesson_id, score: score ?? "", max: max ?? "" },
        `/assignments/${submission.lesson_id}`,
      );
      await settleAwards(ctx, submission.user_id, before);
      return { ok: true };
    },
  ),
};
