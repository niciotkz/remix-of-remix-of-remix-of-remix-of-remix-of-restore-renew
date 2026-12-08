// Courses of the campus: the catalog, enrolment, the course page, and the builder faculty use to
// publish their own courses.
import { z } from "zod";

import {
  aiLevels,
  courseLevels,
  defaultAssignment,
  type AiLevel,
  type AssignmentData,
  type CourseLevel,
  type ItemKind,
} from "../../campus";
import type { ClassSession, SessionStatus } from "../../types";
import { newId, randomCode, randomToken } from "../crypto";
import {
  adminProcedure,
  audit,
  fail,
  none,
  notify,
  parseJson,
  publicProcedure,
  teacherProcedure,
  userProcedure,
  type AuthedCtx,
} from "../core";
import {
  courseAccess,
  getInstitution,
  indexText,
  requireMember,
  requireStaff,
  rosterQuery,
  type CourseRow,
} from "../campus-core";
import { computeGradebook, syncItemColumn } from "../gradebook-core";
import { itemData, workView, type WorkRow } from "./work";
import { locales } from "@/lib/locale";

const id = z.string().max(40);

const courseFields = {
  code: z.string().trim().min(2).max(20),
  title: z.string().trim().min(3).max(140),
  summary: z.string().trim().max(2000),
  unitId: z.string().max(40).nullable(),
  credits: z.number().int().min(1).max(30),
  term: z.string().trim().max(40),
  language: z.enum(locales),
  level: z
    .string()
    .refine((value): value is CourseLevel => courseLevels.includes(value as CourseLevel)),
};

const aiLevel = z
  .number()
  .int()
  .refine((value): value is AiLevel => aiLevels.includes(value as AiLevel));

const assignmentSchema = z.object({
  points: z.number().int().min(1).max(1000),
  dueAt: z.string().max(40).nullable(),
  period: z.enum(["rk1", "rk2", "exam"]),
  weight: z.number().min(0).max(100),
  aiLevel,
  rubric: z
    .array(
      z.object({
        criterion: z.string().trim().min(1).max(300),
        points: z.number().int().min(0).max(1000),
        hint: z.string().max(500).optional(),
      }),
    )
    .max(20),
  deliverable: z.string().trim().max(2000),
});

type ItemRow = {
  id: string;
  course_id: string;
  module_id: string;
  position: number;
  kind: ItemKind;
  title: string;
  body: string;
  data: string;
  published: number;
};

function courseCard(
  row: CourseRow & {
    unit_name: string | null;
    owner_name: string;
    owner_hue: number;
    items?: number;
    students?: number;
  },
) {
  return {
    id: row.id,
    code: row.code,
    title: row.title,
    summary: row.summary,
    unitId: row.unit_id,
    unitName: row.unit_name,
    credits: row.credits,
    term: row.term,
    language: row.language,
    level: row.level as CourseLevel,
    status: row.status,
    kind: row.kind,
    hue: row.hue,
    aiLevel: row.ai_level as AiLevel,
    ownerName: row.owner_name,
    ownerHue: row.owner_hue,
    items: row.items ?? 0,
    students: row.students ?? 0,
  };
}

const CARD_SELECT = `SELECT courses.*, org_units.name AS unit_name, users.name AS owner_name, users.hue AS owner_hue,
  (SELECT COUNT(*) FROM course_items WHERE course_items.course_id = courses.id AND course_items.published = 1) AS items,
  (SELECT COUNT(*) FROM (SELECT user_id FROM enrollments WHERE enrollments.course_id = courses.id
     UNION SELECT memberships.user_id FROM course_groups JOIN memberships ON memberships.group_id = course_groups.group_id
     WHERE course_groups.course_id = courses.id)) AS students
  FROM courses JOIN users ON users.id = courses.owner_id LEFT JOIN org_units ON org_units.id = courses.unit_id`;

type CardRow = CourseRow & {
  unit_name: string | null;
  owner_name: string;
  owner_hue: number;
  items: number;
  students: number;
};

