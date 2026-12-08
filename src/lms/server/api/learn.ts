import { z } from "zod";

import {
  gradedPoints,
  isLessonMark,
  isStudioField,
  lessonIds,
  maxCourseScore,
  trackLessons,
} from "../../course";
import { isEngineeringId, isEngineeringMark } from "../../../lib/engineering-marks";
import { XP, localDay, streakFrom } from "../../gamification";
import type { AttendanceStatus, LearnState, SubmissionStatus } from "../../types";
import { newId } from "../crypto";
import type { Db } from "../db";
import {
  awardXp,
  currentXp,
  fail,
  none,
  publicProcedure,
  settleAwards,
  userProcedure,
} from "../core";

const lessonId = z.string().refine((value) => lessonIds.has(value));
// Stages of a course lesson, or the marks of Proto AI Engineering (lib/engineering-marks.ts).
const markedId = z.string().refine((value) => lessonIds.has(value) || isEngineeringId(value));
const isMark = (id: string, mark: string) => isLessonMark(id, mark) || isEngineeringMark(id, mark);

export async function learnState(db: Db, userId: string): Promise<LearnState> {
  const [completed, quiz, steps, submissions, attendance] = await Promise.all([
    db.all<{ lesson_id: string; completed_at: string }>(
      "SELECT lesson_id, completed_at FROM lesson_progress WHERE user_id = ?",
      userId,
    ),
    db.all<{ lesson_id: string; best: number; total: number; updated_at: string }>(
      "SELECT lesson_id, best, total, updated_at FROM quiz_results WHERE user_id = ?",
      userId,
    ),
    db.all<{ lesson_id: string; step_id: string }>(
      "SELECT lesson_id, step_id FROM lesson_steps WHERE user_id = ? ORDER BY done_at, step_id",
      userId,
    ),
    db.all<{ lesson_id: string; status: SubmissionStatus }>(
      "SELECT lesson_id, status FROM submissions WHERE user_id = ?",
      userId,
    ),
    db.all<{ lesson_id: string; status: AttendanceStatus }>(
      `SELECT class_sessions.lesson_id, attendance.status FROM attendance
       JOIN class_sessions ON class_sessions.id = attendance.session_id
       WHERE attendance.user_id = ? ORDER BY attendance.marked_at`,
      userId,
    ),
  ]);
  return {
    completed: Object.fromEntries(completed.map((row) => [row.lesson_id, row.completed_at])),
    quiz: Object.fromEntries(
      quiz.map((row) => [row.lesson_id, { best: row.best, total: row.total, at: row.updated_at }]),
    ),
    steps: steps.reduce<Record<string, string[]>>((all, row) => {
      (all[row.lesson_id] ??= []).push(row.step_id);
      return all;
    }, {}),
    submissions: Object.fromEntries(submissions.map((row) => [row.lesson_id, row.status])),
    attendance: Object.fromEntries(attendance.map((row) => [row.lesson_id, row.status])),
  };
}

export async function attendanceRate(db: Db, userId: string) {
  const row = await db.first<{ total: number; attended: number }>(
    `SELECT COUNT(*) AS total,
            SUM(CASE WHEN attendance.status IN ('present', 'late', 'excused') THEN 1 ELSE 0 END) AS attended
     FROM class_sessions
     JOIN memberships ON memberships.group_id = class_sessions.group_id AND memberships.user_id = ?
     LEFT JOIN attendance ON attendance.session_id = class_sessions.id AND attendance.user_id = memberships.user_id
     WHERE class_sessions.status = 'closed'`,
    userId,
  );
  const total = row?.total ?? 0;
  return {
    total,
    attended: row?.attended ?? 0,
    percent: total ? Math.round(((row?.attended ?? 0) / total) * 100) : null,
  };
}

