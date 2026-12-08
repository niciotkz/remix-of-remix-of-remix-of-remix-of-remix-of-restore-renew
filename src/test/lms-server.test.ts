// @vitest-environment node
import { describe, expect, it } from "vitest";

import {
  AIE_ID,
  AIE_LESSONS,
  AIE_PRODUCT_ITEMS,
  AIE_TASKS,
  lessonMark,
  productMark,
  quizMark,
  taskMark,
} from "@/lib/engineering-marks";
import { api } from "@/lms/server/api";
import { userBySessionToken } from "@/lms/server/api/auth";
import { manualCode, parseToken, qrToken } from "@/lms/server/attendance-token";
import { LmsError, type Ctx, type Procedure } from "@/lms/server/core";
import { memoryDb, type Db } from "@/lms/server/db";
import { DEMO_TABLES, resetDemo, seedDemo } from "@/lms/server/seed";
import type { SessionUser } from "@/lms/types";

type Client = { ctx: Ctx; token: string | null };

function client(db: Db, deviceId: string, now = new Date("2026-11-07T05:00:00Z")): Client {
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
  const parsed = loose.schema.parse(input);
  const result = (await loose.run(who.ctx, parsed)) as O;
  // Signing in or out changes who the next call comes from.
  who.ctx.user = await userBySessionToken(who.ctx, who.token ?? undefined);
  return result;
}

const at = (who: Client, iso: string) => {
  who.ctx.now = new Date(iso);
  who.ctx.iso = iso;
};

async function failsWith(promise: Promise<unknown>, code: string) {
  await expect(promise).rejects.toSatisfy(
    (error) => error instanceof LmsError && error.code === code,
  );
}

