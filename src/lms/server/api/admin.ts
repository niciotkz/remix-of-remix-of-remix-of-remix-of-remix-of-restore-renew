import { z } from "zod";

import { localDay } from "../../gamification";
import type { Role } from "../../types";
import { hashPassword, newId, randomCode } from "../crypto";
import { adminProcedure, audit, fail, none } from "../core";
import { ensureAdminCode, ensureFacultyCode, startSession } from "./auth";

const role = z.enum(["student", "faculty", "admin"]);

// Readable one-time password the admin hands over; the user changes it in the profile.
const temporaryPassword = () => `${randomCode(4)}-${randomCode(4)}`;

export const adminApi = {
  stats: adminProcedure(none, async (ctx) => {
    const count = async (sql: string, ...params: string[]) =>
      (await ctx.db.first<{ n: number }>(sql, ...params))?.n ?? 0;
    const weekAgo = localDay(new Date(ctx.now.getTime() - 7 * 86_400_000));
    const roles = await ctx.db.all<{ role: Role; n: number }>(
      "SELECT role, COUNT(*) AS n FROM users GROUP BY role",
    );
    const attendance = await ctx.db.first<{ attended: number; total: number }>(
      `SELECT SUM(CASE WHEN status IN ('present', 'late', 'excused') THEN 1 ELSE 0 END) AS attended, COUNT(*) AS total
       FROM attendance`,
    );
    const signups = await ctx.db.all<{ day: string; n: number }>(
      "SELECT substr(created_at, 1, 10) AS day, COUNT(*) AS n FROM users GROUP BY day ORDER BY day DESC LIMIT 30",
    );
    return {
      roles: Object.fromEntries(roles.map((row) => [row.role, row.n])) as Partial<
        Record<Role, number>
      >,
      groups: await count("SELECT COUNT(*) AS n FROM groups WHERE archived = 0"),
      sessions: await count("SELECT COUNT(*) AS n FROM class_sessions WHERE status = 'closed'"),
      submissions: await count("SELECT COUNT(*) AS n FROM submissions WHERE status <> 'draft'"),
      accepted: await count("SELECT COUNT(*) AS n FROM submissions WHERE status = 'accepted'"),
      lessons: await count("SELECT COUNT(*) AS n FROM lesson_progress"),
      activeWeek: await count(
        "SELECT COUNT(DISTINCT user_id) AS n FROM xp_events WHERE day >= ?",
        weekAgo,
      ),
      certificates: await count("SELECT COUNT(*) AS n FROM certificates"),
      attendance: attendance?.total
        ? Math.round((attendance.attended / attendance.total) * 100)
        : null,
      signups: signups.reverse(),
      facultyCode: await ensureFacultyCode(ctx),
      adminCode: await ensureAdminCode(ctx),
      driver: ctx.db.driver,
    };
  }),

  users: adminProcedure(
    z.object({
      query: z.string().trim().max(80),
      role: z.enum(["student", "faculty", "admin", "all"]),
    }),
    async (ctx, input) => {
      const filters = ["1 = 1"];
      const params: string[] = [];
      if (input.role !== "all") {
        filters.push("users.role = ?");
        params.push(input.role);
      }
      if (input.query) {
        filters.push("(users.name LIKE ? OR users.email LIKE ?)");
        params.push(`%${input.query}%`, `%${input.query}%`);
      }
      return ctx.db.all<{
        id: string;
        name: string;
        email: string;
        role: Role;
        hue: number;
        xp: number;
        blocked: number;
        created_at: string;
        last_seen_at: string | null;
        groups: string | null;
      }>(
        `SELECT users.id, users.name, users.email, users.role, users.hue, users.xp, users.blocked, users.created_at,
                users.last_seen_at,
                (SELECT GROUP_CONCAT(groups.name, ', ') FROM memberships JOIN groups ON groups.id = memberships.group_id
                   WHERE memberships.user_id = users.id) AS groups
         FROM users WHERE ${filters.join(" AND ")} ORDER BY users.created_at DESC LIMIT 300`,
        ...params,
      );
    },
  ),

  updateUser: adminProcedure(
    z.object({ id: z.string().max(40), role, blocked: z.boolean() }),
    async (ctx, input) => {
      if (input.id === ctx.user.id && (input.role !== "admin" || input.blocked)) fail("forbidden");
      await ctx.db.run(
        "UPDATE users SET role = ?, blocked = ? WHERE id = ?",
        input.role,
        input.blocked ? 1 : 0,
        input.id,
      );
      if (input.blocked) await ctx.db.run("DELETE FROM sessions WHERE user_id = ?", input.id);
      await audit(ctx, "user.update", input.id, { role: input.role, blocked: input.blocked });
      return { ok: true };
    },
  ),

  createUser: adminProcedure(
    z.object({
      name: z.string().trim().min(2).max(80),
      email: z.string().trim().toLowerCase().email(),
      role,
      groupId: z.string().max(40).nullable(),
    }),
    async (ctx, input) => {
      if (await ctx.db.first("SELECT id FROM users WHERE email = ?", input.email))
        fail("email_taken");
      const password = temporaryPassword();
      const id = newId();
      await ctx.db.run(
        `INSERT INTO users (id, email, name, password_hash, role, track_id, hue, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        id,
        input.email,
        input.name,
        await hashPassword(password),
        input.role,
        input.role === "faculty" ? "faculty" : "full",
        Math.floor(Math.random() * 360),
        ctx.iso,
      );
      if (input.groupId) {
        await ctx.db.run(
          "INSERT OR IGNORE INTO memberships (group_id, user_id, joined_at) VALUES (?, ?, ?)",
          input.groupId,
          id,
          ctx.iso,
        );
      }
      await audit(ctx, "user.create", id, { role: input.role });
      return { id, password };
    },
  ),

  resetPassword: adminProcedure(z.object({ id: z.string().max(40) }), async (ctx, input) => {
    const password = temporaryPassword();
    const changed = await ctx.db.run(
      "UPDATE users SET password_hash = ? WHERE id = ?",
      await hashPassword(password),
      input.id,
    );
    if (changed.changes === 0) fail("not_found");
    await ctx.db.run("DELETE FROM sessions WHERE user_id = ?", input.id);
    await audit(ctx, "user.reset_password", input.id);
    return { password };
  }),

  // Demo only: puts the demo world back around the current time and keeps the admin signed in.
  resetDemo: adminProcedure(none, async (ctx) => {
    if (!ctx.demo) fail("forbidden");
    const { resetDemo } = await import("../seed");
    await resetDemo(ctx.db, ctx.now);
    await startSession(ctx, "u-admin");
    return { ok: true };
  }),

  audit: adminProcedure(none, async (ctx) =>
    ctx.db.all<{
      id: string;
      actor: string | null;
      action: string;
      target: string;
      meta: string;
      at: string;
    }>(
      `SELECT audit_log.id, users.name AS actor, audit_log.action, audit_log.target, audit_log.meta, audit_log.at
       FROM audit_log LEFT JOIN users ON users.id = audit_log.actor_id ORDER BY audit_log.at DESC LIMIT 200`,
    ),
  ),
};
