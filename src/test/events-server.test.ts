// @vitest-environment node
import { describe, expect, it } from "vitest";

import { eventIcs } from "@/lms/events";
import { api } from "@/lms/server/api";
import { userBySessionToken } from "@/lms/server/api/auth";
import { allowed, type Ctx, type Procedure } from "@/lms/server/core";
import { memoryDb, type Db } from "@/lms/server/db";
import { seedDemo } from "@/lms/server/seed";

type Client = { ctx: Ctx; token: string | null };

const NOW = new Date("2026-11-07T05:00:00Z");

function client(db: Db, deviceId: string, now = NOW): Client {
  const state: Client = {
    token: null,
    ctx: {
      db,
      now,
      iso: now.toISOString(),
      user: null,
      demo: false,
      origin: "http://localhost:8080",
      lanOrigin: null,
      deviceId,
      sessionHash: null,
      setSession(token) {
        state.token = token;
      },
    },
  };
  return state;
}

type Callable<O> = { schema: Procedure["schema"]; run: (ctx: Ctx, input: never) => Promise<O> };

async function call<O>(
  who: Client,
  procedure: Callable<O>,
  input: unknown = undefined,
): Promise<O> {
  const loose = procedure as unknown as Procedure;
  // The access level, as the single server function checks it before every call.
  if (!allowed(loose.access, who.ctx.user?.role))
    throw new Error(who.ctx.user ? "forbidden" : "unauthorized");
  const result = (await loose.run(who.ctx, loose.schema.parse(input))) as O;
  who.ctx.user = await userBySessionToken(who.ctx, who.token ?? undefined);
  return result;
}

const register = async (db: Db, email: string, extra: Record<string, string> = {}) => {
  const who = client(db, `d-${email}`);
  await call(who, api.auth.register, {
    name: email.split("@")[0],
    email,
    password: "secret-123",
    locale: "ru",
    ...extra,
  });
  return who;
};

// An admin, two faculty members, two students and a guest.
async function campus() {
  const db = await memoryDb();
  const admin = await register(db, "admin@test.kz");
  const { facultyCode } = await call(admin, api.admin.stats);
  const teacher = await register(db, "teacher@test.kz", { role: "faculty", code: facultyCode });
  const colleague = await register(db, "colleague@test.kz", { role: "faculty", code: facultyCode });
  const student = await register(db, "student@test.kz");
  const friend = await register(db, "friend@test.kz");
  return { db, admin, teacher, colleague, student, friend, guest: client(db, "guest") };
}

const inDays = (days: number, hours = 0) =>
  new Date(NOW.getTime() + days * 86_400_000 + hours * 3_600_000).toISOString();

const event = (extra: Record<string, unknown> = {}) => ({
  kind: "hackathon",
  title: "Хакатон «ИИ в образовании»",
  summary: "48 часов, команды по 3–5 человек",
  body: "Программа и призы",
  startsAt: inDays(10),
  endsAt: inDays(12),
  applyBy: inDays(5),
  format: "offline",
  place: "Алматы",
  organizer: "Кафедра информатики",
  audience: ["student"],
  url: "https://example.org/hackathon",
  ...extra,
});

const kinds = async (who: Client) =>
  (await call(who, api.social.notifications)).map((item) => item.kind);