async function myCourseIds(ctx: AuthedCtx) {
  const rows = await ctx.db.all<{ course_id: string }>(
    `SELECT course_id FROM enrollments WHERE user_id = ?
     UNION SELECT course_groups.course_id FROM course_groups JOIN memberships ON memberships.group_id = course_groups.group_id
     WHERE memberships.user_id = ?`,
    ctx.user.id,
    ctx.user.id,
  );
  return new Set(rows.map((row) => row.course_id));
}

async function teachingIds(ctx: AuthedCtx) {
  const rows = await ctx.db.all<{ course_id: string }>(
    "SELECT course_id FROM course_staff WHERE user_id = ?",
    ctx.user.id,
  );
  return new Set(rows.map((row) => row.course_id));
}

async function itemRow(ctx: AuthedCtx, itemId: string) {
  const row = await ctx.db.first<ItemRow>("SELECT * FROM course_items WHERE id = ?", itemId);
  if (!row) fail("not_found");
  return row as ItemRow;
}

async function progressFor(ctx: AuthedCtx, courseId: string, userId: string) {
  const items = await ctx.db.all<{ id: string; kind: ItemKind }>(
    "SELECT id, kind FROM course_items WHERE course_id = ? AND published = 1 AND kind IN ('lesson', 'assignment')",
    courseId,
  );
  const done = new Set(
    (
      await ctx.db.all<{ item_id: string }>(
        `SELECT item_id FROM item_progress WHERE user_id = ? AND item_id IN (SELECT id FROM course_items WHERE course_id = ?)
         UNION SELECT item_id FROM works WHERE user_id = ? AND course_id = ? AND status IN ('submitted', 'graded')`,
        userId,
        courseId,
        userId,
        courseId,
      )
    ).map((row) => row.item_id),
  );
  return {
    done: items.filter((item) => done.has(item.id)).length,
    total: items.length,
    doneIds: done,
  };
}

function sessionView(row: {
  id: string;
  group_id: string;
  group_name: string;
  lesson_id: string;
  starts_at: string;
  due_at: string | null;
  status: SessionStatus;
  late_after_min: number;
  opened_at: string | null;
  closed_at: string | null;
  course_id: string | null;
  topic: string;
}): ClassSession {
  return {
    id: row.id,
    groupId: row.group_id,
    groupName: row.group_name,
    lessonId: row.lesson_id,
    startsAt: row.starts_at,
    dueAt: row.due_at,
    status: row.status,
    lateAfterMin: row.late_after_min,
    openedAt: row.opened_at,
    closedAt: row.closed_at,
    courseId: row.course_id,
    topic: row.topic,
  };
}

