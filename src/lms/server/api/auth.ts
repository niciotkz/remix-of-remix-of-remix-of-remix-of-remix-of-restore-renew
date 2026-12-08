import { z } from "zod";

import { isTrackId } from "../../course";
import type { LmsStatus, Role, SessionUser } from "../../types";
import { hashPassword, newId, randomCode, randomToken, sha256, verifyPassword } from "../crypto";
import { audit, fail, none, publicProcedure, userProcedure, type Ctx } from "../core";
import { envValue } from "../db";
import { verifyGoogleToken, type KeySource } from "../google";
import { locales } from "@/lib/locale";

export const SESSION_DAYS = 30;

// The Google client id is public: the browser needs it to show the button. No id, no button.
export const googleClientId = () => envValue("GOOGLE_CLIENT_ID")?.trim() || null;

// Tests swap Google's public keys for their own.
let googleKeySource: KeySource | undefined;
export function setGoogleKeys(source: KeySource | undefined) {
  googleKeySource = source;
}

// A new account: the first one becomes admin. Otherwise the person picks a role: a student may give
// a group code, faculty must give the faculty code, an admin the admin code (both shown on /admin).
// Without a picked role the code alone decides, as before. Shared by the form and Google sign-in.
async function createAccount(
  ctx: Ctx,
  input: {
    name: string;
    email: string;
    passwordHash: string;
    code?: string | undefined;
    role?: Role | undefined;
    locale: string;
  },
) {
  const isFirst =
    ((await ctx.db.first<{ n: number }>("SELECT COUNT(*) AS n FROM users"))?.n ?? 0) === 0;

  let role: Role = isFirst ? "admin" : "student";
  let groupId: string | null = null;
  const code = input.code?.toUpperCase();
  if (!isFirst && (input.role === "faculty" || input.role === "admin")) {
    const key = input.role === "faculty" ? "faculty_code" : "admin_code";
    const expected = await setting(ctx, key);
    if (!code || !expected || code !== expected) fail("invalid_code");
    role = input.role;
  } else if (!isFirst && code) {
    if (!input.role && code === (await setting(ctx, "faculty_code"))) {
      role = "faculty";
    } else {
      const group = await ctx.db.first<{ id: string }>(
        "SELECT id FROM groups WHERE code = ? AND archived = 0",
        code,
      );
      if (!group) fail("invalid_code");
      groupId = group?.id ?? null;
    }
  }

  const id = newId();
  const groupTrack = groupId
    ? (
        await ctx.db.first<{ track_id: string }>(
          "SELECT track_id FROM groups WHERE id = ?",
          groupId,
        )
      )?.track_id
    : undefined;
  await ctx.db.run(
    `INSERT INTO users (id, email, name, password_hash, role, track_id, locale, hue, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    id,
    input.email,
    input.name,
    input.passwordHash,
    role,
    role === "faculty" ? "faculty" : (groupTrack ?? "full"),
    input.locale,
    Math.floor(Math.random() * 360),
    ctx.iso,
  );
  if (groupId) {
    await ctx.db.run(
      "INSERT INTO memberships (group_id, user_id, joined_at) VALUES (?, ?, ?)",
      groupId,
      id,
      ctx.iso,
    );
  }
  if (isFirst) {
    await ensureFacultyCode(ctx);
    await ensureAdminCode(ctx);
  }
  return { id, role };
}

export type UserRow = {
  id: string;
  email: string;
  name: string;
  password_hash: string;
  role: Role;
  title: string;
  track_id: string;
  locale: string;
  hue: number;
  xp: number;
  blocked: number;
};

export const toSessionUser = (row: UserRow): SessionUser => ({
  id: row.id,
  name: row.name,
  email: row.email,
  role: row.role,
  title: row.title,
  trackId: row.track_id,
  locale: row.locale,
  hue: row.hue,
  xp: row.xp,
});

export async function startSession(ctx: Ctx, userId: string) {
  const token = randomToken(32);
  const expires = new Date(ctx.now.getTime() + SESSION_DAYS * 86_400_000).toISOString();
  await ctx.db.run(
    "INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)",
    await sha256(token),
    userId,
    ctx.iso,
    expires,
  );
  await ctx.db.run("UPDATE users SET last_seen_at = ? WHERE id = ?", ctx.iso, userId);
  ctx.setSession(token, SESSION_DAYS * 86_400);
}

export async function userBySessionToken(ctx: Pick<Ctx, "db" | "iso">, token: string | undefined) {
  if (!token) return null;
  const row = await ctx.db.first<UserRow>(
    `SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id
     WHERE sessions.token_hash = ? AND sessions.expires_at > ? AND users.blocked = 0`,
    await sha256(token),
    ctx.iso,
  );
  return row ? toSessionUser(row) : null;
}

export async function setting(ctx: Ctx, key: string) {
  return (
    (await ctx.db.first<{ value: string }>("SELECT value FROM settings WHERE key = ?", key))
      ?.value ?? null
  );
}

export async function ensureAdminCode(ctx: Ctx) {
  const existing = await setting(ctx, "admin_code");
  if (existing) return existing;
  const code = `ADM-${randomCode(8)}`;
  await ctx.db.run("INSERT OR REPLACE INTO settings (key, value) VALUES ('admin_code', ?)", code);
  return code;
}

export async function ensureFacultyCode(ctx: Ctx) {
  const existing = await setting(ctx, "faculty_code");
  if (existing) return existing;
  const code = `PPS-${randomCode(6)}`;
  await ctx.db.run("INSERT OR REPLACE INTO settings (key, value) VALUES ('faculty_code', ?)", code);
  return code;
}

const LOGIN_WINDOW_MS = 15 * 60_000;
const LOGIN_LIMIT = 8;

async function guardAttempts(ctx: Ctx, key: string) {
  const row = await ctx.db.first<{ count: number; window_start: string }>(
    "SELECT count, window_start FROM login_attempts WHERE key = ?",
    key,
  );
  if (
    row &&
    ctx.now.getTime() - Date.parse(row.window_start) < LOGIN_WINDOW_MS &&
    row.count >= LOGIN_LIMIT
  ) {
    fail("rate_limited");
  }
}

async function countAttempt(ctx: Ctx, key: string) {
  const row = await ctx.db.first<{ count: number; window_start: string }>(
    "SELECT count, window_start FROM login_attempts WHERE key = ?",
    key,
  );
  const fresh = !row || ctx.now.getTime() - Date.parse(row.window_start) >= LOGIN_WINDOW_MS;
  await ctx.db.run(
    "INSERT OR REPLACE INTO login_attempts (key, count, window_start) VALUES (?, ?, ?)",
    key,
    fresh ? 1 : (row?.count ?? 0) + 1,
    fresh ? ctx.iso : (row?.window_start ?? ctx.iso),
  );
}

const email = z.string().trim().toLowerCase().email().max(120);
const password = z.string().min(8).max(200);
const name = z.string().trim().min(2).max(80);

export const authApi = {
  status: publicProcedure(none, async (ctx): Promise<LmsStatus> => {
    const users = await ctx.db.first<{ n: number }>("SELECT COUNT(*) AS n FROM users");
    const unread = ctx.user
      ? ((
          await ctx.db.first<{ n: number }>(
            "SELECT COUNT(*) AS n FROM notifications WHERE user_id = ? AND read_at IS NULL",
            ctx.user.id,
          )
        )?.n ?? 0)
      : 0;
    return {
      backend: "server",
      demo: ctx.demo,
      needsSetup: (users?.n ?? 0) === 0,
      user: ctx.user,
      unread,
      google: googleClientId(),
    };
  }),

  register: publicProcedure(
    z.object({
      name,
      email,
      password,
      code: z.string().trim().max(40).optional(),
      role: z.enum(["student", "faculty", "admin"]).optional(),
      locale: z.enum(locales),
    }),
    async (ctx, input) => {
      const taken = await ctx.db.first("SELECT id FROM users WHERE email = ?", input.email);
      if (taken) fail("email_taken");
      const { id, role } = await createAccount(ctx, {
        name: input.name,
        email: input.email,
        passwordHash: await hashPassword(input.password),
        code: input.code,
        role: input.role,
        locale: input.locale,
      });
      await startSession(ctx, id);
      await audit({ ...ctx, user: null }, "user.register", id, { role });
      return { role };
    },
  ),

  // Sign in with Google. A known Google account signs in; an existing user with the same
  // (Google-verified) email gets the account linked; anyone else gets a new account, with the
  // same codes as the form. The new account has no password until the person sets one.
  google: publicProcedure(
    z.object({
      credential: z.string().min(20).max(4096),
      code: z.string().trim().max(40).optional(),
      role: z.enum(["student", "faculty", "admin"]).optional(),
      locale: z.enum(locales),
    }),
    async (ctx, input) => {
      const clientId = googleClientId();
      if (!clientId) fail("google_off");
      const identity = await verifyGoogleToken(
        input.credential,
        clientId ?? "",
        ctx.now,
        googleKeySource,
      );
      if (!identity) fail("google_invalid");
      const person = identity!;

      const linked = await ctx.db.first<UserRow>(
        `SELECT users.* FROM oauth_accounts JOIN users ON users.id = oauth_accounts.user_id
         WHERE oauth_accounts.provider = 'google' AND oauth_accounts.subject = ?`,
        person.sub,
      );
      let row =
        linked ??
        (await ctx.db.first<UserRow>("SELECT * FROM users WHERE email = ?", person.email));
      let created = false;

      if (row?.blocked) fail("blocked");
      if (!row) {
        const { id } = await createAccount(ctx, {
          name: person.name.slice(0, 80),
          email: person.email,
          passwordHash: "",
          code: input.code,
          role: input.role,
          locale: input.locale,
        });
        row = await ctx.db.first<UserRow>("SELECT * FROM users WHERE id = ?", id);
        created = true;
      }
      if (!linked && row) {
        await ctx.db.run(
          `INSERT OR IGNORE INTO oauth_accounts (provider, subject, user_id, email, created_at)
           VALUES ('google', ?, ?, ?, ?)`,
          person.sub,
          row.id,
          person.email,
          ctx.iso,
        );
      }
      await startSession(ctx, row?.id ?? "");
      await audit(
        { ...ctx, user: null },
        created ? "user.register" : "user.google",
        row?.id ?? "",
        {
          role: row?.role,
          via: "google",
        },
      );
      return { role: row?.role ?? "student", created };
    },
  ),

  login: publicProcedure(
    z.object({ email, password: z.string().min(1).max(200) }),
    async (ctx, input) => {
      const key = `login:${input.email}`;
      await guardAttempts(ctx, key);
      const row = await ctx.db.first<UserRow>("SELECT * FROM users WHERE email = ?", input.email);
      if (!row || !(await verifyPassword(input.password, row.password_hash))) {
        await countAttempt(ctx, key);
        fail("bad_credentials");
      }
      if (row?.blocked) fail("blocked");
      await ctx.db.run("DELETE FROM login_attempts WHERE key = ?", key);
      await startSession(ctx, row?.id ?? "");
      return { role: row?.role ?? "student" };
    },
  ),

  // Demo only: one click to look at the platform as any seeded person.
  demoAccounts: publicProcedure(none, async (ctx) => {
    if (!ctx.demo) return [];
    return ctx.db.all<{ id: string; name: string; role: Role; title: string; hue: number }>(
      `SELECT id, name, role, title, hue FROM users WHERE blocked = 0
       ORDER BY CASE role WHEN 'admin' THEN 0 WHEN 'faculty' THEN 1 ELSE 2 END, xp DESC LIMIT 12`,
    );
  }),

  demoLogin: publicProcedure(z.object({ userId: z.string().max(40) }), async (ctx, input) => {
    if (!ctx.demo) fail("forbidden");
    const row = await ctx.db.first<UserRow>(
      "SELECT * FROM users WHERE id = ? AND blocked = 0",
      input.userId,
    );
    if (!row) fail("not_found");
    await startSession(ctx, input.userId);
    return { role: row?.role ?? "student" };
  }),

  logout: userProcedure(none, async (ctx) => {
    await ctx.db.run(
      "DELETE FROM sessions WHERE token_hash = ? OR (user_id = ? AND expires_at < ?)",
      ctx.sessionHash ?? "",
      ctx.user.id,
      ctx.iso,
    );
    ctx.setSession(null);
    return { ok: true };
  }),

  updateProfile: userProcedure(
    z.object({
      name,
      title: z.string().trim().max(120),
      locale: z.enum(locales),
      trackId: z.string().refine(isTrackId),
      hue: z.number().int().min(0).max(359),
    }),
    async (ctx, input) => {
      await ctx.db.run(
        "UPDATE users SET name = ?, title = ?, locale = ?, track_id = ?, hue = ? WHERE id = ?",
        input.name,
        input.title,
        input.locale,
        input.trackId,
        input.hue,
        ctx.user.id,
      );
      return { ok: true };
    },
  ),

  changePassword: userProcedure(
    z.object({ current: z.string().max(200), next: password }),
    async (ctx, input) => {
      const row = await ctx.db.first<UserRow>("SELECT * FROM users WHERE id = ?", ctx.user.id);
      // An account made through Google has no password yet: its first one needs no current one.
      const firstPassword = row?.password_hash === "";
      if (!row || (!firstPassword && !(await verifyPassword(input.current, row.password_hash))))
        fail("bad_credentials");
      await ctx.db.run(
        "UPDATE users SET password_hash = ? WHERE id = ?",
        await hashPassword(input.next),
        ctx.user.id,
      );
      await ctx.db.run("DELETE FROM sessions WHERE user_id = ?", ctx.user.id);
      await startSession(ctx, ctx.user.id);
      await audit(ctx, "user.password", ctx.user.id);
      return { ok: true };
    },
  ),
};
