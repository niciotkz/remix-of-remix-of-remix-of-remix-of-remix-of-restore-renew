import { z } from "zod";

import { lessonIds, trackLessons } from "../../course";
import { TZ_OFFSET_MIN, XP } from "../../gamification";
import type { AttendanceStatus, ClassSession, SessionStatus } from "../../types";
import { newId, randomToken } from "../crypto";
import {
  awardXp,
  currentXp,
  fail,
  none,
  publicProcedure,
  settleAwards,
  teacherProcedure,
  userProcedure,
  type AuthedCtx,
  type Ctx,
} from "../core";
import {
  claimIsValid,
  codeMatches,
  makeClaim,
  manualCode,
  qrToken,
  ROTATE_SEC,
  tokenIsFresh,
  parseToken,
} from "../attendance-token";
import { ownGroup } from "./groups";

type SessionRow = {
  id: string;
  group_id: string;
  group_name: string;
  lesson_id: string;
  starts_at: string;
  due_at: string | null;
  status: SessionStatus;
  late_after_min: number;
  secret: string;
  opened_at: string | null;
  closed_at: string | null;
  teacher_id: string;
  course_id: string | null;
  topic: string;
};

const SELECT = `SELECT class_sessions.*, groups.name AS group_name, groups.teacher_id
  FROM class_sessions JOIN groups ON groups.id = class_sessions.group_id`;

const toSession = (row: SessionRow): ClassSession => ({
  id: row.id,
  groupId: row.group_id,
  groupName: row.group_name,
  lessonId: row.lesson_id,
  startsAt: row.starts_at,
  dueAt: row.due_at,
  status: row.status,
  lateAfterMin: row.late_after_min,
  openedAt: row.opened_at,
  closedAt: row.closed_at,
  courseId: row.course_id,
  topic: row.topic,
});

async function sessionRow(ctx: Ctx, id: string) {
  const row = await ctx.db.first<SessionRow>(`${SELECT} WHERE class_sessions.id = ?`, id);
  if (!row) fail("not_found");
  return row as SessionRow;
}

async function ownSession(ctx: AuthedCtx, id: string) {
  const row = await sessionRow(ctx, id);
  if (ctx.user.role === "admin" || row.teacher_id === ctx.user.id) return row;
  // A class of a campus course belongs to the course staff, whoever curates the group.
  const staff = row.course_id
    ? await ctx.db.first(
        "SELECT 1 AS ok FROM course_staff WHERE course_id = ? AND user_id = ?",
        row.course_id,
        ctx.user.id,
      )
    : null;
  if (!staff) fail("forbidden");
  return row;
}

// Local wall-clock time in Kazakhstan to an instant.
function localInstant(day: string, time: string) {
  const [year, month, date] = day.split("-").map(Number);
  const [hours, minutes] = time.split(":").map(Number);
  return new Date(
    Date.UTC(year ?? 1970, (month ?? 1) - 1, date ?? 1, hours ?? 0, (minutes ?? 0) - TZ_OFFSET_MIN),
  );
}

async function checkIn(ctx: AuthedCtx, row: SessionRow, method: "qr" | "code") {
  if (row.status !== "open") fail("session_closed");
  const member = await ctx.db.first(
    "SELECT 1 FROM memberships WHERE group_id = ? AND user_id = ?",
    row.group_id,
    ctx.user.id,
  );
  if (!member) fail("not_member");

  const already = await ctx.db.first<{ status: AttendanceStatus }>(
    "SELECT status FROM attendance WHERE session_id = ? AND user_id = ?",
    row.id,
    ctx.user.id,
  );
  if (already && already.status !== "absent") {
    return {
      status: already.status,
      already: true,
      award: { xp: 0, achievements: [], levelUp: null },
    };
  }

  // One phone, one student: a friend's phone cannot check in a whole row of absentees.
  const sameDevice = await ctx.db.first<{ user_id: string }>(
    "SELECT user_id FROM attendance WHERE session_id = ? AND device = ? AND user_id <> ?",
    row.id,
    ctx.deviceId,
    ctx.user.id,
  );
  if (sameDevice) {
    await ctx.db.run(
      "INSERT INTO attendance_flags (id, session_id, user_id, reason, at) VALUES (?, ?, ?, 'device', ?)",
      newId(),
      row.id,
      ctx.user.id,
      ctx.iso,
    );
    fail("device_used");
  }

  const opened = Date.parse(row.opened_at ?? ctx.iso);
  const status: AttendanceStatus =
    ctx.now.getTime() - opened > row.late_after_min * 60_000 ? "late" : "present";
  const before = await currentXp(ctx, ctx.user.id);
  await ctx.db.run(
    `INSERT INTO attendance (session_id, user_id, status, method, device, marked_at) VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT (session_id, user_id) DO UPDATE SET status = excluded.status, method = excluded.method,
       device = excluded.device, marked_at = excluded.marked_at`,
    row.id,
    ctx.user.id,
    status,
    method,
    ctx.deviceId,
    ctx.iso,
  );
  await awardXp(
    ctx,
    ctx.user.id,
    "attendance",
    row.id,
    status === "present" ? XP.present : XP.late,
  );
  return { status, already: false, award: await settleAwards(ctx, ctx.user.id, before) };
}