describe("events", () => {
  it("lets faculty publish an event and tells its audience", async () => {
    const { admin, teacher, student, guest } = await campus();
    const saved = await call(teacher, api.events.save, event());
    expect(saved.status).toBe("published");

    const listed = await call(guest, api.events.list, { when: "upcoming" });
    expect(listed.map((item) => item.title)).toEqual(["Хакатон «ИИ в образовании»"]);
    expect(await kinds(student)).toContain("event_new");
    // The author and people outside the audience are not disturbed.
    expect(await kinds(teacher)).not.toContain("event_new");
    expect(await kinds(admin)).not.toContain("event_new");
  });

  it("keeps a student's suggestion private until a teacher approves it", async () => {
    const { admin, teacher, student, friend, guest } = await campus();
    const { id, status } = await call(
      student,
      api.events.save,
      event({ audience: ["student", "faculty"] }),
    );
    expect(status).toBe("pending");

    expect(await call(guest, api.events.list, { when: "upcoming" })).toEqual([]);
    await expect(call(guest, api.events.get, { id })).rejects.toThrow();
    await expect(call(friend, api.events.get, { id })).rejects.toThrow();
    expect((await call(student, api.events.get, { id })).canEdit).toBe(true);
    expect(await kinds(admin)).toContain("event_suggested");
    await expect(
      call(student, api.events.review, { id, approve: true, note: "" }),
    ).rejects.toThrow();

    expect((await call(teacher, api.events.queue)).map((item) => item.id)).toEqual([id]);
    // Declining needs a reason the student can act on.
    await expect(
      call(teacher, api.events.review, { id, approve: false, note: "" }),
    ).rejects.toThrow();
    await call(teacher, api.events.review, { id, approve: true, note: "" });

    expect(
      (await call(guest, api.events.list, { when: "upcoming" })).map((item) => item.id),
    ).toEqual([id]);
    expect(await kinds(student)).toContain("event_approved");
    expect(await kinds(friend)).toContain("event_new");
    expect(await call(teacher, api.events.queue)).toEqual([]);
    // Once published, the student's event is the teachers' to change.
    expect((await call(student, api.events.get, { id })).canEdit).toBe(false);
    await expect(
      call(student, api.events.save, event({ id, title: "Другое название" })),
    ).rejects.toThrow();
  });

  it("sends a declined suggestion back for review after the student fixes it", async () => {
    const { teacher, student } = await campus();
    const { id } = await call(student, api.events.save, event());
    await call(teacher, api.events.review, {
      id,
      approve: false,
      note: "Нет ссылки на официальную страницу",
    });
    const declined = await call(student, api.events.get, { id });
    expect(declined).toMatchObject({
      status: "rejected",
      reviewNote: "Нет ссылки на официальную страницу",
    });
    expect(await kinds(student)).toContain("event_rejected");

    const fixed = await call(
      student,
      api.events.save,
      event({ id, url: "https://example.org/official" }),
    );
    expect(fixed.status).toBe("pending");
    expect((await call(teacher, api.events.get, { id })).reviewNote).toBe("");
  });

  it("counts who is going and tells them when the event is cancelled", async () => {
    const { admin, teacher, colleague, student, friend } = await campus();
    const { id } = await call(
      teacher,
      api.events.save,
      event({ audience: ["student", "faculty"] }),
    );
    expect(await call(student, api.events.mark, { id, going: true })).toEqual({
      going: 1,
      mine: true,
    });
    expect(await call(student, api.events.mark, { id, going: true })).toEqual({
      going: 1,
      mine: true,
    });
    await call(friend, api.events.mark, { id, going: true });
    expect(await call(friend, api.events.mark, { id, going: false })).toEqual({
      going: 1,
      mine: false,
    });

    expect(
      (await call(teacher, api.events.get, { id })).attendees?.map((person) => person.name),
    ).toEqual(["student"]);
    expect((await call(student, api.events.get, { id })).attendees).toBeNull();
    expect((await call(student, api.events.mine)).map((item) => item.id)).toEqual([id]);

    // Only the author or an admin cancels; a colleague and a student cannot.
    await expect(call(colleague, api.events.cancel, { id })).rejects.toThrow();
    await expect(call(student, api.events.cancel, { id })).rejects.toThrow();
    await call(teacher, api.events.cancel, { id });
    expect(await kinds(student)).toContain("event_cancelled");
    expect(await kinds(friend)).not.toContain("event_cancelled");
    expect((await call(student, api.events.get, { id })).status).toBe("cancelled");
    await expect(call(friend, api.events.mark, { id, going: true })).rejects.toThrow();

    // The admin may delete anyone's event, and the deletion is in the audit log.
    await call(admin, api.events.remove, { id });
    await expect(call(student, api.events.get, { id })).rejects.toThrow();
  });

  it("refuses an event that ends before it starts, an insecure link or no audience", async () => {
    const { teacher } = await campus();
    await expect(call(teacher, api.events.save, event({ endsAt: inDays(9) }))).rejects.toThrow();
    await expect(
      call(teacher, api.events.save, event({ url: "http://example.org" })),
    ).rejects.toThrow();
    await expect(
      call(teacher, api.events.save, event({ url: "javascript:alert(1)" })),
    ).rejects.toThrow();
    await expect(call(teacher, api.events.save, event({ audience: [] }))).rejects.toThrow();
    await expect(call(teacher, api.events.save, event({ title: "AI" }))).rejects.toThrow();
    expect(
      (await call(teacher, api.events.save, event({ url: "", endsAt: null, applyBy: null })))
        .status,
    ).toBe("published");
  });

  it("moves an event to the past once it ends, or three hours after an open-ended start", async () => {
    const { teacher, guest } = await campus();
    const ended = await call(
      teacher,
      api.events.save,
      event({ title: "Закончилось", startsAt: inDays(-1), endsAt: inDays(0, -1), applyBy: null }),
    );
    const running = await call(
      teacher,
      api.events.save,
      event({ title: "Идёт", startsAt: inDays(0, -1), endsAt: null, applyBy: null }),
    );
    const over = await call(
      teacher,
      api.events.save,
      event({ title: "Было утром", startsAt: inDays(0, -4), endsAt: null, applyBy: null }),
    );
    const ahead = (await call(guest, api.events.list, { when: "upcoming" })).map((item) => item.id);
    const past = (await call(guest, api.events.list, { when: "past" })).map((item) => item.id);
    expect(ahead).toEqual([running.id]);
    expect(past).toEqual([over.id, ended.id]);
  });

  it("gives faculty their own events to change, and admins every event", async () => {
    const { admin, teacher, colleague } = await campus();
    const { id } = await call(teacher, api.events.save, event());
    expect((await call(colleague, api.events.get, { id })).canEdit).toBe(false);
    await expect(call(colleague, api.events.save, event({ id }))).rejects.toThrow();
    const edited = await call(
      admin,
      api.events.save,
      event({ id, title: "Хакатон, новое название" }),
    );
    expect(edited.status).toBe("published");
    expect((await call(teacher, api.events.get, { id })).title).toBe("Хакатон, новое название");
  });

  it("seeds the demo with upcoming events and a suggestion to review", async () => {
    const db = await memoryDb();
    await seedDemo(db, NOW);
    const guest = client(db, "guest");
    const upcoming = await call(guest, api.events.list, { when: "upcoming" });
    expect(upcoming.length).toBeGreaterThan(4);
    expect(upcoming.some((item) => item.status === "cancelled")).toBe(true);
    expect((await call(guest, api.events.list, { when: "past" })).length).toBeGreaterThan(0);
    const pending = await db.all<{ id: string }>("SELECT id FROM events WHERE status = 'pending'");
    expect(pending).toHaveLength(1);
  });
});

