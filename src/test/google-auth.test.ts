import { afterEach, beforeAll, describe, expect, it } from "vitest";

import { api } from "@/lms/server/api";
import { setGoogleKeys, userBySessionToken } from "@/lms/server/api/auth";
import { LmsError, type Ctx, type Procedure } from "@/lms/server/core";
import { memoryDb, type Db } from "@/lms/server/db";

const CLIENT_ID = "test-client.apps.googleusercontent.com";
const NOW = new Date("2026-11-15T10:00:00Z");
const seconds = Math.floor(NOW.getTime() / 1000);

type Client = { ctx: Ctx; token: string | null };

function client(db: Db): Client {
  const state: Client = {
    token: null,
    ctx: {
      db,
      now: NOW,
      iso: NOW.toISOString(),
      user: null,
      demo: false,
      origin: "http://localhost:8080",
      lanOrigin: null,
      deviceId: "device",
      sessionHash: null,
      setSession(token) {
        state.token = token;
      },
    },
  };
  return state;
}

async function call<O>(
  who: Client,
  procedure: { run: (ctx: Ctx, input: never) => Promise<O> },
  input: unknown = undefined,
): Promise<O> {
  const loose = procedure as unknown as Procedure;
  const result = (await loose.run(who.ctx, loose.schema.parse(input))) as O;
  who.ctx.user = await userBySessionToken(who.ctx, who.token ?? undefined);
  return result;
}

async function failsWith(promise: Promise<unknown>, code: string) {
  await expect(promise).rejects.toSatisfy(
    (error) => error instanceof LmsError && error.code === code,
  );
}

// A key pair of our own stands in for Google's.
let privateKey: CryptoKey;
let publicJwk: JsonWebKey & { kid: string };

const base64Url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
const encode = (value: unknown) => base64Url(new TextEncoder().encode(JSON.stringify(value)));

async function token(claims: Record<string, unknown>, kid = "test-key") {
  const head = encode({ alg: "RS256", kid, typ: "JWT" });
  const body = encode({
    iss: "https://accounts.google.com",
    aud: CLIENT_ID,
    iat: seconds - 10,
    exp: seconds + 3600,
    email_verified: true,
    ...claims,
  });
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    privateKey,
    new TextEncoder().encode(`${head}.${body}`),
  );
  return `${head}.${body}.${base64Url(new Uint8Array(signature))}`;
}

const aliya = { sub: "g-111", email: "aliya@gmail.com", name: "Алия Нурланова" };