export const learnApi = {
  state: userProcedure(none, async (ctx) => learnState(ctx.db, ctx.user.id)),

  complete: userProcedure(z.object({ lessonId, done: z.boolean() }), async (ctx, input) => {
    const before = await currentXp(ctx, ctx.user.id);
    if (input.done) {
      await ctx.db.run(
        "INSERT OR IGNORE INTO lesson_progress (user_id, lesson_id, completed_at) VALUES (?, ?, ?)",
        ctx.user.id,
        input.lessonId,
        ctx.iso,
      );
      await awardXp(ctx, ctx.user.id, "lesson", input.lessonId, XP.lesson);
    } else {
      await ctx.db.run(
        "DELETE FROM lesson_progress WHERE user_id = ? AND lesson_id = ?",
        ctx.user.id,
        input.lessonId,
      );
    }
    return {
      state: await learnState(ctx.db, ctx.user.id),
      award: await settleAwards(ctx, ctx.user.id, before),
    };
  }),

  quiz: userProcedure(
    z.object({
      lessonId,
      correct: z.number().int().min(0).max(50),
      total: z.number().int().min(1).max(50),
    }),
    async (ctx, input) => {
      const before = await currentXp(ctx, ctx.user.id);
      const correct = Math.min(input.correct, input.total);
      const previous = await ctx.db.first<{ best: number }>(
        "SELECT best FROM quiz_results WHERE user_id = ? AND lesson_id = ?",
        ctx.user.id,
        input.lessonId,
      );
      await ctx.db.run(
        `INSERT INTO quiz_results (user_id, lesson_id, best, total, attempts, updated_at) VALUES (?, ?, ?, ?, 1, ?)
         ON CONFLICT (user_id, lesson_id) DO UPDATE SET
           best = MAX(best, excluded.best), total = excluded.total, attempts = attempts + 1, updated_at = excluded.updated_at`,
        ctx.user.id,
        input.lessonId,
        correct,
        input.total,
        ctx.iso,
      );
      // Points only for improving the best result, so retries never farm experience.
      const gain = correct - (previous?.best ?? 0);
      if (gain > 0)
        await awardXp(ctx, ctx.user.id, `quiz:${correct}`, input.lessonId, gain * XP.quizPoint);
      if (correct === input.total)
        await awardXp(ctx, ctx.user.id, "quiz-perfect", input.lessonId, XP.quizPerfect);
      return {
        state: await learnState(ctx.db, ctx.user.id),
        award: await settleAwards(ctx, ctx.user.id, before),
      };
    },
  ),

  // What the student wrote in the workshop of a lesson, by field.
  answers: userProcedure(z.object({ lessonId }), async (ctx, input) => {
    const rows = await ctx.db.all<{ field_id: string; body: string }>(
      "SELECT field_id, body FROM lesson_answers WHERE user_id = ? AND lesson_id = ?",
      ctx.user.id,
      input.lessonId,
    );
    return Object.fromEntries(rows.map((row) => [row.field_id, row.body]));
  }),

  saveAnswer: userProcedure(
    z.object({ lessonId, fieldId: z.string().max(60), body: z.string().max(6000) }),
    async (ctx, input) => {
      if (!isStudioField(input.lessonId, input.fieldId)) fail("invalid");
      await ctx.db.run(
        `INSERT INTO lesson_answers (user_id, lesson_id, field_id, body, updated_at) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT (user_id, lesson_id, field_id) DO UPDATE SET body = excluded.body, updated_at = excluded.updated_at`,
        ctx.user.id,
        input.lessonId,
        input.fieldId,
        input.body,
        ctx.iso,
      );
      return { ok: true };
    },
  ),

  // A stage of a lesson closed, or a line of its self-check ticked.
  step: userProcedure(
    z.object({ lessonId: markedId, stepId: z.string().max(40), done: z.boolean() }),
    async (ctx, input) => {
      if (!isMark(input.lessonId, input.stepId)) fail("invalid");
      if (input.done) {
        await ctx.db.run(
          "INSERT OR IGNORE INTO lesson_steps (user_id, lesson_id, step_id, done_at) VALUES (?, ?, ?, ?)",
          ctx.user.id,
          input.lessonId,
          input.stepId,
          ctx.iso,
        );
      } else {
        await ctx.db.run(
          "DELETE FROM lesson_steps WHERE user_id = ? AND lesson_id = ? AND step_id = ?",
          ctx.user.id,
          input.lessonId,
          input.stepId,
        );
      }
      return learnState(ctx.db, ctx.user.id);
    },
  ),

  // Progress made before signing up lives in the browser: bring it along once.
  importLocal: userProcedure(
    z.object({
      completed: z.record(z.string()).default({}),
      quiz: z
        .record(z.object({ best: z.number().int().min(0), total: z.number().int().min(1) }))
        .default({}),
      // Proto AI Engineering keeps up to 210 marks under one id (lib/engineering-marks.ts).
      steps: z.record(z.array(z.string().max(40)).max(240)).default({}),
    }),
    async (ctx, input) => {
      const statements = [
        ...Object.entries(input.steps).flatMap(([id, marks]) =>
          marks
            .filter((mark) => isMark(id, mark))
            .map((mark) => ({
              sql: "INSERT OR IGNORE INTO lesson_steps (user_id, lesson_id, step_id, done_at) VALUES (?, ?, ?, ?)",
              params: [ctx.user.id, id, mark, ctx.iso],
            })),
        ),
        ...Object.keys(input.completed)
          .filter((id) => lessonIds.has(id))
          .map((id) => ({
            sql: "INSERT OR IGNORE INTO lesson_progress (user_id, lesson_id, completed_at) VALUES (?, ?, ?)",
            params: [ctx.user.id, id, ctx.iso],
          })),
        ...Object.entries(input.quiz)
          .filter(([id]) => lessonIds.has(id))
          .map(([id, record]) => ({
            sql: `INSERT INTO quiz_results (user_id, lesson_id, best, total, updated_at) VALUES (?, ?, ?, ?, ?)
                  ON CONFLICT (user_id, lesson_id) DO UPDATE SET best = MAX(best, excluded.best)`,
            params: [ctx.user.id, id, Math.min(record.best, record.total), record.total, ctx.iso],
          })),
      ];
      await ctx.db.batch(statements);
      return learnState(ctx.db, ctx.user.id);
    },
  ),

  note: userProcedure(z.object({ lessonId }), async (ctx, input) => {
    const row = await ctx.db.first<{ body: string; updated_at: string }>(
      "SELECT body, updated_at FROM notes WHERE user_id = ? AND lesson_id = ?",
      ctx.user.id,
      input.lessonId,
    );
    return { body: row?.body ?? "", updatedAt: row?.updated_at ?? null };
  }),

  saveNote: userProcedure(
    z.object({ lessonId, body: z.string().max(20_000) }),
    async (ctx, input) => {
      await ctx.db.run(
        `INSERT INTO notes (user_id, lesson_id, body, updated_at) VALUES (?, ?, ?, ?)
       ON CONFLICT (user_id, lesson_id) DO UPDATE SET body = excluded.body, updated_at = excluded.updated_at`,
        ctx.user.id,
        input.lessonId,
        input.body,
        ctx.iso,
      );
      return { updatedAt: ctx.iso };
    },
  ),

  dashboard: userProcedure(none, async (ctx) => {
    const userId = ctx.user.id;
    const state = await learnState(ctx.db, userId);
    const track = trackLessons(ctx.user.trackId);
    const since = localDay(new Date(ctx.now.getTime() - 140 * 86_400_000));
    const days = await ctx.db.all<{ day: string; xp: number }>(
      "SELECT day, SUM(amount) AS xp FROM xp_events WHERE user_id = ? AND day >= ? GROUP BY day",
      userId,
      since,
    );
    const allDays = (
      await ctx.db.all<{ day: string }>(
        "SELECT DISTINCT day FROM xp_events WHERE user_id = ?",
        userId,
      )
    ).map((row) => row.day);

    const groups = await ctx.db.all<{ id: string; name: string; teacher: string }>(
      `SELECT groups.id, groups.name, users.name AS teacher FROM memberships
       JOIN groups ON groups.id = memberships.group_id JOIN users ON users.id = groups.teacher_id
       WHERE memberships.user_id = ? AND groups.archived = 0`,
      userId,
    );
    const upcoming = await ctx.db.all<{
      id: string;
      lesson_id: string;
      starts_at: string;
      status: string;
      group_name: string;
      topic: string;
    }>(
      `SELECT class_sessions.id, class_sessions.lesson_id, class_sessions.starts_at, class_sessions.status,
              class_sessions.topic, groups.name AS group_name
       FROM class_sessions JOIN memberships ON memberships.group_id = class_sessions.group_id AND memberships.user_id = ?
       JOIN groups ON groups.id = class_sessions.group_id
       WHERE class_sessions.status <> 'closed' AND class_sessions.starts_at >= ?
       ORDER BY class_sessions.starts_at LIMIT 4`,
      userId,
      new Date(ctx.now.getTime() - 3 * 3_600_000).toISOString(),
    );
    const deadlines = await ctx.db.all<{ lesson_id: string; due_at: string }>(
      `SELECT class_sessions.lesson_id, MIN(class_sessions.due_at) AS due_at FROM class_sessions
       JOIN memberships ON memberships.group_id = class_sessions.group_id AND memberships.user_id = ?
       LEFT JOIN submissions ON submissions.user_id = memberships.user_id AND submissions.lesson_id = class_sessions.lesson_id
       WHERE class_sessions.due_at IS NOT NULL AND class_sessions.due_at >= ?
         AND (submissions.status IS NULL OR submissions.status IN ('draft', 'returned'))
       GROUP BY class_sessions.lesson_id ORDER BY due_at LIMIT 5`,
      userId,
      ctx.iso,
    );
    const feedback = await ctx.db.all<{
      lesson_id: string;
      status: string;
      score: number | null;
      reviewed_at: string;
    }>(
      `SELECT lesson_id, status, score, reviewed_at FROM submissions
       WHERE user_id = ? AND reviewed_at IS NOT NULL ORDER BY reviewed_at DESC LIMIT 3`,
      userId,
    );
    const score = await ctx.db.first<{ score: number | null }>(
      "SELECT SUM(score) AS score FROM submissions WHERE user_id = ? AND status = 'accepted'",
      userId,
    );
    const achievements = (
      await ctx.db.all<{ key: string }>(
        "SELECT key FROM achievements WHERE user_id = ? ORDER BY awarded_at",
        userId,
      )
    ).map((row) => row.key);
    const groupId = groups[0]?.id ?? null;
    const rank = groupId
      ? await ctx.db.first<{ rank: number; size: number }>(
          `SELECT (SELECT COUNT(*) FROM memberships m JOIN users u ON u.id = m.user_id
                   WHERE m.group_id = ? AND u.xp > (SELECT xp FROM users WHERE id = ?)) + 1 AS rank,
                  (SELECT COUNT(*) FROM memberships m JOIN users u ON u.id = m.user_id
                   WHERE m.group_id = ?) AS size`,
          groupId,
          userId,
          groupId,
        )
      : null;

    return {
      state,
      trackId: ctx.user.trackId,
      trackTotal: track.length,
      trackDone: track.filter((lesson) => state.completed[lesson.id]).length,
      nextLessonId: track.find((lesson) => !state.completed[lesson.id])?.id ?? null,
      xp: (await currentXp(ctx, userId)) ?? ctx.user.xp,
      streak: streakFrom(allDays, localDay(ctx.now)),
      activity: Object.fromEntries(days.map((row) => [row.day, row.xp])),
      today: localDay(ctx.now),
      groups,
      upcoming: upcoming.map((row) => ({
        id: row.id,
        lessonId: row.lesson_id,
        startsAt: row.starts_at,
        status: row.status,
        groupName: row.group_name,
        // Classes of campus courses have a topic instead of a Proto AI lesson.
        topic: row.topic,
      })),
      deadlines: deadlines.map((row) => ({
        lessonId: row.lesson_id,
        dueAt: row.due_at,
        // Flagged red on the dashboard when less than three days are left.
        soon: Date.parse(row.due_at) - ctx.now.getTime() < 3 * 86_400_000,
      })),
      feedback: feedback.map((row) => ({
        lessonId: row.lesson_id,
        status: row.status,
        score: row.score,
        maxScore: gradedPoints[row.lesson_id] ?? null,
        at: row.reviewed_at,
      })),
      score: score?.score ?? 0,
      maxScore: maxCourseScore,
      attendance: await attendanceRate(ctx.db, userId),
      achievements,
      rank: rank && rank.size > 0 ? rank : null,
    };
  }),

  leaderboard: userProcedure(
    z.object({ groupId: z.string().max(40).optional() }),
    async (ctx, input) => {
      const groups = await ctx.db.all<{ id: string; name: string }>(
        ctx.user.role === "admin"
          ? "SELECT id, name FROM groups WHERE archived = 0 ORDER BY name"
          : `SELECT groups.id, groups.name FROM groups LEFT JOIN memberships ON memberships.group_id = groups.id
           WHERE groups.archived = 0 AND (memberships.user_id = ? OR groups.teacher_id = ?)
           GROUP BY groups.id ORDER BY groups.name`,
        ...(ctx.user.role === "admin" ? [] : [ctx.user.id, ctx.user.id]),
      );
      const groupId =
        input.groupId && groups.some((group) => group.id === input.groupId)
          ? input.groupId
          : groups[0]?.id;
      const rows = groupId
        ? await ctx.db.all<{
            id: string;
            name: string;
            hue: number;
            xp: number;
            lessons: number;
            streak_days: number;
          }>(
            `SELECT users.id, users.name, users.hue, users.xp,
                  (SELECT COUNT(*) FROM lesson_progress WHERE user_id = users.id) AS lessons,
                  (SELECT COUNT(DISTINCT day) FROM xp_events WHERE user_id = users.id) AS streak_days
           FROM memberships JOIN users ON users.id = memberships.user_id
           WHERE memberships.group_id = ? AND users.blocked = 0
           ORDER BY users.xp DESC, users.name LIMIT 50`,
            groupId,
          )
        : [];
      return { groups, groupId: groupId ?? null, rows };
    },
  ),

  achievements: userProcedure(none, async (ctx) =>
    ctx.db.all<{ key: string; awarded_at: string }>(
      "SELECT key, awarded_at FROM achievements WHERE user_id = ? ORDER BY awarded_at",
      ctx.user.id,
    ),
  ),

  certificate: userProcedure(none, async (ctx) => {
    const existing = await ctx.db.first<{
      id: string;
      track_id: string;
      score: number;
      attendance: number;
      issued_at: string;
    }>(
      "SELECT * FROM certificates WHERE user_id = ? AND track_id = ?",
      ctx.user.id,
      ctx.user.trackId,
    );
    const state = await learnState(ctx.db, ctx.user.id);
    const track = trackLessons(ctx.user.trackId);
    const done = track.filter((lesson) => state.completed[lesson.id]).length;
    const attendance = await attendanceRate(ctx.db, ctx.user.id);
    return {
      certificate: existing,
      done,
      total: track.length,
      attendance: attendance.percent,
      eligible: done === track.length && (attendance.percent === null || attendance.percent >= 70),
    };
  }),

  issueCertificate: userProcedure(none, async (ctx) => {
    const state = await learnState(ctx.db, ctx.user.id);
    const track = trackLessons(ctx.user.trackId);
    const attendance = await attendanceRate(ctx.db, ctx.user.id);
    const done = track.every((lesson) => state.completed[lesson.id]);
    if (!done || (attendance.percent !== null && attendance.percent < 70)) fail("forbidden");
    const score = await ctx.db.first<{ score: number | null }>(
      "SELECT SUM(score) AS score FROM submissions WHERE user_id = ? AND status = 'accepted'",
      ctx.user.id,
    );
    await ctx.db.run(
      `INSERT OR IGNORE INTO certificates (id, user_id, track_id, score, attendance, issued_at) VALUES (?, ?, ?, ?, ?, ?)`,
      newId(),
      ctx.user.id,
      ctx.user.trackId,
      score?.score ?? 0,
      attendance.percent ?? 100,
      ctx.iso,
    );
    return { ok: true };
  }),

  verifyCertificate: publicProcedure(z.object({ id: z.string().max(40) }), async (ctx, input) => {
    const row = await ctx.db.first<{
      name: string;
      track_id: string;
      score: number;
      attendance: number;
      issued_at: string;
    }>(
      `SELECT users.name, certificates.track_id, certificates.score, certificates.attendance, certificates.issued_at
       FROM certificates JOIN users ON users.id = certificates.user_id WHERE certificates.id = ?`,
      input.id,
    );
    return row ? { ...row, maxScore: maxCourseScore } : null;
  }),
};