export const classesApi = {
  list: teacherProcedure(z.object({ groupId: z.string().max(40) }), async (ctx, input) => {
    await ownGroup(ctx, input.groupId);
    const rows = await ctx.db.all<SessionRow & { present: number; total: number }>(
      `${SELECT.replace(
        "SELECT class_sessions.*",
        `SELECT class_sessions.*,
         (SELECT COUNT(*) FROM attendance WHERE session_id = class_sessions.id AND status IN ('present', 'late')) AS present,
         (SELECT COUNT(*) FROM memberships WHERE group_id = class_sessions.group_id) AS total`,
      )} WHERE class_sessions.group_id = ? ORDER BY class_sessions.starts_at`,
      input.groupId,
    );
    return rows.map((row) => ({ ...toSession(row), present: row.present, total: row.total }));
  }),

  // A whole term at once: one session per lesson on the chosen weekdays.
  plan: teacherProcedure(
    z.object({
      groupId: z.string().max(40),
      startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      time: z.string().regex(/^\d{2}:\d{2}$/),
      weekdays: z.array(z.number().int().min(0).max(6)).min(1),
      dueDays: z.number().int().min(0).max(30),
      replace: z.boolean(),
    }),
    async (ctx, input) => {
      const group = await ownGroup(ctx, input.groupId);
      if (input.replace) {
        await ctx.db.run(
          // Classes of campus courses in the same group stay where they are.
          "DELETE FROM class_sessions WHERE group_id = ? AND status = 'planned' AND course_id IS NULL",
          group.id,
        );
      }
      const taken = new Set(
        (
          await ctx.db.all<{ lesson_id: string }>(
            "SELECT lesson_id FROM class_sessions WHERE group_id = ? AND course_id IS NULL",
            group.id,
          )
        ).map((row) => row.lesson_id),
      );
      const lessons = trackLessons(group.track_id).filter((lesson) => !taken.has(lesson.id));
      const statements = [];
      const cursor = new Date(`${input.startDate}T00:00:00Z`);
      for (const lesson of lessons) {
        while (!input.weekdays.includes(cursor.getUTCDay()))
          cursor.setUTCDate(cursor.getUTCDate() + 1);
        const day = cursor.toISOString().slice(0, 10);
        const startsAt = localInstant(day, input.time);
        const dueAt = new Date(startsAt.getTime() + input.dueDays * 86_400_000);
        statements.push({
          sql: `INSERT INTO class_sessions (id, group_id, lesson_id, starts_at, due_at, secret, created_by)
                VALUES (?, ?, ?, ?, ?, ?, ?)`,
          params: [
            newId(),
            group.id,
            lesson.id,
            startsAt.toISOString(),
            dueAt.toISOString(),
            randomToken(24),
            ctx.user.id,
          ],
        });
        cursor.setUTCDate(cursor.getUTCDate() + 1);
      }
      await ctx.db.batch(statements);
      return { created: statements.length };
    },
  ),

  create: teacherProcedure(
    z.object({
      groupId: z.string().max(40),
      lessonId: z.string().refine((value) => lessonIds.has(value)),
      startsAt: z.string().datetime(),
      dueAt: z.string().datetime().nullable(),
    }),
    async (ctx, input) => {
      await ownGroup(ctx, input.groupId);
      const id = newId();
      await ctx.db.run(
        `INSERT INTO class_sessions (id, group_id, lesson_id, starts_at, due_at, secret, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        id,
        input.groupId,
        input.lessonId,
        input.startsAt,
        input.dueAt,
        randomToken(24),
        ctx.user.id,
      );
      return { id };
    },
  ),

  update: teacherProcedure(
    z.object({
      id: z.string().max(40),
      startsAt: z.string().datetime(),
      dueAt: z.string().datetime().nullable(),
      lateAfterMin: z.number().int().min(0).max(120),
    }),
    async (ctx, input) => {
      await ownSession(ctx, input.id);
      await ctx.db.run(
        "UPDATE class_sessions SET starts_at = ?, due_at = ?, late_after_min = ? WHERE id = ?",
        input.startsAt,
        input.dueAt,
        input.lateAfterMin,
        input.id,
      );
      return { ok: true };
    },
  ),

  remove: teacherProcedure(z.object({ id: z.string().max(40) }), async (ctx, input) => {
    const row = await ownSession(ctx, input.id);
    if (row.status !== "planned") fail("conflict");
    await ctx.db.run("DELETE FROM class_sessions WHERE id = ?", input.id);
    return { ok: true };
  }),

  open: teacherProcedure(z.object({ id: z.string().max(40) }), async (ctx, input) => {
    const row = await ownSession(ctx, input.id);
    if (row.status === "closed") {
      // Reopening keeps the marks already made.
      await ctx.db.run("DELETE FROM attendance WHERE session_id = ? AND method = 'auto'", input.id);
    }
    await ctx.db.run(
      "UPDATE class_sessions SET status = 'open', opened_at = COALESCE(opened_at, ?), closed_at = NULL WHERE id = ?",
      ctx.iso,
      input.id,
    );
    return { ok: true };
  }),

  close: teacherProcedure(z.object({ id: z.string().max(40) }), async (ctx, input) => {
    const row = await ownSession(ctx, input.id);
    await ctx.db.batch([
      {
        sql: "UPDATE class_sessions SET status = 'closed', closed_at = ? WHERE id = ?",
        params: [ctx.iso, input.id],
      },
      {
        sql: `INSERT OR IGNORE INTO attendance (session_id, user_id, status, method, marked_at)
              SELECT ?, memberships.user_id, 'absent', 'auto', ? FROM memberships
              JOIN users ON users.id = memberships.user_id
              WHERE memberships.group_id = ?`,
        params: [input.id, ctx.iso, row.group_id],
      },
    ]);
    return { ok: true };
  }),

  // What the projector shows: refreshed every couple of seconds while the class is open.
  live: teacherProcedure(z.object({ id: z.string().max(40) }), async (ctx, input) => {
    const row = await ownSession(ctx, input.id);
    const roster = await ctx.db.all<{
      id: string;
      name: string;
      hue: number;
      status: AttendanceStatus | null;
      method: string | null;
      marked_at: string | null;
    }>(
      `SELECT users.id, users.name, users.hue, attendance.status, attendance.method, attendance.marked_at
       FROM memberships JOIN users ON users.id = memberships.user_id
       LEFT JOIN attendance ON attendance.session_id = ? AND attendance.user_id = users.id
       WHERE memberships.group_id = ?
       ORDER BY attendance.marked_at IS NULL, attendance.marked_at DESC, users.name`,
      row.id,
      row.group_id,
    );
    const flags = await ctx.db.all<{ name: string; reason: string; at: string }>(
      `SELECT users.name, attendance_flags.reason, attendance_flags.at FROM attendance_flags
       JOIN users ON users.id = attendance_flags.user_id WHERE attendance_flags.session_id = ?
       ORDER BY attendance_flags.at DESC LIMIT 10`,
      row.id,
    );
    const now = ctx.now.getTime();
    const qr = row.status === "open" ? await qrToken(row.id, row.secret, now) : null;
    return {
      session: toSession(row),
      token: qr?.token ?? null,
      rotatesInMs: qr?.rotatesInMs ?? null,
      rotateSec: ROTATE_SEC,
      code: row.status === "open" ? await manualCode(row.secret, now) : null,
      origin: ctx.origin,
      lanOrigin: ctx.lanOrigin,
      roster: roster.map((item) => ({
        id: item.id,
        name: item.name,
        hue: item.hue,
        status: item.status,
        method: item.method,
        markedAt: item.marked_at,
      })),
      flags,
    };
  }),

  // A phone opened the QR link. Works before login too, so the student sees what they are checking in to.
  inspect: publicProcedure(z.object({ token: z.string().max(80) }), async (ctx, input) => {
    const parsed = parseToken(input.token);
    if (!parsed) return { state: "invalid" as const };
    const row = await ctx.db.first<SessionRow>(
      `${SELECT} WHERE class_sessions.id = ?`,
      parsed.sessionId,
    );
    if (!row) return { state: "invalid" as const };
    const info = { lessonId: row.lesson_id, groupName: row.group_name, topic: row.topic };
    if (row.status !== "open") return { state: "closed" as const, ...info };
    if (!(await tokenIsFresh(input.token, row.secret, ctx.now.getTime())))
      return { state: "expired" as const, ...info };
    return {
      state: "fresh" as const,
      ...info,
      claim: await makeClaim(row.id, row.secret, ctx.now.getTime()),
    };
  }),

  checkIn: userProcedure(
    z.union([
      z.object({ claim: z.string().max(120) }),
      z.object({ code: z.string().regex(/^\d{6}$/) }),
    ]),
    async (ctx, input) => {
      if ("claim" in input) {
        const sessionId = input.claim.split(".")[0] ?? "";
        const row = await sessionRow(ctx, sessionId);
        if (!(await claimIsValid(input.claim, row.secret, ctx.now.getTime()))) fail("expired");
        return {
          ...(await checkIn(ctx, row, "qr")),
          lessonId: row.lesson_id,
          groupName: row.group_name,
          topic: row.topic,
        };
      }
      // A typed code: try every open session of the student's groups.
      const open = await ctx.db.all<SessionRow>(
        `${SELECT} JOIN memberships ON memberships.group_id = class_sessions.group_id AND memberships.user_id = ?
         WHERE class_sessions.status = 'open'`,
        ctx.user.id,
      );
      for (const row of open) {
        if (await codeMatches(input.code, row.secret, ctx.now.getTime())) {
          return {
            ...(await checkIn(ctx, row, "code")),
            lessonId: row.lesson_id,
            groupName: row.group_name,
            topic: row.topic,
          };
        }
      }
      return fail("invalid_code");
    },
  ),

  mark: teacherProcedure(
    z.object({
      sessionId: z.string().max(40),
      userId: z.string().max(40),
      status: z.enum(["present", "late", "excused", "absent"]),
    }),
    async (ctx, input) => {
      const row = await ownSession(ctx, input.sessionId);
      await ctx.db.run(
        `INSERT INTO attendance (session_id, user_id, status, method, marked_at) VALUES (?, ?, ?, 'manual', ?)
         ON CONFLICT (session_id, user_id) DO UPDATE SET status = excluded.status, method = 'manual', marked_at = excluded.marked_at`,
        row.id,
        input.userId,
        input.status,
        ctx.iso,
      );
      if (input.status === "present" || input.status === "late") {
        await awardXp(
          ctx,
          input.userId,
          "attendance",
          row.id,
          input.status === "present" ? XP.present : XP.late,
        );
      }
      return { ok: true };
    },
  ),

  journal: teacherProcedure(z.object({ groupId: z.string().max(40) }), async (ctx, input) => {
    await ownGroup(ctx, input.groupId);
    const sessions = await ctx.db.all<SessionRow>(
      `${SELECT} WHERE class_sessions.group_id = ? ORDER BY class_sessions.starts_at`,
      input.groupId,
    );
    const students = await ctx.db.all<{ id: string; name: string; hue: number }>(
      `SELECT users.id, users.name, users.hue FROM memberships JOIN users ON users.id = memberships.user_id
       WHERE memberships.group_id = ? ORDER BY users.name`,
      input.groupId,
    );
    const marks = await ctx.db.all<{
      session_id: string;
      user_id: string;
      status: AttendanceStatus;
    }>(
      `SELECT attendance.session_id, attendance.user_id, attendance.status FROM attendance
       JOIN class_sessions ON class_sessions.id = attendance.session_id WHERE class_sessions.group_id = ?`,
      input.groupId,
    );
    return {
      sessions: sessions.map(toSession),
      students,
      marks: Object.fromEntries(
        marks.map((mark) => [`${mark.session_id}:${mark.user_id}`, mark.status]),
      ),
    };
  }),

  mine: userProcedure(none, async (ctx) => {
    const rows = await ctx.db.all<
      SessionRow & { my_status: AttendanceStatus | null; marked_at: string | null }
    >(
      `${SELECT.replace(
        "SELECT class_sessions.*",
        "SELECT class_sessions.*, attendance.status AS my_status, attendance.marked_at",
      )}
       JOIN memberships ON memberships.group_id = class_sessions.group_id AND memberships.user_id = ?
       LEFT JOIN attendance ON attendance.session_id = class_sessions.id AND attendance.user_id = memberships.user_id
       ORDER BY class_sessions.starts_at`,
      ctx.user.id,
    );
    return rows.map((row) => ({
      ...toSession(row),
      myStatus: row.my_status,
      markedAt: row.marked_at,
    }));
  }),

  // Sessions a teacher runs, for the "today" panel.
  teaching: teacherProcedure(none, async (ctx) => {
    const rows = await ctx.db.all<SessionRow>(
      `${SELECT} WHERE ${ctx.user.role === "admin" ? "1 = 1" : "groups.teacher_id = ?"}
         AND (class_sessions.status = 'open' OR class_sessions.starts_at >= ?)
       ORDER BY class_sessions.status = 'open' DESC, class_sessions.starts_at LIMIT 8`,
      ...(ctx.user.role === "admin" ? [] : [ctx.user.id]),
      new Date(ctx.now.getTime() - 12 * 3_600_000).toISOString(),
    );
    return rows.map(toSession);
  }),
};