describe("LMS server", () => {
  it("makes the first account an admin and lets students sign up and in", async () => {
    const db = await memoryDb();
    const admin = client(db, "d-admin");
    expect(
      await call(admin, api.auth.register, {
        name: "Админ",
        email: "a@test.kz",
        password: "secret-123",
        locale: "ru",
      }),
    ).toEqual({ role: "admin" });
    expect(admin.ctx.user?.role).toBe("admin");

    const student = client(db, "d-1");
    await call(student, api.auth.register, {
      name: "Студент",
      email: "s@test.kz",
      password: "secret-123",
      locale: "kk",
    });
    expect((student.ctx.user as SessionUser).role).toBe("student");
    await failsWith(
      call(student, api.auth.register, {
        name: "Ещё",
        email: "S@test.kz",
        password: "secret-123",
        locale: "ru",
      }),
      "email_taken",
    );

    await call(student, api.auth.logout, undefined);
    expect(student.ctx.user).toBeNull();
    await failsWith(
      call(student, api.auth.login, { email: "s@test.kz", password: "wrong-pass" }),
      "bad_credentials",
    );
    await call(student, api.auth.login, { email: "s@test.kz", password: "secret-123" });
    expect(student.ctx.user?.name).toBe("Студент");
  });

  it("runs a class: plan, open, QR check-in, one phone per student, close", async () => {
    const db = await memoryDb();
    const teacher = client(db, "d-teacher");
    await call(teacher, api.auth.register, {
      name: "Преподаватель",
      email: "t@test.kz",
      password: "secret-123",
      locale: "ru",
    });
    const { id: groupId } = await call(teacher, api.groups.create, {
      name: "ПИ-23",
      trackId: "science",
    });
    const code = (await call(teacher, api.groups.get, { id: groupId })).group?.code ?? "";

    const students = await Promise.all(
      ["one", "two", "three"].map(async (name, i) => {
        const who = client(db, `d-student-${i}`);
        await call(who, api.auth.register, {
          name,
          email: `${name}@test.kz`,
          password: "secret-123",
          locale: "ru",
          code,
        });
        return who;
      }),
    );
    expect((await call(teacher, api.groups.get, { id: groupId })).members).toHaveLength(4 - 1);

    const plan = await call(teacher, api.classes.plan, {
      groupId,
      startDate: "2026-11-09",
      time: "10:00",
      weekdays: [1, 3],
      dueDays: 7,
      replace: false,
    });
    expect(plan.created).toBe(15);
    const sessions = await call(teacher, api.classes.list, { groupId });
    const first = sessions[0];
    expect(first?.startsAt).toBe("2026-11-09T05:00:00.000Z");

    await call(teacher, api.classes.open, { id: first?.id ?? "" });
    const live = await call(teacher, api.classes.live, { id: first?.id ?? "" });
    expect(live.token).toBeTruthy();
    expect(parseToken(live.token ?? "")?.sessionId).toBe(first?.id);

    const [one, two, three] = students as [Client, Client, Client];
    const look = await call(one, api.classes.inspect, { token: live.token ?? "" });
    expect(look.state).toBe("fresh");
    const claim = "claim" in look ? (look.claim ?? "") : "";
    const result = await call(one, api.classes.checkIn, { claim });
    expect(result.status).toBe("present");
    expect(result.award.xp).toBeGreaterThan(0);
    expect(result.award.achievements).toContain("first_checkin");

    // A second student on the same phone is refused and flagged for the teacher.
    two.ctx.deviceId = one.ctx.deviceId;
    await failsWith(call(two, api.classes.checkIn, { claim }), "device_used");
    expect((await call(teacher, api.classes.live, { id: first?.id ?? "" })).flags).toHaveLength(1);

    // Twenty minutes later the typed code still works, but the student is late.
    at(three, new Date(Date.parse(teacher.ctx.iso) + 20 * 60_000).toISOString());
    const secret =
      (
        await db.first<{ secret: string }>(
          "SELECT secret FROM class_sessions WHERE id = ?",
          first?.id ?? "",
        )
      )?.secret ?? "";
    const typed = await call(three, api.classes.checkIn, {
      code: await manualCode(secret, three.ctx.now.getTime()),
    });
    expect(typed.status).toBe("late");

    // An old QR photo stops working.
    const old = await qrToken(first?.id ?? "", secret, teacher.ctx.now.getTime());
    at(two, new Date(teacher.ctx.now.getTime() + 5 * 60_000).toISOString());
    expect((await call(two, api.classes.inspect, { token: old.token })).state).toBe("expired");

    await call(teacher, api.classes.close, { id: first?.id ?? "" });
    const journal = await call(teacher, api.classes.journal, { groupId });
    const marks = Object.values(journal.marks);
    expect(marks.sort()).toEqual(["absent", "late", "present"]);
    await failsWith(call(one, api.classes.checkIn, { claim }), "session_closed");
  });

  it("takes an assignment from draft to a graded result", async () => {
    const db = await memoryDb();
    const teacher = client(db, "d-t");
    await call(teacher, api.auth.register, {
      name: "Преподаватель",
      email: "t@test.kz",
      password: "secret-123",
      locale: "ru",
    });
    const { id: groupId } = await call(teacher, api.groups.create, {
      name: "БИ-22",
      trackId: "startup",
    });
    const code = (await call(teacher, api.groups.get, { id: groupId })).group?.code ?? "";
    const student = client(db, "d-s");
    await call(student, api.auth.register, {
      name: "Студент",
      email: "s@test.kz",
      password: "secret-123",
      locale: "ru",
      code,
    });

    await call(student, api.assignments.save, {
      lessonId: "m1-l3",
      body: "Черновик",
      links: [],
      submit: false,
    });
    expect(
      (await call(student, api.assignments.get, { lessonId: "m1-l3" })).submission?.status,
    ).toBe("draft");
    await call(student, api.assignments.save, {
      lessonId: "m1-l3",
      body: "Паспорт проблемы",
      links: ["https://example.com/passport"],
      submit: true,
    });
    await failsWith(
      call(student, api.assignments.save, {
        lessonId: "m1-l3",
        body: "Правка",
        links: [],
        submit: false,
      }),
      "conflict",
    );

    const queue = await call(teacher, api.assignments.queue, { status: "submitted" });
    expect(queue).toHaveLength(1);
    expect(queue[0]?.maxScore).toBe(10);
    await call(teacher, api.assignments.grade, {
      id: queue[0]?.id ?? "",
      decision: "accept",
      score: 25,
      feedback: "Отлично",
      checklist: [true, true, true, true],
    });
    const graded = (await call(student, api.assignments.get, { lessonId: "m1-l3" })).submission;
    expect(graded?.status).toBe("accepted");
    // Never more than the course's grading table allows.
    expect(graded?.score).toBe(10);
    const book = await call(teacher, api.teach.gradebook, { groupId });
    expect(book.students[0]?.marks["m1-l3"]?.score).toBe(10);

    const outsider = client(db, "d-o");
    await call(outsider, api.auth.register, {
      name: "Чужой",
      email: "o@test.kz",
      password: "secret-123",
      locale: "ru",
    });
    await expect(call(outsider, api.teach.gradebook, { groupId })).rejects.toBeTruthy();
  });

  it("seeds a lively demo that passes its own invariants", async () => {
    const db = await memoryDb();
    await seedDemo(db, new Date("2026-11-07T05:00:00Z"));
    const count = async (sql: string) => (await db.first<{ n: number }>(sql))?.n ?? 0;
    expect(await count("SELECT COUNT(*) AS n FROM users")).toBe(20);
    expect(
      await count("SELECT COUNT(*) AS n FROM submissions WHERE status = 'submitted'"),
    ).toBeGreaterThan(0);
    expect(await count("SELECT COUNT(*) AS n FROM attendance")).toBeGreaterThan(80);
    expect(await count("SELECT COUNT(*) AS n FROM achievements")).toBeGreaterThan(10);
    // Experience on every account equals the events that earned it.
    expect(
      await count(
        "SELECT COUNT(*) AS n FROM users WHERE xp <> (SELECT COALESCE(SUM(amount), 0) FROM xp_events WHERE user_id = users.id)",
      ),
    ).toBe(0);
    // The student groups are ready to open a class half an hour from now; the faculty pilot meets tomorrow.
    expect(
      await count(
        "SELECT COUNT(*) AS n FROM class_sessions WHERE status = 'planned' AND starts_at BETWEEN '2026-11-07T05:00' AND '2026-11-07T06:00'",
      ),
    ).toBe(2);
    expect(
      await count(
        "SELECT COUNT(*) AS n FROM class_sessions WHERE group_id = 'g-faculty' AND starts_at = '2026-11-08T10:00:00.000Z'",
      ),
    ).toBe(1);
  });

  it("resets the demo around a new time and wipes every table", async () => {
    const db = await memoryDb();
    await seedDemo(db, new Date("2026-11-07T05:00:00Z"));
    const tables = await db.all<{ name: string }>(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name <> 'schema_migrations'",
    );
    expect(tables.map((table) => table.name).sort()).toEqual([...DEMO_TABLES].sort());

    await db.run(
      "INSERT OR REPLACE INTO notes (user_id, lesson_id, body, updated_at) VALUES ('u-s1', 'm1-l1', 'x', '2026-11-07')",
    );
    await resetDemo(db, new Date("2026-11-10T05:00:00Z"));
    const count = async (sql: string) => (await db.first<{ n: number }>(sql))?.n ?? 0;
    expect(await count("SELECT COUNT(*) AS n FROM users")).toBe(20);
    expect(await count("SELECT COUNT(*) AS n FROM notes WHERE body = 'x'")).toBe(0);
    expect(
      await count(
        "SELECT COUNT(*) AS n FROM class_sessions WHERE status = 'planned' AND starts_at BETWEEN '2026-11-10T05:00' AND '2026-11-10T06:00'",
      ),
    ).toBe(2);
  });

  it("keeps the marks of Proto AI Engineering and accepts only real ones", async () => {
    const db = await memoryDb();
    const student = client(db, "d-eng");
    await call(student, api.auth.register, {
      name: "Инженер",
      email: "eng@test.kz",
      password: "secret-123",
      locale: "ru",
    });

    let state = await call(student, api.learn.state);
    for (const stepId of ["l:python", "q:python", "t:python:2", "p:launch:3"]) {
      state = await call(student, api.learn.step, { lessonId: AIE_ID, stepId, done: true });
    }
    expect(state.steps[AIE_ID]?.slice().sort()).toEqual([
      "l:python",
      "p:launch:3",
      "q:python",
      "t:python:2",
    ]);

    // Unticking an item of the product step takes it away.
    state = await call(student, api.learn.step, {
      lessonId: AIE_ID,
      stepId: "p:launch:3",
      done: false,
    });
    expect(state.steps[AIE_ID]?.slice().sort()).toEqual(["l:python", "q:python", "t:python:2"]);

    // A lesson the course lacks (also one of the earlier 15-lesson course), a task or an item past
    // the last one and other marks are refused.
    for (const stepId of ["l:nope", "l:path", "t:python:3", "p:python:4", "layer"]) {
      await failsWith(
        call(student, api.learn.step, { lessonId: AIE_ID, stepId, done: true }),
        "invalid",
      );
    }
    // The ids of the deleted four-year programme are no longer accepted.
    for (const [lessonId, stepId] of [
      ["eng.python", "l:values"],
      ["eng.profile", "track:ai"],
    ]) {
      await expect(
        call(student, api.learn.step, { lessonId, stepId, done: true }),
      ).rejects.toThrow();
    }

    // A guest's marks come along on sign-up, all 120 of them, without the invalid ones.
    const guest = client(db, "d-eng-2");
    await call(guest, api.auth.register, {
      name: "Гость",
      email: "eng-guest@test.kz",
      password: "secret-123",
      locale: "ru",
    });
    const marks = AIE_LESSONS.flatMap((id) => [
      lessonMark(id),
      quizMark(id),
      ...Array.from({ length: AIE_TASKS }, (_, i) => taskMark(id, i)),
      ...Array.from({ length: AIE_PRODUCT_ITEMS }, (_, i) => productMark(id, i)),
    ]);
    expect(marks).toHaveLength(210);
    const imported = await call(guest, api.learn.importLocal, {
      steps: { [AIE_ID]: [...marks, "l:nope"] },
    });
    expect(imported.steps[AIE_ID]?.slice().sort()).toEqual(marks.slice().sort());
  });

  it("keeps the stages of a lesson per student and accepts only real ones", async () => {
    const db = await memoryDb();
    const student = client(db, "d-stages");
    await call(student, api.auth.register, {
      name: "Студент",
      email: "stages@test.kz",
      password: "secret-123",
      locale: "ru",
    });

    await call(student, api.learn.step, { lessonId: "m1-l1", stepId: "intro", done: true });
    await call(student, api.learn.step, { lessonId: "m1-l1", stepId: "step-1", done: true });
    // Marking the same stage twice changes nothing.
    await call(student, api.learn.step, { lessonId: "m1-l1", stepId: "step-1", done: true });
    let state = await call(student, api.learn.step, {
      lessonId: "m1-l1",
      stepId: "check:0",
      done: true,
    });
    expect(state.steps["m1-l1"]?.slice().sort()).toEqual(["check:0", "intro", "step-1"]);

    state = await call(student, api.learn.step, {
      lessonId: "m1-l1",
      stepId: "intro",
      done: false,
    });
    expect(state.steps["m1-l1"]?.slice().sort()).toEqual(["check:0", "step-1"]);
    expect((await call(student, api.learn.state)).steps).toEqual(state.steps);

    // A stage the lesson does not have and the quiz (it is scored, not ticked) are refused.
    for (const [lessonId, stepId] of [
      ["m1-l1", "step-9"],
      ["m1-l1", "quiz"],
      ["m1-l1", "check:99"],
    ]) {
      await failsWith(call(student, api.learn.step, { lessonId, stepId, done: true }), "invalid");
    }

    // Marks made in the browser before signing in come along, without the invalid ones.
    const other = client(db, "d-stages-2");
    await call(other, api.auth.register, {
      name: "Гость",
      email: "guest@test.kz",
      password: "secret-123",
      locale: "ru",
    });
    const imported = await call(other, api.learn.importLocal, {
      steps: { "m1-l2": ["intro", "step-2", "nonsense"], "m9-l1": ["intro"] },
    });
    expect(imported.steps).toEqual({ "m1-l2": ["intro", "step-2"] });
    expect(state.steps["m1-l2"]).toBeUndefined();
  });

  it("keeps what a student writes in the workshop of a lesson", async () => {
    const db = await memoryDb();
    const student = client(db, "d-work");
    await call(student, api.auth.register, {
      name: "Студент",
      email: "work@test.kz",
      password: "secret-123",
      locale: "ru",
    });
    const save = (lessonId: string, fieldId: string, body: string) =>
      call(student, api.learn.saveAnswer, { lessonId, fieldId, body });

    await save("m1-l1", "1.problem-1", "Черновик");
    await save("m1-l1", "1.problem-1", "Рекрутер тратит 4 часа на вакансию");
    await save("m1-l1", "2.leader", "Беру первую");
    expect(await call(student, api.learn.answers, { lessonId: "m1-l1" })).toEqual({
      "1.problem-1": "Рекрутер тратит 4 часа на вакансию",
      "2.leader": "Беру первую",
    });
    expect(await call(student, api.learn.answers, { lessonId: "m1-l2" })).toEqual({});

    // A field of another step, an unknown field and a lesson without a workshop are refused.
    await failsWith(save("m1-l1", "2.problem-1", "x"), "invalid");
    await failsWith(save("m1-l1", "1.nothing", "x"), "invalid");
    await failsWith(save("m2-l1", "1.problem-1", "x"), "invalid");
  });
});
