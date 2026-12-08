// The user's saved documents (syllabi, grant drafts, articles, applications) and the registry of
// student projects with their novelty check.
import { z } from "zod";

import { emptyHandin, handinLinks, handinUrlOk, type Handin } from "../../handin";
import { parseStoredMeta, publicMeta } from "../handin-files";
import { opportunities } from "../../opportunities";
import { newId } from "../crypto";
import { fail, none, parseJson, userProcedure, type Ctx } from "../core";
import type { Db } from "../db";
import { indexText } from "../campus-core";

const id = z.string().max(40);

type HandinRow = {
  user_id: string;
  github: string;
  deploy: string;
  code_file: string;
  slides_file: string;
  video_file: string;
  report_file: string;
  updated_at: string;
};

const toHandin = (row: HandinRow | null | undefined): Handin =>
  row
    ? {
        github: row.github,
        deploy: row.deploy,
        code: publicMeta(parseStoredMeta(row.code_file)),
        slides: publicMeta(parseStoredMeta(row.slides_file)),
        video: publicMeta(parseStoredMeta(row.video_file)),
        report: publicMeta(parseStoredMeta(row.report_file)),
        updatedAt: row.updated_at,
      }
    : { ...emptyHandin };

export async function handinsOf(db: Db, userIds: string[]) {
  const result = new Map<string, Handin>();
  if (userIds.length === 0) return result;
  const rows = await db.all<HandinRow>(
    `SELECT * FROM handins WHERE user_id IN (${userIds.map(() => "?").join(", ")})`,
    ...userIds,
  );
  for (const row of rows) result.set(row.user_id, toHandin(row));
  return result;
}

export type DocumentKind = "syllabus" | "grant" | "article" | "application" | "feedback" | "note";

export async function saveDocument(
  ctx: Ctx,
  doc: {
    ownerId: string;
    kind: DocumentKind;
    title: string;
    body: string;
    courseId?: string | null;
    meta?: Record<string, unknown>;
  },
) {
  // A regenerated syllabus becomes a new version of the same document title, so history stays.
  const previous = await ctx.db.first<{ version: number }>(
    "SELECT MAX(version) AS version FROM documents WHERE owner_id = ? AND kind = ? AND title = ?",
    doc.ownerId,
    doc.kind,
    doc.title,
  );
  const docId = newId();
  await ctx.db.run(
    "INSERT INTO documents (id, owner_id, course_id, kind, title, body, meta, version, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    docId,
    doc.ownerId,
    doc.courseId ?? null,
    doc.kind,
    doc.title,
    doc.body,
    JSON.stringify(doc.meta ?? {}),
    (previous?.version ?? 0) + 1,
    ctx.iso,
    ctx.iso,
  );
  return docId;
}

type DocRow = {
  id: string;
  course_id: string | null;
  kind: DocumentKind;
  title: string;
  body: string;
  meta: string;
  version: number;
  created_at: string;
  updated_at: string;
};

