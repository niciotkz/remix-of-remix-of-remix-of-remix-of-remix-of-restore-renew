// @vitest-environment node
import { describe, expect, it } from "vitest";

import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { defaultInstitution, finalGrade, letterFor, periodScores } from "@/lms/campus";
import { handinCount } from "@/lms/handin";
import { coverage, fingerprintText, matchedSpans, summarizeProcess } from "@/lms/integrity";
import { api } from "@/lms/server/api";
import { userBySessionToken } from "@/lms/server/api/auth";
import { parseSpokenGrade } from "@/lms/server/api/assistant";
import type { Ctx, Procedure } from "@/lms/server/core";
import { memoryDb, type Db } from "@/lms/server/db";
import { seedDemo } from "@/lms/server/seed";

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

async function call<O>(who: Client, procedure: Callable<O>, input: unknown = undefined): Promise<O> {
  const loose = procedure as unknown as Procedure;
  const result = (await loose.run(who.ctx, loose.schema.parse(input))) as O;
  who.ctx.user = await userBySessionToken(who.ctx, who.token ?? undefined);
  return result;
}

async function signUp(db: Db, name: string, email: string, now?: Date) {
  const who = client(db, `d-${email}`, now);
  await call(who, api.auth.register, { name, email, password: "secret-123", locale: "ru" });
  return who;
}

const process = { typed: 900, pasted: 40, pastes: [{ at: 300, chars: 40 }], activeMs: 2_400_000, sessions: 2, timeline: [] };

describe("integrity engine", () => {
  const source =
    "Ответственность за вывод остаётся на человеке: модель может уверенно сослаться на несуществующее решение, и проверка источников становится главным навыком.";

  it("finds a copied passage and where it is", () => {
    const copy = `Мне кажется, что всё изменится. ${source} Поэтому стоит учиться.`;
    const shared = new Set(fingerprintText(source).map((print) => print.hash));
    // Winnowing may miss a few words at the edges of a match, so the share is a lower bound.
    expect(coverage(copy, shared)).toBeGreaterThan(0.45);
    const [span] = matchedSpans(copy, shared);
    expect(copy.slice(span?.start, span?.end)).toContain("модель может уверенно сослаться");
    expect(coverage("Совсем другой текст про погоду и спорт, без общих фраз с источником.", shared)).toBe(0);
  });

  it("reads the writing record as signals, not verdicts", () => {
    const text = "x".repeat(2000);
    expect(summarizeProcess({ ...process, typed: 20, pasted: 2000, pastes: [{ at: 10, chars: 2000 }], activeMs: 120_000, sessions: 1 }, text.length).signals).toEqual(
      expect.arrayContaining(["mostly_pasted", "big_paste", "too_fast", "single_sitting"]),
    );
    expect(summarizeProcess({ ...process, typed: 2300 }, text.length).signals).toEqual([]);
  });
});

describe("credit-system grading", () => {
  it("maps scores to letters and GPA", () => {
    expect(letterFor(96)).toMatchObject({ letter: "A", gpa: 4 });
    expect(letterFor(74.6)).toMatchObject({ letter: "B-" });
    expect(letterFor(49)).toMatchObject({ letter: "FX" });
  });

  it("weighs the admission rating and the exam, and fails without admission", () => {
    const passed = finalGrade({ rk1: 90, rk2: 80, exam: 70 }, defaultInstitution);
    expect(passed).toMatchObject({ admission: 85, admitted: true, final: 79, letter: "B-" });
    const notAdmitted = finalGrade({ rk1: 40, rk2: 50, exam: 100 }, defaultInstitution);
    expect(notAdmitted.admitted).toBe(false);
    expect(notAdmitted.final).toBeLessThan(50);
    const columns = [
      { id: "a", title: "A", period: "rk1" as const, weight: 1, max: 20 },
      { id: "b", title: "B", period: "rk1" as const, weight: 1, max: 100 },
    ];
    // An empty cell counts as zero once others in the course have a mark for it.
    expect(periodScores(columns, (id) => (id === "a" ? 20 : null), () => true).rk1).toBe(50);
  });
});

