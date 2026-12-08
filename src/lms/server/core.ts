import { z } from "zod";

import { trackLessons } from "../course";
import { levelOf, localDay, streakFrom, type AchievementKey } from "../gamification";
import type { Award, Role, SessionUser } from "../types";
import { newId } from "./crypto";
import type { Db } from "./db";

export type Ctx = {
  db: Db;
  now: Date;
  iso: string;
  user: SessionUser | null;
  demo: boolean;
  origin: string;
  // On a laptop the teacher opens localhost, which a phone cannot reach: this is the address it can.
  lanOrigin: string | null;
  deviceId: string;
  // Hash of the session token this request came with, so logging out ends only this session.
  sessionHash: string | null;
  setSession(token: string | null, maxAgeSec?: number): void;
};

export type AuthedCtx = Ctx & { user: SessionUser };

export type ErrorCode =
  | "offline"
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "invalid"
  | "conflict"
  | "rate_limited"
  | "bad_credentials"
  | "email_taken"
  | "invalid_code"
  | "blocked"
  | "google_off"
  | "google_invalid"
  | "expired"
  | "session_closed"
  | "device_used"
  | "not_member"
  | "too_large"
  | "storage_off"
  | "internal";

export class LmsError extends Error {
  constructor(readonly code: ErrorCode) {
    super(code);
  }
}

export const fail = (code: ErrorCode): never => {
  throw new LmsError(code);
};

type Access = "public" | "user" | "teacher" | "admin";

export type Procedure<S extends z.ZodTypeAny = z.ZodTypeAny, O = unknown> = {
  access: Access;
  schema: S;
  run: (ctx: Ctx, input: z.output<S>) => Promise<O>;
};

const define =
  (access: Access) =>
  <S extends z.ZodTypeAny, O>(
    schema: S,
    run: (ctx: AuthedCtx, input: z.output<S>) => Promise<O>,
  ): Procedure<S, O> => ({
    access,
    schema,
    run: run as (ctx: Ctx, input: z.output<S>) => Promise<O>,
  });

export const publicProcedure = <S extends z.ZodTypeAny, O>(
  schema: S,
  run: (ctx: Ctx, input: z.output<S>) => Promise<O>,
): Procedure<S, O> => ({ access: "public", schema, run });
export const userProcedure = define("user");
export const teacherProcedure = define("teacher");
export const adminProcedure = define("admin");

export const none = z.object({}).strict().optional();

export function allowed(access: Access, role: Role | undefined) {
  if (access === "public") return true;
  if (!role) return false;
  if (access === "user") return true;
  if (access === "teacher") return role === "faculty" || role === "admin";
  return role === "admin";
}

export const isTeacher = (user: SessionUser) => user.role === "faculty" || user.role === "admin";

export async function audit(
  ctx: Ctx,
  action: string,
  target = "",
  meta: Record<string, unknown> = {},
) {
  await ctx.db.run(
    "INSERT INTO audit_log (id, actor_id, action, target, meta, at) VALUES (?, ?, ?, ?, ?, ?)",
    newId(),
    ctx.user?.id ?? null,
    action,
    target,
    JSON.stringify(meta),
    ctx.iso,
  );
}

export async function notify(
  ctx: Ctx,
  userId: string,
  kind: string,
  params: Record<string, string | number> = {},
  link: string | null = null,
) {
  await ctx.db.run(
    "INSERT INTO notifications (id, user_id, kind, params, link, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    newId(),
    userId,
    kind,
    JSON.stringify(params),
    link,
    ctx.iso,
  );
}

// Awards experience once per (reason, ref): repeating an action never farms points.
export async function awardXp(
  ctx: Ctx,
  userId: string,
  reason: string,
  ref: string,
  amount: number,
) {
  const inserted = await ctx.db.run(
    "INSERT OR IGNORE INTO xp_events (user_id, reason, ref, amount, day, at) VALUES (?, ?, ?, ?, ?, ?)",
    userId,
    reason,
    ref,
    amount,
    localDay(ctx.now),
    ctx.iso,
  );
  if (inserted.changes === 0) return 0;
  await ctx.db.run("UPDATE users SET xp = xp + ? WHERE id = ?", amount, userId);
  return amount;
}

type Counts = Record<string, number>;