const docView = (row: DocRow) => ({
  id: row.id,
  courseId: row.course_id,
  kind: row.kind,
  title: row.title,
  body: row.body,
  meta: parseJson<Record<string, unknown>>(row.meta, {}),
  version: row.version,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export type ProjectRow = {
  id: string;
  owner_id: string;
  course_id: string | null;
  title: string;
  problem: string;
  solution: string;
  audience: string;
  stage: string;
  novelty: number | null;
  novelty_report: string | null;
  repo_url: string;
  created_at: string;
  updated_at: string;
};

// A public GitHub repository address: https://github.com/owner/name, nothing else.
export const repoUrl = z
  .string()
  .trim()
  .max(200)
  .regex(/^(https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?)?$/)
  .transform((value) => value.replace(/\/$/, ""));

export const projectText = (row: Pick<ProjectRow, "title" | "problem" | "solution" | "audience">) =>
  `${row.title}\n${row.problem}\n${row.solution}\n${row.audience}`;

export const libraryApi = {
  opportunities: userProcedure(none, async () => opportunities),

  documents: userProcedure(none, async (ctx) =>
    (
      await ctx.db.all<DocRow>(
        "SELECT * FROM documents WHERE owner_id = ? ORDER BY updated_at DESC LIMIT 200",
        ctx.user.id,
      )
    ).map((row) => ({ ...docView(row), body: row.body.slice(0, 280) })),
  ),

  document: userProcedure(z.object({ id }), async (ctx, input) => {
    const row = await ctx.db.first<DocRow & { owner_id: string }>(
      "SELECT * FROM documents WHERE id = ?",
      input.id,
    );
    if (!row || row.owner_id !== ctx.user.id) fail("not_found");
    const doc = row as DocRow;
    const versions = await ctx.db.all<{ id: string; version: number; updated_at: string }>(
      "SELECT id, version, updated_at FROM documents WHERE owner_id = ? AND kind = ? AND title = ? ORDER BY version DESC",
      ctx.user.id,
      doc.kind,
      doc.title,
    );
    return {
      ...docView(doc),
      versions: versions.map((item) => ({
        id: item.id,
        version: item.version,
        updatedAt: item.updated_at,
      })),
    };
  }),

  saveDocument: userProcedure(
    z.object({ id, title: z.string().trim().min(1).max(200), body: z.string().max(200_000) }),
    async (ctx, input) => {
      const changed = await ctx.db.run(
        "UPDATE documents SET title = ?, body = ?, updated_at = ? WHERE id = ? AND owner_id = ?",
        input.title,
        input.body,
        ctx.iso,
        input.id,
        ctx.user.id,
      );
      if (changed.changes === 0) fail("not_found");
      return { ok: true };
    },
  ),

  newDocument: userProcedure(
    z.object({
      kind: z.enum(["syllabus", "grant", "article", "application", "feedback", "note"]),
      title: z.string().trim().min(1).max(200),
      body: z.string().max(200_000),
      courseId: id.nullable().optional(),
    }),
    async (ctx, input) => ({
      id: await saveDocument(ctx, {
        ownerId: ctx.user.id,
        kind: input.kind,
        title: input.title,
        body: input.body,
        courseId: input.courseId ?? null,
      }),
    }),
  ),

  removeDocument: userProcedure(z.object({ id }), async (ctx, input) => {
    await ctx.db.run("DELETE FROM documents WHERE id = ? AND owner_id = ?", input.id, ctx.user.id);
    return { ok: true };
  }),

  // The student's РК2 hand-in: two links saved here (an empty link clears one) and four files that
  // go through /api/handin/file (handin-files.ts).
  handin: userProcedure(none, async (ctx) =>
    toHandin(await ctx.db.first<HandinRow>("SELECT * FROM handins WHERE user_id = ?", ctx.user.id)),
  ),

  saveHandin: userProcedure(
    z.object({ item: z.enum(handinLinks), url: z.string().trim().max(300) }),
    async (ctx, input) => {
      if (input.url && !handinUrlOk(input.item, input.url)) fail("invalid");
      const column = input.item; // one of handinItems, never user text
      await ctx.db.run(
        `INSERT INTO handins (user_id, ${column}, updated_at) VALUES (?, ?, ?)
         ON CONFLICT(user_id) DO UPDATE SET ${column} = excluded.${column}, updated_at = excluded.updated_at`,
        ctx.user.id,
        input.url,
        ctx.iso,
      );
      return toHandin(
        await ctx.db.first<HandinRow>("SELECT * FROM handins WHERE user_id = ?", ctx.user.id),
      );
    },
  ),

  // The video's length when the browser could not read it from the file: the student types it.
  setVideoDuration: userProcedure(
    z.object({ seconds: z.number().int().min(1).max(86_399) }),
    async (ctx, input) => {
      const row = await ctx.db.first<HandinRow>(
        "SELECT * FROM handins WHERE user_id = ?",
        ctx.user.id,
      );
      const meta = parseStoredMeta(row?.video_file);
      if (!meta) fail("not_found");
      await ctx.db.run(
        "UPDATE handins SET video_file = ?, updated_at = ? WHERE user_id = ?",
        JSON.stringify({ ...meta, duration: input.seconds }),
        ctx.iso,
        ctx.user.id,
      );
      return toHandin(
        await ctx.db.first<HandinRow>("SELECT * FROM handins WHERE user_id = ?", ctx.user.id),
      );
    },
  ),

  // Every project in the registry, so students see what has been done before and avoid repeats.
  projects: userProcedure(none, async (ctx) =>
    (
      await ctx.db.all<ProjectRow & { owner_name: string; owner_hue: number }>(
        `SELECT projects.*, users.name AS owner_name, users.hue AS owner_hue FROM projects
         JOIN users ON users.id = projects.owner_id ORDER BY projects.updated_at DESC LIMIT 300`,
      )
    ).map((row) => ({
      id: row.id,
      ownerId: row.owner_id,
      ownerName: row.owner_name,
      ownerHue: row.owner_hue,
      courseId: row.course_id,
      title: row.title,
      problem: row.problem,
      solution: row.solution,
      audience: row.audience,
      stage: row.stage,
      novelty: row.novelty,
      report: parseJson<unknown>(row.novelty_report, null),
      repoUrl: row.repo_url,
      mine: row.owner_id === ctx.user.id,
      updatedAt: row.updated_at,
    })),
  ),

  saveProject: userProcedure(
    z.object({
      id: id.optional(),
      title: z.string().trim().min(3).max(160),
      problem: z.string().trim().min(10).max(4000),
      solution: z.string().trim().max(4000),
      audience: z.string().trim().max(1000),
      stage: z.enum(["idea", "prototype", "pilot", "launched"]),
      repoUrl: repoUrl.optional(),
      courseId: id.nullable().optional(),
    }),
    async (ctx, input) => {
      let projectId = input.id;
      if (projectId) {
        const changed = await ctx.db.run(
          "UPDATE projects SET title = ?, problem = ?, solution = ?, audience = ?, stage = ?, repo_url = ?, novelty = NULL, novelty_report = NULL, updated_at = ? WHERE id = ? AND owner_id = ?",
          input.title,
          input.problem,
          input.solution,
          input.audience,
          input.stage,
          input.repoUrl ?? "",
          ctx.iso,
          projectId,
          ctx.user.id,
        );
        if (changed.changes === 0) fail("not_found");
      } else {
        projectId = newId();
        await ctx.db.run(
          "INSERT INTO projects (id, owner_id, course_id, title, problem, solution, audience, stage, repo_url, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
          projectId,
          ctx.user.id,
          input.courseId ?? null,
          input.title,
          input.problem,
          input.solution,
          input.audience,
          input.stage,
          input.repoUrl ?? "",
          ctx.iso,
          ctx.iso,
        );
      }
      await indexText(ctx.db, `project:${projectId}`, projectText(input));
      return { id: projectId };
    },
  ),

  removeProject: userProcedure(z.object({ id }), async (ctx, input) => {
    const own = await ctx.db.first(
      "SELECT 1 AS ok FROM projects WHERE id = ? AND owner_id = ?",
      input.id,
      ctx.user.id,
    );
    if (!own) fail("not_found");
    await ctx.db.batch([
      { sql: "DELETE FROM fingerprints WHERE source = ?", params: [`project:${input.id}`] },
      {
        sql: "DELETE FROM projects WHERE id = ? AND owner_id = ?",
        params: [input.id, ctx.user.id],
      },
    ]);
    return { ok: true };
  }),
};