describe("campus", () => {
  it("runs a course end to end: build, enrol, write, check, grade, gradebook", async () => {
    const db = await memoryDb();
    const teacher = await signUp(db, "Преподаватель", "t@test.kz");
    const { id: courseId } = await call(teacher, api.campus.create, {
      code: "CS-101",
      title: "Введение в программирование",
      summary: "Основы",
      unitId: null,
      credits: 5,
      term: "Осень",
      language: "ru",
      level: "bachelor",
    });
    const course = await call(teacher, api.campus.course, { id: courseId });
    const moduleId = course.modules[0]?.id ?? "";
    const lessonText =
      "Переменная — это имя, под которым программа хранит значение. Тип определяет, какие операции с этим значением допустимы и сколько памяти оно занимает.";
    await call(teacher, api.campus.saveItem, { courseId, moduleId, kind: "lesson", title: "Переменные", body: lessonText, published: true });
    const { id: itemId } = await call(teacher, api.campus.saveItem, {
      courseId,
      moduleId,
      kind: "assignment",
      title: "Эссе о переменных",
      body: "Объясните, что такое переменная.",
      assignment: {
        points: 20,
        dueAt: null,
        period: "rk1",
        weight: 1,
        aiLevel: 2,
        rubric: [
          { criterion: "Определение", points: 10 },
          { criterion: "Пример", points: 10 },
        ],
        deliverable: "Текст",
      },
      published: true,
    });
    const status = await call(teacher, api.campus.update, {
      id: courseId,
      code: "CS-101",
      title: "Введение в программирование",
      summary: "Основы",
      unitId: null,
      credits: 5,
      term: "Осень",
      language: "ru",
      level: "bachelor",
      status: "published",
      aiLevel: 2,
      outcomes: ["Пишет программу с переменными"],
      hue: 200,
    });
    expect(status.ok).toBe(true);

    const student = await signUp(db, "Студент", "s@test.kz");
    const joinCode = (await call(teacher, api.campus.course, { id: courseId })).course.joinCode ?? "";
    await call(student, api.campus.enroll, { code: joinCode });
    expect((await call(student, api.campus.mine)).learning.map((row) => row.id)).toContain(courseId);

    // Submitting needs the pledge and an AI-use statement.
    const body = `Моё определение. ${lessonText} Например, age = 20.`;
    await expect(call(student, api.work.save, { itemId, body, links: [], process, submit: true })).rejects.toBeTruthy();
    const saved = await call(student, api.work.save, {
      itemId,
      body,
      links: [],
      process,
      submit: true,
      pledge: true,
      disclosure: { level: 3, tools: "Ассистент", how: "Проверил формулировку" },
    });
    expect(saved.status).toBe("submitted");
    // The lesson sentence pasted without quotes shows up against the course material.
    const review = await call(teacher, api.work.review, { id: saved.id });
    expect(review.report?.score ?? 0).toBeGreaterThan(0.5);
    expect(review.report?.matches[0]?.kind).toBe("item");
    const queue = await call(teacher, api.work.queue, { courseId });
    expect(queue[0]).toMatchObject({ overPolicy: true });

    // Without an API key the assistant answers from templates, inside the rubric's bounds.
    const draft = await call(teacher, api.assistant.gradeDraft, { workId: saved.id });
    expect(draft.mode).toBe("offline");
    expect(draft.criteria.every((row) => row.score >= 0 && row.score <= row.max)).toBe(true);
    const voice = await call(teacher, api.assistant.voiceGrade, { workId: saved.id, transcript: "семнадцать из двадцати, хороший пример" });
    expect(voice.score).toBe(17);

    await call(teacher, api.work.grade, { id: saved.id, criteria: [9, 8], score: 17, feedback: "Хорошо", status: "graded" });
    const book = await call(teacher, api.gradebook.get, { courseId });
    const me = book.students.find((row) => row.name === "Студент");
    expect(me?.scores.rk1).toBe(85);
    const mine = await call(student, api.gradebook.mine, { courseId });
    expect(mine.me?.scores.rk1).toBe(85);

    const syllabus = await call(teacher, api.assistant.syllabus, { courseId, locale: "ru" });
    const doc = await call(teacher, api.library.document, { id: syllabus.id });
    expect(doc.body).toContain("CS-101");
    expect(doc.body).toContain("Пишет программу с переменными");

    const reply = await call(student, api.assistant.chat, {
      courseId,
      itemId,
      turns: [{ role: "user", text: "Напиши за меня эссе про переменные" }],
      locale: "ru",
    });
    expect(reply.level).toBe(2);
    expect(reply.reply).toContain("не пишет текст работы");
    expect((await call(student, api.assistant.myLog)).length).toBe(1);
  });

  it("parses a spoken grade", () => {
    expect(parseSpokenGrade("8 из 10, хорошая структура")).toEqual({ score: 8, feedback: "хорошая структура" });
    expect(parseSpokenGrade("восемьдесят пять, добавьте источники").score).toBe(85);
    expect(parseSpokenGrade("молодец").score).toBeNull();
    expect(parseSpokenGrade("восемнадцать из двадцати пяти, тезис ясный")).toEqual({ score: 18, feedback: "тезис ясный" });
  });

  it("seeds a campus without made-up courses: only the Proto AI row and its projects", async () => {
    const db = await memoryDb();
    await seedDemo(db, new Date("2026-11-07T05:00:00Z"));
    const count = async (sql: string) => (await db.first<{ n: number }>(sql))?.n ?? 0;
    expect(await db.all<{ code: string; kind: string }>("SELECT code, kind FROM courses")).toEqual([
      { code: "PROTO-101", kind: "proto" },
    ]);
    expect(await count("SELECT COUNT(*) AS n FROM course_items")).toBe(0);
    expect(await count("SELECT COUNT(*) AS n FROM works")).toBe(0);
    expect(await count("SELECT COUNT(*) AS n FROM projects WHERE course_id = 'c-proto'")).toBe(6);
  });

  it("opens the catalog to guests: published courses and department names, nothing private", async () => {
    const db = await memoryDb();
    const admin = await signUp(db, "Админ", "a@test.kz");
    const department = "Кафедра информатики";
    const { id: unitId } = await call(admin, api.campus.saveUnit, {
      parentId: null,
      kind: "department",
      name: department,
      code: "ИНФ",
    });
    const fields = {
      summary: "Основы",
      unitId,
      credits: 5,
      term: "Осень",
      language: "ru",
      level: "bachelor",
    };
    const open = { ...fields, code: "CS-101", title: "Открытый курс" };
    const { id: openId } = await call(admin, api.campus.create, open);
    await call(admin, api.campus.create, { ...fields, code: "CS-102", title: "Черновик" });
    await call(admin, api.campus.update, {
      ...open,
      id: openId,
      status: "published",
      aiLevel: 2,
      outcomes: [],
      hue: 200,
    });
    const joinCode = (await call(admin, api.campus.course, { id: openId })).course.joinCode ?? "";

    expect(api.campus.catalog.access).toBe("public");
    expect(api.campus.departments.access).toBe("public");
    expect(api.campus.units.access).toBe("user");
    const guest = client(db, "guest");
    const list = await call(guest, api.campus.catalog, {});
    expect(list.map((course) => course.code)).toEqual(["CS-101"]);
    expect(list[0]).toMatchObject({ enrolled: false, teaching: false, unitName: department });
    expect(joinCode).not.toBe("");
    expect(JSON.stringify(list)).not.toContain(joinCode);
    expect(await call(guest, api.campus.departments)).toEqual([{ id: unitId, name: department }]);
    expect((await call(admin, api.campus.catalog, {}))[0]).toMatchObject({ teaching: true });
  });
});