async function achievementFacts(db: Db, userId: string, trackId: string, today: string) {
  const one = async (sql: string, ...params: (string | number)[]) =>
    (await db.first<{ n: number }>(sql, ...params))?.n ?? 0;
  const completed = new Set(
    (
      await db.all<{ lesson_id: string }>(
        "SELECT lesson_id FROM lesson_progress WHERE user_id = ?",
        userId,
      )
    ).map((row) => row.lesson_id),
  );
  const track = trackLessons(trackId);
  const days = (
    await db.all<{ day: string }>("SELECT DISTINCT day FROM xp_events WHERE user_id = ?", userId)
  ).map((row) => row.day);
  const facts: Counts = {
    lessons: completed.size,
    m1: ["m1-l1", "m1-l2", "m1-l3"].every((id) => completed.has(id)) ? 1 : 0,
    trackDone: track.filter((lesson) => completed.has(lesson.id)).length,
    trackTotal: track.length,
    perfectQuiz: await one(
      "SELECT COUNT(*) AS n FROM quiz_results WHERE user_id = ? AND best = total",
      userId,
    ),
    goodQuiz: await one(
      "SELECT COUNT(*) AS n FROM quiz_results WHERE user_id = ? AND best * 5 >= total * 4",
      userId,
    ),
    submitted: await one(
      "SELECT COUNT(*) AS n FROM submissions WHERE user_id = ? AND status <> 'draft'",
      userId,
    ),
    accepted: await one(
      "SELECT COUNT(*) AS n FROM submissions WHERE user_id = ? AND status = 'accepted'",
      userId,
    ),
    topScore: await one(
      "SELECT COUNT(*) AS n FROM submissions WHERE user_id = ? AND status = 'accepted' AND max_score > 0 AND score = max_score",
      userId,
    ),
    checkins: await one(
      "SELECT COUNT(*) AS n FROM attendance WHERE user_id = ? AND status IN ('present', 'late')",
      userId,
    ),
    onTime: await one(
      "SELECT COUNT(*) AS n FROM attendance WHERE user_id = ? AND status = 'present'",
      userId,
    ),
    misses: await one(
      "SELECT COUNT(*) AS n FROM attendance WHERE user_id = ? AND status = 'absent'",
      userId,
    ),
    comments: await one(
      "SELECT COUNT(*) AS n FROM comments WHERE user_id = ? AND deleted = 0",
      userId,
    ),
    streak: streakFrom(days, today),
  };
  return facts;
}

const rules: Record<AchievementKey, (facts: Counts) => boolean> = {
  first_lesson: (f) => (f["lessons"] ?? 0) >= 1,
  module_m1: (f) => (f["m1"] ?? 0) === 1,
  halfway: (f) => (f["trackDone"] ?? 0) * 2 >= (f["trackTotal"] ?? 1),
  track_done: (f) => (f["trackDone"] ?? 0) >= (f["trackTotal"] ?? 1),
  quiz_ace: (f) => (f["perfectQuiz"] ?? 0) >= 1,
  quiz_master: (f) => (f["goodQuiz"] ?? 0) >= 10,
  first_submit: (f) => (f["submitted"] ?? 0) >= 1,
  first_accept: (f) => (f["accepted"] ?? 0) >= 1,
  high_score: (f) => (f["topScore"] ?? 0) >= 1,
  first_checkin: (f) => (f["checkins"] ?? 0) >= 1,
  punctual: (f) => (f["onTime"] ?? 0) >= 5,
  perfect_attendance: (f) => (f["checkins"] ?? 0) >= 5 && (f["misses"] ?? 0) === 0,
  streak_3: (f) => (f["streak"] ?? 0) >= 3,
  streak_7: (f) => (f["streak"] ?? 0) >= 7,
  voice: (f) => (f["comments"] ?? 0) >= 5,
};

// Gives whatever the user has newly earned and tells what it was, for the page to celebrate.
export async function settleAwards(ctx: Ctx, userId: string, xpBefore: number): Promise<Award> {
  const user = await ctx.db.first<{ xp: number; track_id: string }>(
    "SELECT xp, track_id FROM users WHERE id = ?",
    userId,
  );
  if (!user) return { xp: 0, achievements: [], levelUp: null };
  const facts = await achievementFacts(ctx.db, userId, user.track_id, localDay(ctx.now));
  const owned = new Set(
    (
      await ctx.db.all<{ key: string }>("SELECT key FROM achievements WHERE user_id = ?", userId)
    ).map((row) => row.key),
  );
  const fresh = (Object.keys(rules) as AchievementKey[]).filter(
    (key) => !owned.has(key) && rules[key](facts),
  );
  for (const key of fresh) {
    await ctx.db.run(
      "INSERT OR IGNORE INTO achievements (user_id, key, awarded_at) VALUES (?, ?, ?)",
      userId,
      key,
      ctx.iso,
    );
    await notify(ctx, userId, "achievement", { key }, "/achievements");
  }
  const before = levelOf(xpBefore).level;
  const after = levelOf(user.xp).level;
  if (after > before) await notify(ctx, userId, "level", { level: after }, "/dashboard");
  return { xp: user.xp - xpBefore, achievements: fresh, levelUp: after > before ? after : null };
}

export async function currentXp(ctx: Ctx, userId: string) {
  return (await ctx.db.first<{ xp: number }>("SELECT xp FROM users WHERE id = ?", userId))?.xp ?? 0;
}

export const parseJson = <T>(text: string | null | undefined, fallback: T): T => {
  if (!text) return fallback;
  try {
    return JSON.parse(text) as T;
  } catch {
    return fallback;
  }
};
