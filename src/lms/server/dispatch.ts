import { deleteCookie, getCookie, getRequestUrl, setCookie } from "@tanstack/react-start/server";

import { api } from "./api";
import { userBySessionToken } from "./api/auth";
import { randomToken, sha256 } from "./crypto";
import { allowed, LmsError, type Ctx, type Procedure } from "./core";
import { envValue, getDb, type Db } from "./db";

export const SESSION_COOKIE = "lms-session";
const DEVICE_COOKIE = "lms-device";

type LmsGlobal = typeof globalThis & {
  __lmsSeed__?: Promise<void> | undefined;
  __lmsLan__?: Promise<string | null>;
};
const lmsGlobal = globalThis as LmsGlobal;

// Demo data appears by itself on a local SQLite database, and on D1 only when LMS_DEMO=1.
function demoEnabled(db: Db) {
  const flag = envValue("LMS_DEMO");
  return flag === "1" || (db.driver === "sqlite" && flag !== "0");
}

async function ensureSeed(db: Db) {
  if (!lmsGlobal.__lmsSeed__) {
    lmsGlobal.__lmsSeed__ = (async () => {
      const users = await db.first<{ n: number }>("SELECT COUNT(*) AS n FROM users");
      if ((users?.n ?? 0) > 0) return;
      const { seedDemo } = await import("./seed");
      await seedDemo(db, new Date());
    })().catch((error) => {
      lmsGlobal.__lmsSeed__ = undefined;
      throw error;
    });
  }
  await lmsGlobal.__lmsSeed__;
}

// A phone cannot open "localhost": find this computer's address in the local network instead.
async function lanAddress() {
  if (!lmsGlobal.__lmsLan__) {
    lmsGlobal.__lmsLan__ = (async () => {
      if (typeof process === "undefined" || !process.versions?.node) return null;
      try {
        const osModule = "node:os";
        const os = (await import(/* @vite-ignore */ osModule)) as typeof import("node:os");
        const candidates = Object.values(os.networkInterfaces())
          .flat()
          .filter((item) => item && item.family === "IPv4" && !item.internal)
          .map((item) => item?.address ?? "");
        return (
          candidates.find((address) => /^(192\.168|10\.|172\.(1[6-9]|2\d|3[01]))/.test(address)) ??
          candidates[0] ??
          null
        );
      } catch {
        return null;
      }
    })();
  }
  return lmsGlobal.__lmsLan__;
}

async function requestContext(db: Db): Promise<Ctx> {
  const url = getRequestUrl({ xForwardedHost: true, xForwardedProto: true });
  const secure = url.protocol === "https:";
  const now = new Date();
  const token = getCookie(SESSION_COOKIE);
  const iso = now.toISOString();

  let deviceId = getCookie(DEVICE_COOKIE);
  if (!deviceId) {
    deviceId = randomToken(16);
    setCookie(DEVICE_COOKIE, deviceId, {
      httpOnly: true,
      sameSite: "lax",
      secure,
      path: "/",
      maxAge: 400 * 86_400,
    });
  }

  const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  const lan = local ? await lanAddress() : null;

  return {
    db,
    now,
    iso,
    user: await userBySessionToken({ db, iso }, token),
    demo: demoEnabled(db),
    origin: url.origin,
    lanOrigin: lan ? `${url.protocol}//${lan}${url.port ? `:${url.port}` : ""}` : null,
    deviceId,
    sessionHash: token ? await sha256(token) : null,
    setSession(next, maxAgeSec) {
      if (next) {
        setCookie(SESSION_COOKIE, next, {
          httpOnly: true,
          sameSite: "lax",
          secure,
          path: "/",
          ...(maxAgeSec ? { maxAge: maxAgeSec } : {}),
        });
      } else {
        deleteCookie(SESSION_COOKIE, { path: "/" });
      }
    },
  };
}

export type RpcResult = { ok: true; data: unknown } | { ok: false; code: string };

export async function dispatch(method: string, input: unknown): Promise<RpcResult> {
  try {
    const db = await getDb();
    if (!db) return { ok: false, code: "offline" };
    if (demoEnabled(db)) await ensureSeed(db);

    const [area, name] = method.split(".");
    const group = (api as unknown as Record<string, Record<string, Procedure> | undefined>)[
      area ?? ""
    ];
    const procedure = group?.[name ?? ""];
    if (!procedure) return { ok: false, code: "not_found" };

    const ctx = await requestContext(db);
    if (!allowed(procedure.access, ctx.user?.role)) {
      return { ok: false, code: ctx.user ? "forbidden" : "unauthorized" };
    }
    const parsed = procedure.schema.safeParse(input);
    if (!parsed.success) return { ok: false, code: "invalid" };
    return { ok: true, data: await procedure.run(ctx, parsed.data) };
  } catch (error) {
    if (error instanceof LmsError) return { ok: false, code: error.code };
    console.error(`[lms] ${method} failed:`, error);
    return { ok: false, code: "internal" };
  }
}