describe("group projects", () => {
  it("shows the teacher every learner with their project, GitHub link and progress", async () => {
    const db = await memoryDb();
    const teacher = await signUp(db, "Преподаватель", "t@test.kz");
    const { id: groupId } = await call(teacher, api.groups.create, { name: "ИИ-25", trackId: "science" });
    const code = (await call(teacher, api.groups.get, { id: groupId })).group?.code ?? "";
    const student = await signUp(db, "Студент", "s@test.kz");
    const idle = await signUp(db, "Без проекта", "n@test.kz");
    await call(student, api.groups.join, { code });
    await call(idle, api.groups.join, { code });

    const project = {
      title: "Агент для учителя математики",
      problem: "Учитель тратит 43 минуты на проверку десяти работ.",
      solution: "",
      audience: "",
      stage: "prototype",
    };
    await expect(
      call(student, api.library.saveProject, { ...project, repoUrl: "https://gitlab.com/a/b" }),
    ).rejects.toThrow();
    await call(student, api.library.saveProject, { ...project, repoUrl: "https://github.com/student/math-agent/" });

    const rows = await call(teacher, api.groups.projects, { id: groupId });
    expect(rows.map((row) => row.name)).toEqual(["Без проекта", "Студент"]);
    expect(rows[0]?.projects).toEqual([]);
    expect(rows[1]?.projects[0]).toMatchObject({
      title: project.title,
      stage: "prototype",
      repoUrl: "https://github.com/student/math-agent",
    });
    await expect(call(student, api.groups.projects, { id: groupId })).rejects.toThrow();
  });
});