export const campusApi = {
  institution: publicProcedure(none, async (ctx) => getInstitution(ctx.db)),

  saveInstitution: adminProcedure(
    z.object({
      type: z.enum(["university", "college"]),
      name: z.string().trim().min(2).max(120),
      shortName: z.string().trim().min(1).max(40),
      admissionWeight: z.number().min(0.3).max(0.9),
      admissionMin: z.number().int().min(0).max(100),
      examMin: z.number().int().min(0).max(100),
    }),
    async (ctx, input) => {
      await ctx.db.run(
        "INSERT INTO settings (key, value) VALUES ('institution', ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value",
        JSON.stringify(input),
      );
      await audit(ctx, "institution.update", "", { type: input.type });
      return input;
    },
  ),

  units: userProcedure(none, async (ctx) =>
    (
      await ctx.db.all<{
        id: string;
        parent_id: string | null;
        kind: "faculty" | "department" | "program";
        name: string;
        code: string;
        courses: number;
        people: number;
      }>(
        `SELECT org_units.*, (SELECT COUNT(*) FROM courses WHERE courses.unit_id = org_units.id) AS courses,
           (SELECT COUNT(*) FROM users WHERE users.unit_id = org_units.id) AS people
         FROM org_units ORDER BY kind, name`,
      )
    ).map((row) => ({
      id: row.id,
      parentId: row.parent_id,
      kind: row.kind,
      name: row.name,
      code: row.code,
      courses: row.courses,
      people: row.people,
    })),
  ),

  // The departments for the catalog's filter, open to everyone like the catalog: names only, while
  // `units` with its head counts stays behind sign-in.
  departments: publicProcedure(none, async (ctx) =>
    (
      await ctx.db.all<{ id: string; name: string }>(
        "SELECT id, name FROM org_units WHERE kind = 'department' ORDER BY name",
      )
    ).map((row) => ({ id: row.id, name: row.name })),
  ),

  saveUnit: adminProcedure(
    z.object({
      id: id.optional(),
      parentId: id.nullable(),
      kind: z.enum(["faculty", "department", "program"]),
      name: z.string().trim().min(2).max(160),
      code: z.string().trim().max(20),
    }),
    async (ctx, input) => {
      if (input.id) {
        await ctx.db.run(
          "UPDATE org_units SET parent_id = ?, kind = ?, name = ?, code = ? WHERE id = ?",
          input.parentId,
          input.kind,
          input.name,
          input.code,
          input.id,
        );
        return { id: input.id };
      }
      const unitId = newId();
      await ctx.db.run(
        "INSERT INTO org_units (id, parent_id, kind, name, code, created_at) VALUES (?, ?, ?, ?, ?, ?)",
        unitId,
        input.parentId,
        input.kind,
        input.name,
        input.code,
        ctx.iso,
      );
      return { id: unitId };
    },
  ),

  removeUnit: adminProcedure(z.object({ id }), async (ctx, input) => {
    await ctx.db.run("DELETE FROM org_units WHERE id = ?", input.id);
    return { ok: true };
  }),

  // The catalog is open to everyone, like the sidebar link to it: a guest sees the published
  // courses (the card carries no join code) and signs in to enrol.
  catalog: publicProcedure(
    z
      .object({
        q: z.string().max(80).optional(),
        unitId: id.optional(),
        level: z.string().max(20).optional(),
      })
      .optional(),
    async (ctx, input) => {
      const rows = await ctx.db.all<CardRow>(
        `${CARD_SELECT} WHERE courses.status = 'published' ORDER BY courses.kind = 'proto' DESC, courses.title`,
      );
      const authed = ctx.user ? { ...ctx, user: ctx.user } : null;
      const mine = authed ? await myCourseIds(authed) : new Set<string>();
      const teaching = authed ? await teachingIds(authed) : new Set<string>();
      const q = input?.q?.trim().toLowerCase();
      return rows
        .filter((row) => !input?.unitId || row.unit_id === input.unitId)
        .filter((row) => !input?.level || row.level === input.level)
        .filter(
          (row) =>
            !q ||
            `${row.code} ${row.title} ${row.summary} ${row.owner_name}`.toLowerCase().includes(q),
        )
        .map((row) => ({
          ...courseCard(row),
          enrolled: mine.has(row.id),
          teaching: teaching.has(row.id),
        }));
    },
  ),

  // The student's courses with progress and current grade, and the courses the user teaches.
  mine: userProcedure(none, async (ctx) => {
    const mine = await myCourseIds(ctx);
    const teaching = await teachingIds(ctx);
    const institution = await getInstitution(ctx.db);
    const rows = await ctx.db.all<CardRow>(`${CARD_SELECT} ORDER BY courses.title`);
    const learning = [];
    for (const row of rows.filter(
      (course) => mine.has(course.id) && course.status !== "archived",
    )) {
      const progress = row.kind === "native" ? await progressFor(ctx, row.id, ctx.user.id) : null;
      const book =
        row.kind === "native"
          ? await computeGradebook(ctx.db, row.id, institution, ctx.user.id)
          : null;
      const me = book?.students[0];
      learning.push({
        ...courseCard(row),
        done: progress?.done ?? 0,
        total: progress?.total ?? 0,
        admission: me?.final.admission ?? null,
        letter: me?.final.letter ?? null,
      });
    }
    return {
      learning,
      teaching: rows
        .filter((course) => teaching.has(course.id))
        .map((course) => courseCard(course)),
    };
  }),

  enroll: userProcedure(
    z.object({ courseId: id.optional(), code: z.string().trim().toUpperCase().max(20).optional() }),
    async (ctx, input) => {
      const course = input.code
        ? await ctx.db.first<CourseRow>("SELECT * FROM courses WHERE join_code = ?", input.code)
        : await ctx.db.first<CourseRow>("SELECT * FROM courses WHERE id = ?", input.courseId ?? "");
      if (!course) fail(input.code ? "invalid_code" : "not_found");
      const found = course as CourseRow;
      if (found.status !== "published") fail("forbidden");
      if (found.kind === "proto") fail("conflict");
      await ctx.db.run(
        "INSERT OR IGNORE INTO enrollments (course_id, user_id, enrolled_at) VALUES (?, ?, ?)",
        found.id,
        ctx.user.id,
        ctx.iso,
      );
      await notify(
        ctx,
        found.owner_id,
        "course_joined",
        { name: ctx.user.name, title: found.title },
        `/teach/courses/${found.id}`,
      );
      return { id: found.id };
    },
  ),

  leave: userProcedure(z.object({ courseId: id }), async (ctx, input) => {
    await ctx.db.run(
      "DELETE FROM enrollments WHERE course_id = ? AND user_id = ?",
      input.courseId,
      ctx.user.id,
    );
    return { ok: true };
  }),

  course: userProcedure(z.object({ id }), async (ctx, input) => {
    const access = await courseAccess(ctx, input.id);
    const course = access.course;
    // Published courses are open to look at; the work inside needs enrolment.
    if (!access.staff && !access.student && course.status !== "published") fail("forbidden");
    const unit = course.unit_id
      ? await ctx.db.first<{ name: string }>(
          "SELECT name FROM org_units WHERE id = ?",
          course.unit_id,
        )
      : null;
    const teachers = (
      await ctx.db.all<{ id: string; name: string; hue: number; title: string; role: string }>(
        `SELECT users.id, users.name, users.hue, users.title, course_staff.role FROM course_staff
         JOIN users ON users.id = course_staff.user_id WHERE course_id = ? ORDER BY course_staff.role = 'owner' DESC, users.name`,
        input.id,
      )
    ).map((row) => ({ ...row }));
    const modules = await ctx.db.all<{
      id: string;
      title: string;
      summary: string;
      week_from: number | null;
      week_to: number | null;
      position: number;
    }>(
      "SELECT id, title, summary, week_from, week_to, position FROM course_modules WHERE course_id = ? ORDER BY position, title",
      input.id,
    );
    const items = await ctx.db.all<ItemRow>(
      `SELECT * FROM course_items WHERE course_id = ? ${access.staff ? "" : "AND published = 1"} ORDER BY position, title`,
      input.id,
    );
    const progress = access.student ? await progressFor(ctx, input.id, ctx.user.id) : null;
    const works = access.student
      ? await ctx.db.all<WorkRow>(
          "SELECT * FROM works WHERE course_id = ? AND user_id = ?",
          input.id,
          ctx.user.id,
        )
      : [];
    const workByItem = new Map(works.map((work) => [work.item_id, work]));
    const groups = await ctx.db.all<{ id: string; name: string }>(
      "SELECT groups.id, groups.name FROM course_groups JOIN groups ON groups.id = course_groups.group_id WHERE course_id = ? ORDER BY groups.name",
      input.id,
    );
    return {
      course: {
        ...courseCard({
          ...course,
          unit_name: unit?.name ?? null,
          owner_name: teachers[0]?.name ?? "",
          owner_hue: teachers[0]?.hue ?? 220,
        }),
        joinCode: access.staff ? course.join_code : null,
        outcomes: parseJson<string[]>(course.outcomes, []),
      },
      role: access.staff
        ? ("staff" as const)
        : access.student
          ? ("student" as const)
          : ("guest" as const),
      teachers,
      groups,
      modules: modules.map((module) => ({
        id: module.id,
        title: module.title,
        summary: module.summary,
        weekFrom: module.week_from,
        weekTo: module.week_to,
        items: items
          .filter((item) => item.module_id === module.id)
          .map((item) => {
            const data = item.kind === "assignment" ? itemData(item.data) : null;
            const work = workByItem.get(item.id);
            return {
              id: item.id,
              kind: item.kind,
              title: item.title,
              published: item.published === 1,
              dueAt: data?.dueAt ?? null,
              points: data?.points ?? null,
              aiLevel: data?.aiLevel ?? null,
              done: progress?.doneIds.has(item.id) ?? false,
              work: work
                ? { status: work.status, score: work.score, maxScore: work.max_score }
                : null,
            };
          }),
      })),
      progress: progress ? { done: progress.done, total: progress.total } : null,
    };
  }),

  item: userProcedure(z.object({ id }), async (ctx, input) => {
    const item = await itemRow(ctx, input.id);
    const access = await requireMember(ctx, item.course_id);
    if (!access.staff && item.published !== 1) fail("not_found");
    const siblings = await ctx.db.all<{ id: string; module_id: string }>(
      `SELECT course_items.id, course_items.module_id FROM course_items JOIN course_modules ON course_modules.id = course_items.module_id
       WHERE course_items.course_id = ? ${access.staff ? "" : "AND course_items.published = 1"}
       ORDER BY course_modules.position, course_items.position, course_items.title`,
      item.course_id,
    );
    const index = siblings.findIndex((sibling) => sibling.id === item.id);
    const module = await ctx.db.first<{ title: string }>(
      "SELECT title FROM course_modules WHERE id = ?",
      item.module_id,
    );
    const done = Boolean(
      await ctx.db.first(
        "SELECT 1 AS ok FROM item_progress WHERE item_id = ? AND user_id = ?",
        item.id,
        ctx.user.id,
      ),
    );
    const work = access.student
      ? await ctx.db.first<WorkRow>(
          "SELECT * FROM works WHERE item_id = ? AND user_id = ?",
          item.id,
          ctx.user.id,
        )
      : null;
    return {
      item: {
        id: item.id,
        courseId: item.course_id,
        moduleId: item.module_id,
        kind: item.kind,
        title: item.title,
        body: item.body,
        data: item.kind === "assignment" ? itemData(item.data) : null,
        url: item.kind === "link" ? (parseJson<{ url?: string }>(item.data, {}).url ?? null) : null,
        published: item.published === 1,
      },
      course: {
        id: access.course.id,
        code: access.course.code,
        title: access.course.title,
        hue: access.course.hue,
        aiLevel: access.course.ai_level as AiLevel,
      },
      moduleTitle: module?.title ?? "",
      role: access.staff ? ("staff" as const) : ("student" as const),
      done,
      work: work ? workView(work) : null,
      prevId: index > 0 ? (siblings[index - 1]?.id ?? null) : null,
      nextId: index >= 0 && index < siblings.length - 1 ? (siblings[index + 1]?.id ?? null) : null,
    };
  }),

  complete: userProcedure(z.object({ itemId: id, done: z.boolean() }), async (ctx, input) => {
    const item = await itemRow(ctx, input.itemId);
    await requireMember(ctx, item.course_id);
    if (input.done) {
      await ctx.db.run(
        "INSERT OR IGNORE INTO item_progress (item_id, user_id, completed_at) VALUES (?, ?, ?)",
        item.id,
        ctx.user.id,
        ctx.iso,
      );
    } else {
      await ctx.db.run(
        "DELETE FROM item_progress WHERE item_id = ? AND user_id = ?",
        item.id,
        ctx.user.id,
      );
    }
    return { ok: true };
  }),

  create: teacherProcedure(z.object(courseFields), async (ctx, input) => {
    const courseId = newId();
    await ctx.db.batch([
      {
        sql: `INSERT INTO courses (id, code, title, summary, unit_id, owner_id, credits, term, language, level, status, kind, hue, join_code,
                ai_level, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft', 'native', ?, ?, 2, ?, ?)`,
        params: [
          courseId,
          input.code,
          input.title,
          input.summary,
          input.unitId,
          ctx.user.id,
          input.credits,
          input.term,
          input.language,
          input.level,
          Math.floor(Math.random() * 360),
          randomCode(6),
          ctx.iso,
          ctx.iso,
        ],
      },
      {
        sql: "INSERT INTO course_staff (course_id, user_id, role) VALUES (?, ?, 'owner')",
        params: [courseId, ctx.user.id],
      },
      {
        sql: "INSERT INTO course_modules (id, course_id, position, title, summary, week_from, week_to) VALUES (?, ?, 0, ?, '', 1, 7)",
        params: [newId(), courseId, "Модуль 1"],
      },
      {
        sql: "INSERT INTO grade_columns (id, course_id, title, period, weight, max, position) VALUES (?, ?, 'Экзамен', 'exam', 1, 100, 0)",
        params: [newId(), courseId],
      },
    ]);
    await audit(ctx, "course.create", courseId, { code: input.code });
    return { id: courseId };
  }),

  update: teacherProcedure(
    z.object({
      id,
      ...courseFields,
      status: z.enum(["draft", "published", "archived"]),
      aiLevel,
      outcomes: z.array(z.string().trim().min(1).max(400)).max(12),
      hue: z.number().int().min(0).max(359),
    }),
    async (ctx, input) => {
      await requireStaff(ctx, input.id);
      await ctx.db.run(
        `UPDATE courses SET code = ?, title = ?, summary = ?, unit_id = ?, credits = ?, term = ?, language = ?, level = ?, status = ?,
           ai_level = ?, outcomes = ?, hue = ?, updated_at = ? WHERE id = ?`,
        input.code,
        input.title,
        input.summary,
        input.unitId,
        input.credits,
        input.term,
        input.language,
        input.level,
        input.status,
        input.aiLevel,
        JSON.stringify(input.outcomes),
        input.hue,
        ctx.iso,
        input.id,
      );
      return { ok: true };
    },
  ),

  newJoinCode: teacherProcedure(z.object({ id }), async (ctx, input) => {
    await requireStaff(ctx, input.id);
    const code = randomCode(6);
    await ctx.db.run("UPDATE courses SET join_code = ? WHERE id = ?", code, input.id);
    return { code };
  }),

  saveModule: teacherProcedure(
    z.object({
      id: id.optional(),
      courseId: id,
      title: z.string().trim().min(1).max(160),
      summary: z.string().trim().max(1000),
      weekFrom: z.number().int().min(1).max(30).nullable(),
      weekTo: z.number().int().min(1).max(30).nullable(),
    }),
    async (ctx, input) => {
      await requireStaff(ctx, input.courseId);
      if (input.id) {
        await ctx.db.run(
          "UPDATE course_modules SET title = ?, summary = ?, week_from = ?, week_to = ? WHERE id = ? AND course_id = ?",
          input.title,
          input.summary,
          input.weekFrom,
          input.weekTo,
          input.id,
          input.courseId,
        );
        return { id: input.id };
      }
      const position =
        (
          await ctx.db.first<{ n: number }>(
            "SELECT COUNT(*) AS n FROM course_modules WHERE course_id = ?",
            input.courseId,
          )
        )?.n ?? 0;
      const moduleId = newId();
      await ctx.db.run(
        "INSERT INTO course_modules (id, course_id, position, title, summary, week_from, week_to) VALUES (?, ?, ?, ?, ?, ?, ?)",
        moduleId,
        input.courseId,
        position,
        input.title,
        input.summary,
        input.weekFrom,
        input.weekTo,
      );
      return { id: moduleId };
    },
  ),

  removeModule: teacherProcedure(z.object({ id, courseId: id }), async (ctx, input) => {
    await requireStaff(ctx, input.courseId);
    await ctx.db.run(
      "DELETE FROM course_modules WHERE id = ? AND course_id = ?",
      input.id,
      input.courseId,
    );
    return { ok: true };
  }),

  saveItem: teacherProcedure(
    z.object({
      id: id.optional(),
      courseId: id,
      moduleId: id,
      kind: z.enum(["lesson", "assignment", "quiz", "link"]),
      title: z.string().trim().min(1).max(200),
      body: z.string().max(60_000),
      assignment: assignmentSchema.optional(),
      url: z.string().trim().url().max(500).optional(),
      published: z.boolean(),
    }),
    async (ctx, input) => {
      await requireStaff(ctx, input.courseId);
      const data: AssignmentData | { url?: string | undefined } =
        input.kind === "assignment"
          ? { ...defaultAssignment, ...input.assignment }
          : input.kind === "link"
            ? { url: input.url }
            : {};
      let itemId = input.id;
      if (itemId) {
        await ctx.db.run(
          "UPDATE course_items SET module_id = ?, kind = ?, title = ?, body = ?, data = ?, published = ?, updated_at = ? WHERE id = ? AND course_id = ?",
          input.moduleId,
          input.kind,
          input.title,
          input.body,
          JSON.stringify(data),
          input.published ? 1 : 0,
          ctx.iso,
          itemId,
          input.courseId,
        );
      } else {
        itemId = newId();
        const position =
          (
            await ctx.db.first<{ n: number }>(
              "SELECT COUNT(*) AS n FROM course_items WHERE module_id = ?",
              input.moduleId,
            )
          )?.n ?? 0;
        await ctx.db.run(
          "INSERT INTO course_items (id, course_id, module_id, position, kind, title, body, data, published, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
          itemId,
          input.courseId,
          input.moduleId,
          position,
          input.kind,
          input.title,
          input.body,
          JSON.stringify(data),
          input.published ? 1 : 0,
          ctx.iso,
          ctx.iso,
        );
      }
      if (input.kind === "assignment") {
        const assignment = data as AssignmentData;
        await syncItemColumn(
          ctx.db,
          {
            id: itemId,
            courseId: input.courseId,
            title: input.title,
            period: assignment.period,
            weight: assignment.weight,
            points: assignment.points,
          },
          newId,
        );
      } else {
        await ctx.db.run("DELETE FROM grade_columns WHERE item_id = ?", itemId);
      }
      // Course materials are part of the corpus, so copying them into an answer is visible.
      if (input.kind === "lesson" && input.body.trim())
        await indexText(ctx.db, `item:${itemId}`, input.body);
      if (input.published && !input.id) {
        const roster = rosterQuery(input.courseId);
        const students = await ctx.db.all<{ id: string }>(roster.sql, ...roster.params);
        for (const student of students.slice(0, 200)) {
          await notify(
            ctx,
            student.id,
            "item_published",
            { title: input.title },
            `/c/${input.courseId}/i/${itemId}`,
          );
        }
      }
      return { id: itemId };
    },
  ),

  removeItem: teacherProcedure(z.object({ id, courseId: id }), async (ctx, input) => {
    await requireStaff(ctx, input.courseId);
    await ctx.db.batch([
      { sql: "DELETE FROM fingerprints WHERE source = ?", params: [`item:${input.id}`] },
      {
        sql: "DELETE FROM course_items WHERE id = ? AND course_id = ?",
        params: [input.id, input.courseId],
      },
    ]);
    return { ok: true };
  }),

  move: teacherProcedure(
    z.object({
      courseId: id,
      kind: z.enum(["module", "item"]),
      id,
      direction: z.enum(["up", "down"]),
    }),
    async (ctx, input) => {
      await requireStaff(ctx, input.courseId);
      const table = input.kind === "module" ? "course_modules" : "course_items";
      const parent =
        input.kind === "module"
          ? { column: "course_id", value: input.courseId }
          : {
              column: "module_id",
              value:
                (
                  await ctx.db.first<{ module_id: string }>(
                    "SELECT module_id FROM course_items WHERE id = ?",
                    input.id,
                  )
                )?.module_id ?? "",
            };
      const rows = await ctx.db.all<{ id: string }>(
        `SELECT id FROM ${table} WHERE ${parent.column} = ? ORDER BY position, title`,
        parent.value,
      );
      const index = rows.findIndex((row) => row.id === input.id);
      const target = input.direction === "up" ? index - 1 : index + 1;
      if (index < 0 || target < 0 || target >= rows.length) return { ok: true };
      const order = rows.map((row) => row.id);
      [order[index], order[target]] = [order[target]!, order[index]!];
      await ctx.db.batch(
        order.map((rowId, position) => ({
          sql: `UPDATE ${table} SET position = ? WHERE id = ?`,
          params: [position, rowId],
        })),
      );
      return { ok: true };
    },
  ),

  groups: teacherProcedure(z.object({ courseId: id }), async (ctx, input) => {
    await requireStaff(ctx, input.courseId);
    const all = await ctx.db.all<{ id: string; name: string; members: number; linked: number }>(
      `SELECT groups.id, groups.name, (SELECT COUNT(*) FROM memberships WHERE memberships.group_id = groups.id) AS members,
         EXISTS (SELECT 1 FROM course_groups WHERE course_groups.group_id = groups.id AND course_groups.course_id = ?) AS linked
       FROM groups WHERE groups.archived = 0 ORDER BY groups.name`,
      input.courseId,
    );
    return all.map((row) => ({
      id: row.id,
      name: row.name,
      members: row.members,
      linked: row.linked === 1,
    }));
  }),

  linkGroup: teacherProcedure(
    z.object({ courseId: id, groupId: id, linked: z.boolean() }),
    async (ctx, input) => {
      await requireStaff(ctx, input.courseId);
      if (input.linked) {
        await ctx.db.run(
          "INSERT OR IGNORE INTO course_groups (course_id, group_id) VALUES (?, ?)",
          input.courseId,
          input.groupId,
        );
      } else {
        await ctx.db.run(
          "DELETE FROM course_groups WHERE course_id = ? AND group_id = ?",
          input.courseId,
          input.groupId,
        );
      }
      return { ok: true };
    },
  ),

  roster: teacherProcedure(z.object({ courseId: id }), async (ctx, input) => {
    await requireStaff(ctx, input.courseId);
    const roster = rosterQuery(input.courseId);
    const people = await ctx.db.all<{ id: string; name: string; hue: number; email: string }>(
      roster.sql,
      ...roster.params,
    );
    const result = [];
    for (const person of people) {
      const progress = await progressFor(ctx, input.courseId, person.id);
      result.push({ ...person, done: progress.done, total: progress.total });
    }
    return result;
  }),

  sessions: userProcedure(z.object({ courseId: id }), async (ctx, input) => {
    await requireMember(ctx, input.courseId);
    const rows = await ctx.db.all<Parameters<typeof sessionView>[0]>(
      `SELECT class_sessions.*, groups.name AS group_name FROM class_sessions JOIN groups ON groups.id = class_sessions.group_id
       WHERE class_sessions.course_id = ? ORDER BY class_sessions.starts_at`,
      input.courseId,
    );
    return rows.map(sessionView);
  }),

  addSession: teacherProcedure(
    z.object({
      courseId: id,
      groupId: id,
      topic: z.string().trim().min(1).max(200),
      startsAt: z.string().datetime(),
    }),
    async (ctx, input) => {
      await requireStaff(ctx, input.courseId);
      const sessionId = newId();
      await ctx.db.run(
        `INSERT INTO class_sessions (id, group_id, lesson_id, starts_at, secret, created_by, course_id, topic) VALUES (?, ?, '', ?, ?, ?, ?, ?)`,
        sessionId,
        input.groupId,
        input.startsAt,
        randomToken(24),
        ctx.user.id,
        input.courseId,
        input.topic,
      );
      return { id: sessionId };
    },
  ),

  // A teacher's view of how the course is going.
  stats: teacherProcedure(z.object({ courseId: id }), async (ctx, input) => {
    await requireStaff(ctx, input.courseId);
    const institution = await getInstitution(ctx.db);
    const book = await computeGradebook(ctx.db, input.courseId, institution);
    const letters: Record<string, number> = {};
    for (const student of book.students) {
      if (student.final.letter)
        letters[student.final.letter] = (letters[student.final.letter] ?? 0) + 1;
    }
    const pending =
      (
        await ctx.db.first<{ n: number }>(
          "SELECT COUNT(*) AS n FROM works WHERE course_id = ? AND status = 'submitted'",
          input.courseId,
        )
      )?.n ?? 0;
    const flagged =
      (
        await ctx.db.first<{ n: number }>(
          "SELECT COUNT(*) AS n FROM works WHERE course_id = ? AND similarity >= 0.25",
          input.courseId,
        )
      )?.n ?? 0;
    const aiUse = await ctx.db.all<{ tool: string; n: number }>(
      "SELECT tool, COUNT(*) AS n FROM ai_logs WHERE course_id = ? GROUP BY tool ORDER BY n DESC",
      input.courseId,
    );
    const admissions = book.students
      .map((student) => student.final.admission)
      .filter((value): value is number => value !== null);
    return {
      students: book.students.length,
      pending,
      flagged,
      letters,
      averageAdmission: admissions.length
        ? Math.round((admissions.reduce((a, b) => a + b, 0) / admissions.length) * 10) / 10
        : null,
      atRisk: book.students
        // Below the admission threshold so far, including a rating that is still provisional.
        .filter(
          (student) =>
            student.final.admission !== null && student.final.admission < institution.admissionMin,
        )
        .map((student) => ({
          id: student.id,
          name: student.name,
          hue: student.hue,
          admission: student.final.admission,
        })),
      aiUse,
    };
  }),
};