describe("event calendar file", () => {
  const file = eventIcs(
    {
      id: "ev-1",
      title: "Хакатон «ИИ в образовании», финал; призы",
      summary: "Команды по 3–5 человек.\nВторая строка",
      startsAt: "2026-12-12T05:00:00.000Z",
      endsAt: null,
      place: "Алматы, корпус B",
      url: "https://example.org/hackathon",
      status: "published",
    },
    "https://proto.example/events/ev-1",
    "2026-11-07T05:00:00.000Z",
  );

  it("writes the times in UTC and gives an open-ended event three hours", () => {
    expect(file).toContain("DTSTART:20261212T050000Z");
    expect(file).toContain("DTEND:20261212T080000Z");
    expect(file).toContain("UID:ev-1@proto-ai");
  });

  it("escapes text and keeps every line within 75 bytes, joined by CRLF", () => {
    const encoder = new TextEncoder();
    const lines = file.split("\r\n");
    expect(lines.at(-1)).toBe("");
    for (const line of lines) expect(encoder.encode(line).length).toBeLessThanOrEqual(75);
    // Folded lines join back into the original text.
    const unfolded = file.replace(/\r\n /g, "");
    expect(unfolded).toContain("SUMMARY:Хакатон «ИИ в образовании»\\, финал\\; призы");
    expect(unfolded).toContain(
      "DESCRIPTION:Команды по 3–5 человек.\\nВторая строка\\nhttps://example.org/hackathon",
    );
  });
});