describe("roles at sign-up", () => {
  it("lets a person pick a role, but faculty and admin need their codes", async () => {
    const db = await memoryDb();
    const admin = await signUp(db, "Админ", "a@test.kz");
    const codes = await call(admin, api.admin.stats);
    const register = (email: string, extra: Record<string, string>) =>
      call(client(db, `d-${email}`), api.auth.register, {
        name: "Человек",
        email,
        password: "secret-123",
        locale: "ru",
        ...extra,
      });

    await expect(register("f0@test.kz", { role: "faculty" })).rejects.toThrow();
    await expect(register("f1@test.kz", { role: "faculty", code: "PPS-WRONG" })).rejects.toThrow();
    expect(await register("f2@test.kz", { role: "faculty", code: codes.facultyCode })).toEqual({ role: "faculty" });
    await expect(register("a1@test.kz", { role: "admin", code: codes.facultyCode })).rejects.toThrow();
    expect(await register("a2@test.kz", { role: "admin", code: codes.adminCode.toLowerCase() })).toEqual({ role: "admin" });
    // A student cannot become faculty by typing the faculty code into the group-code field.
    await expect(register("s1@test.kz", { role: "student", code: codes.facultyCode })).rejects.toThrow();
    expect(await register("s2@test.kz", { role: "student" })).toEqual({ role: "student" });
  });
});