beforeAll(async () => {
  const pair = (await crypto.subtle.generateKey(
    {
      name: "RSASSA-PKCS1-v1_5",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["sign", "verify"],
  )) as CryptoKeyPair;
  privateKey = pair.privateKey;
  publicJwk = { ...(await crypto.subtle.exportKey("jwk", pair.publicKey)), kid: "test-key" };
});

afterEach(() => {
  delete process.env["GOOGLE_CLIENT_ID"];
  setGoogleKeys(undefined);
});

async function setup() {
  process.env["GOOGLE_CLIENT_ID"] = CLIENT_ID;
  setGoogleKeys(async () => [publicJwk]);
  const db = await memoryDb();
  // The first account is the admin, made with a password.
  await call(client(db), api.auth.register, {
    name: "Админ",
    email: "admin@test.kz",
    password: "secret-123",
    locale: "ru",
  });
  return db;
}

describe("Sign-in with Google", () => {
  it("shows the button only when the server has a client id", async () => {
    const db = await memoryDb();
    expect((await call(client(db), api.auth.status)).google).toBeNull();
    process.env["GOOGLE_CLIENT_ID"] = CLIENT_ID;
    expect((await call(client(db), api.auth.status)).google).toBe(CLIENT_ID);
  });

  it("refuses when sign-in with Google is off", async () => {
    const db = await memoryDb();
    await failsWith(
      call(client(db), api.auth.google, { credential: await token(aliya), locale: "ru" }),
      "google_off",
    );
  });

  it("creates a student on the first visit and signs the same person in later", async () => {
    const db = await setup();
    const first = client(db);
    const made = await call(first, api.auth.google, {
      credential: await token(aliya),
      locale: "kk",
    });
    expect(made).toEqual({ role: "student", created: true });
    expect(first.ctx.user).toMatchObject({ email: aliya.email, name: aliya.name, locale: "kk" });

    const again = client(db);
    const back = await call(again, api.auth.google, {
      credential: await token(aliya),
      locale: "ru",
    });
    expect(back.created).toBe(false);
    expect(again.ctx.user?.id).toBe(first.ctx.user?.id);
    const users = await db.first<{ n: number }>("SELECT COUNT(*) AS n FROM users");
    expect(users?.n).toBe(2);
  });

  it("links Google to an existing account with the same email", async () => {
    const db = await setup();
    const admin = client(db);
    const result = await call(admin, api.auth.google, {
      credential: await token({ sub: "g-admin", email: "Admin@Test.kz", name: "Админ" }),
      locale: "ru",
    });
    expect(result).toEqual({ role: "admin", created: false });
    const link = await db.first<{ user_id: string }>(
      "SELECT user_id FROM oauth_accounts WHERE provider = 'google' AND subject = 'g-admin'",
    );
    expect(link?.user_id).toBe(admin.ctx.user?.id);
  });

  it("puts a new student into the group of a code, and refuses a wrong code", async () => {
    const db = await setup();
    await db.run(
      `INSERT INTO groups (id, name, code, track_id, teacher_id, created_at)
       SELECT 'g1', 'ПЕД-21', 'PED21', 'full', id, ? FROM users LIMIT 1`,
      NOW.toISOString(),
    );
    await failsWith(
      call(client(db), api.auth.google, {
        credential: await token(aliya),
        code: "NOPE",
        locale: "ru",
      }),
      "invalid_code",
    );
    const student = client(db);
    await call(student, api.auth.google, {
      credential: await token(aliya),
      code: "ped21",
      locale: "ru",
    });
    const member = await db.first<{ group_id: string }>(
      "SELECT group_id FROM memberships WHERE user_id = ?",
      student.ctx.user?.id ?? "",
    );
    expect(member?.group_id).toBe("g1");
  });

  it("refuses tokens that are not for us, expired, unverified or tampered with", async () => {
    const db = await setup();
    const tries = [
      await token({ ...aliya, aud: "someone-else" }),
      await token({ ...aliya, iss: "https://evil.example" }),
      await token({ ...aliya, exp: seconds - 3600 }),
      await token({ ...aliya, email_verified: false }),
      await token(aliya, "unknown-key"),
      (await token(aliya)).replace(/\.[^.]+\./, `.${encode({ ...aliya, aud: CLIENT_ID })}.`),
      "not-a-token-at-all-but-long-enough",
    ];
    for (const credential of tries) {
      await failsWith(
        call(client(db), api.auth.google, { credential, locale: "ru" }),
        "google_invalid",
      );
    }
    const users = await db.first<{ n: number }>("SELECT COUNT(*) AS n FROM users");
    expect(users?.n).toBe(1);
  });

  it("lets a Google account set its first password, then sign in with it", async () => {
    const db = await setup();
    const student = client(db);
    await call(student, api.auth.google, { credential: await token(aliya), locale: "ru" });
    await call(student, api.auth.changePassword, { current: "", next: "new-secret-1" });
    const login = client(db);
    await call(login, api.auth.login, { email: aliya.email, password: "new-secret-1" });
    expect(login.ctx.user?.email).toBe(aliya.email);
    // From now on the old empty password is not enough.
    await failsWith(
      call(student, api.auth.changePassword, { current: "", next: "other-secret-2" }),
      "bad_credentials",
    );
  });
});
