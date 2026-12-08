import { z } from "zod";

import { lessonIds } from "../../course";
import { XP } from "../../gamification";
import type { Announcement, CommentItem, NotificationItem, Role } from "../../types";
import { newId } from "../crypto";
import {
  awardXp,
  currentXp,
  fail,
  isTeacher,
  none,
  notify,
  parseJson,
  settleAwards,
  teacherProcedure,
  userProcedure,
} from "../core";
import { ownGroup } from "./groups";

const lessonId = z.string().refine((value) => lessonIds.has(value));

export const socialApi = {
  comments: userProcedure(z.object({ lessonId }), async (ctx, input) => {
    const rows = await ctx.db.all<{
      id: string;
      user_id: string;
      name: string;
      hue: number;
      role: Role;
      body: string;
      created_at: string;
    }>(
      `SELECT comments.id, comments.user_id, users.name, users.hue, users.role, comments.body, comments.created_at
       FROM comments JOIN users ON users.id = comments.user_id
       WHERE comments.lesson_id = ? AND comments.deleted = 0 ORDER BY comments.created_at`,
      input.lessonId,
    );
    return rows.map((row): CommentItem => ({
      id: row.id,
      userId: row.user_id,
      userName: row.name,
      userHue: row.hue,
      userRole: row.role,
      body: row.body,
      createdAt: row.created_at,
    }));
  }),

  comment: userProcedure(
    z.object({ lessonId, body: z.string().trim().min(1).max(4000) }),
    async (ctx, input) => {
      const before = await currentXp(ctx, ctx.user.id);
      await ctx.db.run(
        "INSERT INTO comments (id, lesson_id, user_id, body, created_at) VALUES (?, ?, ?, ?, ?)",
        newId(),
        input.lessonId,
        ctx.user.id,
        input.body,
        ctx.iso,
      );
      // Once per lesson: discussion is welcome, spam is not rewarded.
      await awardXp(ctx, ctx.user.id, "comment", input.lessonId, XP.comment);
      return { award: await settleAwards(ctx, ctx.user.id, before) };
    },
  ),

  removeComment: userProcedure(z.object({ id: z.string().max(40) }), async (ctx, input) => {
    const row = await ctx.db.first<{ user_id: string }>(
      "SELECT user_id FROM comments WHERE id = ?",
      input.id,
    );
    if (!row) fail("not_found");
    if (row && row.user_id !== ctx.user.id && !isTeacher(ctx.user)) fail("forbidden");
    await ctx.db.run("UPDATE comments SET deleted = 1 WHERE id = ?", input.id);
    return { ok: true };
  }),

  notifications: userProcedure(none, async (ctx) => {
    const rows = await ctx.db.all<{
      id: string;
      kind: string;
      params: string;
      link: string | null;
      created_at: string;
      read_at: string | null;
    }>(
      "SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 60",
      ctx.user.id,
    );
    return rows.map((row): NotificationItem => ({
      id: row.id,
      kind: row.kind,
      params: parseJson<Record<string, string | number>>(row.params, {}),
      link: row.link,
      createdAt: row.created_at,
      readAt: row.read_at,
    }));
  }),

  readNotifications: userProcedure(
    z.object({ id: z.string().max(40).optional() }),
    async (ctx, input) => {
      if (input.id) {
        await ctx.db.run(
          "UPDATE notifications SET read_at = ? WHERE id = ? AND user_id = ?",
          ctx.iso,
          input.id,
          ctx.user.id,
        );
      } else {
        await ctx.db.run(
          "UPDATE notifications SET read_at = ? WHERE user_id = ? AND read_at IS NULL",
          ctx.iso,
          ctx.user.id,
        );
      }
      return { ok: true };
    },
  ),

  announcements: userProcedure(none, async (ctx) => {
    const rows = await ctx.db.all<{
      id: string;
      group_id: string | null;
      group_name: string | null;
      author_name: string;
      title: string;
      body: string;
      created_at: string;
    }>(
      `SELECT announcements.id, announcements.group_id, groups.name AS group_name, users.name AS author_name,
              announcements.title, announcements.body, announcements.created_at
       FROM announcements JOIN users ON users.id = announcements.author_id
       LEFT JOIN groups ON groups.id = announcements.group_id
       WHERE announcements.group_id IS NULL
          OR announcements.group_id IN (SELECT group_id FROM memberships WHERE user_id = ?)
          OR groups.teacher_id = ? OR ? = 'admin'
       ORDER BY announcements.created_at DESC LIMIT 30`,
      ctx.user.id,
      ctx.user.id,
      ctx.user.role,
    );
    return rows.map((row): Announcement => ({
      id: row.id,
      groupId: row.group_id,
      groupName: row.group_name,
      authorName: row.author_name,
      title: row.title,
      body: row.body,
      createdAt: row.created_at,
    }));
  }),

  announce: teacherProcedure(
    z.object({
      groupId: z.string().max(40).nullable(),
      title: z.string().trim().min(2).max(140),
      body: z.string().trim().min(1).max(5000),
    }),
    async (ctx, input) => {
      if (input.groupId) await ownGroup(ctx, input.groupId);
      else if (ctx.user.role !== "admin") fail("forbidden");
      await ctx.db.run(
        "INSERT INTO announcements (id, group_id, author_id, title, body, created_at) VALUES (?, ?, ?, ?, ?, ?)",
        newId(),
        input.groupId,
        ctx.user.id,
        input.title,
        input.body,
        ctx.iso,
      );
      const recipients = await ctx.db.all<{ id: string }>(
        input.groupId
          ? "SELECT user_id AS id FROM memberships WHERE group_id = ?"
          : "SELECT id FROM users WHERE blocked = 0 AND id <> ?",
        input.groupId ?? ctx.user.id,
      );
      for (const recipient of recipients) {
        await notify(ctx, recipient.id, "announcement", { title: input.title }, "/dashboard");
      }
      return { ok: true };
    },
  ),
};