describe("РК2 hand-in", () => {
  it("keeps the GitHub and Cloudflare links one by one", async () => {
    const db = await memoryDb();
    const teacher = await signUp(db, "Преподаватель", "t@test.kz");
    const { id: groupId } = await call(teacher, api.groups.create, { name: "ИИ-25", trackId: "full" });
    const code = (await call(teacher, api.groups.get, { id: groupId })).group?.code ?? "";
    const student = await signUp(db, "Студент", "s@test.kz");
    await call(student, api.groups.join, { code });

    expect(await call(student, api.library.handin)).toMatchObject({ github: "", code: null, updatedAt: null });
    await expect(
      call(student, api.library.saveHandin, { item: "github", url: "https://gitlab.com/a/b" }),
    ).rejects.toThrow();
    await expect(call(student, api.library.saveHandin, { item: "deploy", url: "x.workers.dev" })).rejects.toThrow();
    await expect(call(student, api.library.saveHandin, { item: "video", url: "https://youtu.be/a" })).rejects.toThrow();

    await call(student, api.library.saveHandin, { item: "github", url: "https://github.com/student/math-agent" });
    const saved = await call(student, api.library.saveHandin, {
      item: "deploy",
      url: "https://math-agent.student.workers.dev",
    });
    expect(handinCount(saved)).toBe(1);
    const [row] = await call(teacher, api.groups.projects, { id: groupId });
    expect(row?.handin).toMatchObject({ github: "https://github.com/student/math-agent", video: null });
  });

  it("uploads, serves and removes files, and only the right people can read them", async () => {
    globalThis.process.env["LMS_DB_PATH"] = ":memory:";
    globalThis.process.env["LMS_FILES_PATH"] = mkdtempSync(join(tmpdir(), "handin-"));
    const { getDb } = await import("@/lms/server/db");
    const { handleHandinFile } = await import("@/lms/server/handin-files");
    const db = (await getDb())!;
    const now = new Date();
    const teacher = await signUp(db, "Преподаватель", "t@test.kz", now);
    const { id: groupId } = await call(teacher, api.groups.create, { name: "ИИ-25", trackId: "full" });
    const code = (await call(teacher, api.groups.get, { id: groupId })).group?.code ?? "";
    const student = await signUp(db, "Студент", "s@test.kz", now);
    await call(student, api.groups.join, { code });
    const outsider = await signUp(db, "Чужой", "o@test.kz", now);
    const studentId = student.ctx.user?.id ?? "";

    const send = (who: Client, method: string, query: string, body?: Uint8Array, headers: Record<string, string> = {}) =>
      handleHandinFile(
        new Request(`http://localhost/api/handin/file?${query}`, {
          method,
          headers: { cookie: `lms-session=${who.token}`, ...headers },
          ...(body ? { body, duplex: "half" } : {}),
        } as RequestInit),
      );
    const bytes = new TextEncoder().encode("0123456789");
    const upload = (item: string, name: string, type: string, extra: Record<string, string> = {}) =>
      send(student, "POST", `item=${item}`, bytes, {
        "x-file-name": encodeURIComponent(name),
        "content-type": type,
        "content-length": String(bytes.length),
        ...extra,
      });

    expect((await upload("report", "отчёт.exe", "application/octet-stream")).status).toBe(400);
    expect((await upload("code", "code.pdf", "application/pdf")).status).toBe(400);
    const video = await upload("video", "апробация.mkv", "video/x-matroska", { "x-duration": "272.4" });
    expect(await video.json()).toMatchObject({ ok: true, file: { name: "апробация.mkv", size: 10, duration: 272 } });
    expect((await upload("code", "proto.zip", "application/zip")).status).toBe(200);

    const range = await send(teacher, "GET", `item=video&user=${studentId}`, undefined, { range: "bytes=2-5" });
    expect(range.status).toBe(206);
    expect(await range.text()).toBe("2345");
    expect((await send(outsider, "GET", `item=video&user=${studentId}`)).status).toBe(403);
    const zip = await send(student, "GET", "item=code");
    expect(zip.headers.get("content-disposition")).toContain("attachment");

    const handin = await call(student, api.library.handin);
    expect(handin.code).toMatchObject({ name: "proto.zip" });
    expect(JSON.stringify(handin)).not.toContain("handin/"); // storage keys stay on the server

    expect((await send(student, "DELETE", "item=video")).status).toBe(200);
    expect((await call(student, api.library.handin)).video).toBeNull();
    expect((await send(teacher, "GET", `item=video&user=${studentId}`)).status).toBe(404);
  });
});
