import { z } from "zod";

import { isTrackId } from "../../course";
import type { GroupSummary, Member } from "../../types";
import { newId, randomCode } from "../crypto";
import {
  audit,
  fail,
  none,
  notify,
  teacherProcedure,
  userProcedure,
  type AuthedCtx,
} from "../core";
import { emptyHandin } from "../../handin";
import { ensureFacultyCode } from "./auth";
import { handinsOf } from "./library";

const groupId = z.string().max(40);

export async function ownGroup(ctx: AuthedCtx, id: string) {
  const group = await ctx.db.first<{
    id: string;
    name: string;
    teacher_id: string;
    track_id: string;
    code: string;
  }>("SELECT id, name, teacher_id, track_id, code FROM groups WHERE id = ?", id);
  if (!group) fail("not_found");
  if (group && ctx.user.role !== "admin" && group.teacher_id !== ctx.user.id) fail("forbidden");
  return group as { id: string; name: string; teacher_id: string; track_id: string; code: string };
}

const SUMMARY = `SELECT groups.id, groups.name, groups.code, groups.track_id, groups.teacher_id, users.name AS teacher_name,
  (SELECT COUNT(*) FROM memberships WHERE group_id = groups.id) AS members
  FROM groups JOIN users ON users.id = groups.teacher_id`;

type SummaryRow = {
  id: string;
  name: string;
  code: string;
  track_id: string;
  teacher_id: string;
  teacher_name: string;
  members: number;
};

const summary = (row: SummaryRow): GroupSummary => ({
  id: row.id,
  name: row.name,
  code: row.code,
  trackId: row.track_id,
  teacherId: row.teacher_id,
  teacherName: row.teacher_name,
  members: row.members,
});

