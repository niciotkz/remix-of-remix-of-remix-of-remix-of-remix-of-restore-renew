import { z } from "zod";

import { gradedPoints, maxCourseScore, trackLessons } from "../../course";
import { localDay } from "../../gamification";
import { none, teacherProcedure } from "../core";
import { ownGroup } from "./groups";

export const teachApi = {
  overview: teacherProcedure(none, async (ctx) => {
    const own = ctx.user.role === "admin" ? "1 = 1" : "groups.teacher_id = ?";
    const ownParams = ctx.user.role === "admin" ? [] : [ctx.user.id];
    const groups = await ctx.db.all<{
      id: string;
      name: string;
      track_id: string;
      code: string;
      members: number;
      lessons_done: number;
      attended: number;
      closed_marks: number;
      pending: number;
    }>(
      `SELECT groups.id, groups.name, groups.track_id, groups.code,
         (SELECT COUNT(*) FROM memberships m JOIN users u ON u.id = m.user_id WHERE m.group_id = groups.id) AS members,
         (SELECT COUNT(*) FROM lesson_progress lp JOIN memberships m ON m.user_id = lp.user_id WHERE m.group_id = groups.id) AS lessons_done,
         (SELECT COUNT(*) FROM attendance a JOIN class_sessions cs ON cs.id = a.session_id
            WHERE cs.group_id = groups.id AND cs.status = 'closed' AND a.status IN ('present', 'late', 'excused')) AS attended,
         (SELECT COUNT(*) FROM attendance a JOIN class_sessions cs ON cs.id = a.session_id
            WHERE cs.group_id = groups.id AND cs.status = 'closed') AS closed_marks,
         (SELECT COUNT(*) FROM submissions s JOIN memberships m ON m.user_id = s.user_id
            WHERE m.group_id = groups.id AND s.status = 'submitted') AS pending
       FROM groups WHERE groups.archived = 0 AND ${own} ORDER BY groups.name`,
      ...ownParams,
    );
    const weekAgo = localDay(new Date(ctx.now.getTime() - 7 * 86_400_000));
    // Who needs attention: silent for a week, or missing classes.
    const risk = await ctx.db.all<{
      id: string;
      name: string;
      hue: number;
      group_name: string;
      group_id: string;
      last_day: string | null;
      misses: number;
      lessons: number;
    }>(
      `SELECT users.id, users.name, users.hue, groups.name AS group_name, groups.id AS group_id,
         (SELECT MAX(day) FROM xp_events WHERE user_id = users.id) AS last_day,
         (SELECT COUNT(*) FROM attendance a JOIN class_sessions cs ON cs.id = a.session_id
            WHERE a.user_id = users.id AND cs.group_id = groups.id AND a.status = 'absent') AS misses,
         (SELECT COUNT(*) FROM lesson_progress WHERE user_id = users.id) AS lessons
       FROM groups JOIN memberships ON memberships.group_id = groups.id JOIN users ON users.id = memberships.user_id
       WHERE groups.archived = 0 AND ${own}`,
      ...ownParams,
    );
    const atRisk = risk
      .filter((row) => !row.last_day || row.last_day < weekAgo || row.misses >= 2)
      .sort((a, b) => b.misses - a.misses || (a.last_day ?? "").localeCompare(b.last_day ?? ""))
      .slice(0, 8);

    return {
      groups: groups.map((group) => {
        const lessons = trackLessons(group.track_id).length;
        return {
          id: group.id,
          name: group.name,
          trackId: group.track_id,
          code: group.code,
          members: group.members,
          progress: group.members
            ? Math.round((group.lessons_done / (group.members * lessons)) * 100)
            : 0,
          attendance: group.closed_marks
            ? Math.round((group.attended / group.closed_marks) * 100)
            : null,
          pending: group.pending,
        };
      }),
      atRisk: atRisk.map((row) => ({
        id: row.id,
        name: row.name,
        hue: row.hue,
        groupName: row.group_name,
        groupId: row.group_id,
        lastDay: row.last_day,
        misses: row.misses,
        lessons: row.lessons,
      })),
      pending: groups.reduce((sum, group) => sum + group.pending, 0),
    };
  }),

  gradebook: teacherProcedure(z.object({ groupId: z.string().max(40) }), async (ctx, input) => {
    const group = await ownGroup(ctx, input.groupId);
    const students = await ctx.db.all<{ id: string; name: string; hue: number; xp: number }>(
      `SELECT users.id, users.name, users.hue, users.xp FROM memberships JOIN users ON users.id = memberships.user_id
       WHERE memberships.group_id = ? ORDER BY users.name`,
      group.id,
    );
    const ids = students.map((student) => student.id);
    const marks = ids.length
      ? await ctx.db.all<{
          user_id: string;
          lesson_id: string;
          status: string;
          score: number | null;
        }>(
          `SELECT user_id, lesson_id, status, score FROM submissions WHERE status <> 'draft' AND user_id IN (${ids.map(() => "?").join(",")})`,
          ...ids,
        )
      : [];
    const quiz = ids.length
      ? await ctx.db.all<{ user_id: string; avg: number }>(
          `SELECT user_id, AVG(best * 100.0 / total) AS avg FROM quiz_results WHERE user_id IN (${ids.map(() => "?").join(",")}) GROUP BY user_id`,
          ...ids,
        )
      : [];
    const attendance = await ctx.db.all<{ user_id: string; attended: number; total: number }>(
      `SELECT a.user_id, SUM(CASE WHEN a.status IN ('present', 'late', 'excused') THEN 1 ELSE 0 END) AS attended, COUNT(*) AS total
       FROM attendance a JOIN class_sessions cs ON cs.id = a.session_id
       WHERE cs.group_id = ? AND cs.status = 'closed' GROUP BY a.user_id`,
      group.id,
    );
    const lessonsDone = ids.length
      ? await ctx.db.all<{ user_id: string; n: number }>(
          `SELECT user_id, COUNT(*) AS n FROM lesson_progress WHERE user_id IN (${ids.map(() => "?").join(",")}) GROUP BY user_id`,
          ...ids,
        )
      : [];
    return {
      group: { id: group.id, name: group.name, trackId: group.track_id },
      columns: Object.entries(gradedPoints).map(([lessonId, points]) => ({ lessonId, points })),
      maxScore: maxCourseScore,
      trackLessons: trackLessons(group.track_id).length,
      students: students.map((student) => ({
        ...student,
        marks: Object.fromEntries(
          marks
            .filter((mark) => mark.user_id === student.id)
            .map((mark) => [mark.lesson_id, { status: mark.status, score: mark.score }]),
        ),
        quiz: Math.round(quiz.find((row) => row.user_id === student.id)?.avg ?? 0),
        attendance: (() => {
          const row = attendance.find((item) => item.user_id === student.id);
          return row && row.total ? Math.round((row.attended / row.total) * 100) : null;
        })(),
        lessons: lessonsDone.find((row) => row.user_id === student.id)?.n ?? 0,
      })),
    };
  }),

  analytics: teacherProcedure(z.object({ groupId: z.string().max(40) }), async (ctx, input) => {
    const group = await ownGroup(ctx, input.groupId);
    const lessons = trackLessons(group.track_id);
    const size =
      (
        await ctx.db.first<{ n: number }>(
          `SELECT COUNT(*) AS n FROM memberships JOIN users ON users.id = memberships.user_id
           WHERE memberships.group_id = ?`,
          group.id,
        )
      )?.n ?? 0;
    const completion = await ctx.db.all<{ lesson_id: string; n: number }>(
      `SELECT lp.lesson_id, COUNT(*) AS n FROM lesson_progress lp JOIN memberships m ON m.user_id = lp.user_id
       JOIN users u ON u.id = lp.user_id WHERE m.group_id = ? GROUP BY lp.lesson_id`,
      group.id,
    );
    const quiz = await ctx.db.all<{ lesson_id: string; avg: number }>(
      `SELECT q.lesson_id, AVG(q.best * 100.0 / q.total) AS avg FROM quiz_results q JOIN memberships m ON m.user_id = q.user_id
       WHERE m.group_id = ? GROUP BY q.lesson_id`,
      group.id,
    );
    const since = localDay(new Date(ctx.now.getTime() - 29 * 86_400_000));
    const activity = await ctx.db.all<{ day: string; xp: number; people: number }>(
      `SELECT x.day, SUM(x.amount) AS xp, COUNT(DISTINCT x.user_id) AS people FROM xp_events x
       JOIN memberships m ON m.user_id = x.user_id WHERE m.group_id = ? AND x.day >= ? GROUP BY x.day ORDER BY x.day`,
      group.id,
      since,
    );
    const attendance = await ctx.db.all<{
      lesson_id: string;
      starts_at: string;
      attended: number;
      total: number;
    }>(
      `SELECT cs.lesson_id, cs.starts_at,
         SUM(CASE WHEN a.status IN ('present', 'late') THEN 1 ELSE 0 END) AS attended, COUNT(a.user_id) AS total
       FROM class_sessions cs LEFT JOIN attendance a ON a.session_id = cs.id
       WHERE cs.group_id = ? AND cs.status = 'closed' GROUP BY cs.id ORDER BY cs.starts_at`,
      group.id,
    );
    return {
      group: { id: group.id, name: group.name, trackId: group.track_id },
      size,
      funnel: lessons.map((lesson) => ({
        lessonId: lesson.id,
        done: completion.find((row) => row.lesson_id === lesson.id)?.n ?? 0,
        quiz: Math.round(quiz.find((row) => row.lesson_id === lesson.id)?.avg ?? 0),
      })),
      activity,
      attendance: attendance.map((row) => ({
        lessonId: row.lesson_id,
        startsAt: row.starts_at,
        percent: row.total ? Math.round((row.attended / row.total) * 100) : 0,
      })),
    };
  }),
};