export const groupsApi = {
  mine: userProcedure(none, async (ctx) => {
    const learning = await ctx.db.all<SummaryRow>(
      `${SUMMARY} JOIN memberships ON memberships.group_id = groups.id
       WHERE memberships.user_id = ? AND groups.archived = 0 ORDER BY groups.name`,
      ctx.user.id,
    );
    const teaching =
      ctx.user.role === "student"
        ? []
        : await ctx.db.all<SummaryRow>(
            `${SUMMARY} WHERE groups.archived = 0 ${ctx.user.role === "admin" ? "" : "AND groups.teacher_id = ?"} ORDER BY groups.name`,
            ...(ctx.user.role === "admin" ? [] : [ctx.user.id]),
          );
    return {
      learning: learning.map(summary),
      teaching: teaching.map(summary),
      facultyCode: ctx.user.role === "admin" ? await ensureFacultyCode(ctx) : null,
    };
  }),

  get: teacherProcedure(z.object({ id: groupId }), async (ctx, input) => {
    await ownGroup(ctx, input.id);
    const row = await ctx.db.first<SummaryRow>(`${SUMMARY} WHERE groups.id = ?`, input.id);
    const members = await ctx.db.all<{
      id: string;
      name: string;
      email: string;
      role: Member["role"];
      hue: number;
      xp: number;
      title: string;
      lessons: number;
      attended: number;
      submitted: number;
    }>(
      `SELECT users.id, users.name, users.email, users.role, users.hue, users.xp, users.title,
              (SELECT COUNT(*) FROM lesson_progress WHERE user_id = users.id) AS lessons,
              (SELECT COUNT(*) FROM attendance JOIN class_sessions ON class_sessions.id = attendance.session_id
                 WHERE attendance.user_id = users.id AND class_sessions.group_id = ? AND attendance.status IN ('present', 'late', 'excused')) AS attended,
              (SELECT COUNT(*) FROM submissions WHERE user_id = users.id AND status IN ('submitted', 'accepted')) AS submitted
       FROM memberships JOIN users ON users.id = memberships.user_id
       WHERE memberships.group_id = ? ORDER BY users.name`,
      input.id,
      input.id,
    );
    const closed = await ctx.db.first<{ n: number }>(
      "SELECT COUNT(*) AS n FROM class_sessions WHERE group_id = ? AND status = 'closed'",
      input.id,
    );
    return { group: row ? summary(row) : null, members, closedSessions: closed?.n ?? 0 };
  }),

  // Every learner of the group with their projects and their progress through the course.
  projects: teacherProcedure(z.object({ id: groupId }), async (ctx, input) => {
    await ownGroup(ctx, input.id);
    const members = await ctx.db.all<{
      id: string;
      name: string;
      email: string;
      hue: number;
      lessons: number;
      points: number | null;
      graded: number;
    }>(
      `SELECT users.id, users.name, users.email, users.hue,
              (SELECT COUNT(*) FROM lesson_progress WHERE user_id = users.id) AS lessons,
              (SELECT SUM(score) FROM submissions WHERE user_id = users.id AND status = 'accepted') AS points,
              (SELECT COUNT(*) FROM submissions WHERE user_id = users.id AND status = 'accepted') AS graded
       FROM memberships JOIN users ON users.id = memberships.user_id
       WHERE memberships.group_id = ? ORDER BY users.name`,
      input.id,
    );
    const projects = await ctx.db.all<{
      id: string;
      owner_id: string;
      title: string;
      stage: string;
      novelty: number | null;
      repo_url: string;
      updated_at: string;
    }>(
      `SELECT projects.id, projects.owner_id, projects.title, projects.stage, projects.novelty,
              projects.repo_url, projects.updated_at
       FROM projects JOIN memberships ON memberships.user_id = projects.owner_id
       WHERE memberships.group_id = ? ORDER BY projects.updated_at DESC`,
      input.id,
    );
    const handins = await handinsOf(
      ctx.db,
      members.map((member) => member.id),
    );
    return members.map((member) => ({
      id: member.id,
      name: member.name,
      email: member.email,
      hue: member.hue,
      handin: handins.get(member.id) ?? { ...emptyHandin },
      lessons: member.lessons,
      points: member.points ?? 0,
      graded: member.graded,
      projects: projects
        .filter((project) => project.owner_id === member.id)
        .map((project) => ({
          id: project.id,
          title: project.title,
          stage: project.stage,
          novelty: project.novelty,
          repoUrl: project.repo_url,
          updatedAt: project.updated_at,
        })),
    }));
  }),

  create: teacherProcedure(
    z.object({ name: z.string().trim().min(2).max(60), trackId: z.string().refine(isTrackId) }),
    async (ctx, input) => {
      const id = newId();
      await ctx.db.run(
        "INSERT INTO groups (id, name, code, teacher_id, track_id, created_at) VALUES (?, ?, ?, ?, ?, ?)",
        id,
        input.name,
        randomCode(6),
        ctx.user.id,
        input.trackId,
        ctx.iso,
      );
      await audit(ctx, "group.create", id, { name: input.name });
      return { id };
    },
  ),

  update: teacherProcedure(
    z.object({
      id: groupId,
      name: z.string().trim().min(2).max(60),
      trackId: z.string().refine(isTrackId),
      archived: z.boolean(),
    }),
    async (ctx, input) => {
      await ownGroup(ctx, input.id);
      await ctx.db.run(
        "UPDATE groups SET name = ?, track_id = ?, archived = ? WHERE id = ?",
        input.name,
        input.trackId,
        input.archived ? 1 : 0,
        input.id,
      );
      return { ok: true };
    },
  ),

  newCode: teacherProcedure(z.object({ id: groupId }), async (ctx, input) => {
    await ownGroup(ctx, input.id);
    const code = randomCode(6);
    await ctx.db.run("UPDATE groups SET code = ? WHERE id = ?", code, input.id);
    return { code };
  }),

  join: userProcedure(
    z.object({ code: z.string().trim().toUpperCase().max(20) }),
    async (ctx, input) => {
      const group = await ctx.db.first<{
        id: string;
        name: string;
        teacher_id: string;
        track_id: string;
      }>(
        "SELECT id, name, teacher_id, track_id FROM groups WHERE code = ? AND archived = 0",
        input.code,
      );
      if (!group) fail("invalid_code");
      const found = group as { id: string; name: string; teacher_id: string; track_id: string };
      // Every member is a learner of the group, so its own teacher cannot join it.
      if (found.teacher_id === ctx.user.id) fail("conflict");
      const added = await ctx.db.run(
        "INSERT OR IGNORE INTO memberships (group_id, user_id, joined_at) VALUES (?, ?, ?)",
        found.id,
        ctx.user.id,
        ctx.iso,
      );
      if (added.changes > 0) {
        await ctx.db.run("UPDATE users SET track_id = ? WHERE id = ?", found.track_id, ctx.user.id);
        await notify(
          ctx,
          found.teacher_id,
          "joined",
          { name: ctx.user.name, group: found.name },
          `/teach/groups/${found.id}`,
        );
      }
      return { id: found.id, name: found.name };
    },
  ),

  addMember: teacherProcedure(
    z.object({ id: groupId, email: z.string().trim().toLowerCase().email() }),
    async (ctx, input) => {
      const group = await ownGroup(ctx, input.id);
      const user = await ctx.db.first<{ id: string }>(
        "SELECT id FROM users WHERE email = ?",
        input.email,
      );
      if (!user) fail("not_found");
      const userId = user?.id ?? "";
      if (userId === group.teacher_id) fail("conflict");
      const added = await ctx.db.run(
        "INSERT OR IGNORE INTO memberships (group_id, user_id, joined_at) VALUES (?, ?, ?)",
        group.id,
        userId,
        ctx.iso,
      );
      if (added.changes > 0) {
        // A learner follows the track of the group they were added to, as when joining by code.
        await ctx.db.run("UPDATE users SET track_id = ? WHERE id = ?", group.track_id, userId);
        await notify(ctx, userId, "added", { group: group.name }, "/dashboard");
      }
      return { ok: true };
    },
  ),

  removeMember: teacherProcedure(
    z.object({ id: groupId, userId: z.string().max(40) }),
    async (ctx, input) => {
      await ownGroup(ctx, input.id);
      await ctx.db.run(
        "DELETE FROM memberships WHERE group_id = ? AND user_id = ?",
        input.id,
        input.userId,
      );
      await audit(ctx, "group.remove_member", input.id, { userId: input.userId });
      return { ok: true };
    },
  ),
};
