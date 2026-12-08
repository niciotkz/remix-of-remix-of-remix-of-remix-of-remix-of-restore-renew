// The course gradebook: midterm ratings, the exam and the final grade on the credit-system scale.
import { z } from "zod";

import { newId } from "../crypto";
import { fail, teacherProcedure, userProcedure, type AuthedCtx } from "../core";
import { getInstitution, requireMember, requireStaff } from "../campus-core";
import { computeGradebook } from "../gradebook-core";

const id = z.string().max(40);

async function columnCourse(ctx: AuthedCtx, columnId: string) {
  const column = await ctx.db.first<{ course_id: string; max: number; item_id: string | null }>(
    "SELECT course_id, max, item_id FROM grade_columns WHERE id = ?",
    columnId,
  );
  if (!column) fail("not_found");
  await requireStaff(ctx, column?.course_id ?? "");
  return column as NonNullable<typeof column>;
}

export const gradebookApi = {
  get: teacherProcedure(z.object({ courseId: id }), async (ctx, input) => {
    await requireStaff(ctx, input.courseId);
    const institution = await getInstitution(ctx.db);
    return { institution, ...(await computeGradebook(ctx.db, input.courseId, institution)) };
  }),

  mine: userProcedure(z.object({ courseId: id }), async (ctx, input) => {
    const access = await requireMember(ctx, input.courseId);
    if (!access.student) fail("forbidden");
    const institution = await getInstitution(ctx.db);
    const book = await computeGradebook(ctx.db, input.courseId, institution, ctx.user.id);
    return { institution, columns: book.columns, me: book.students[0] ?? null };
  }),

  saveColumn: teacherProcedure(
    z.object({
      id: id.optional(),
      courseId: id,
      title: z.string().trim().min(1).max(120),
      period: z.enum(["rk1", "rk2", "exam"]),
      weight: z.number().min(0).max(100),
      max: z.number().int().min(1).max(1000),
    }),
    async (ctx, input) => {
      await requireStaff(ctx, input.courseId);
      if (input.id) {
        const column = await columnCourse(ctx, input.id);
        if (column.course_id !== input.courseId) fail("forbidden");
        await ctx.db.run(
          "UPDATE grade_columns SET title = ?, period = ?, weight = ?, max = ? WHERE id = ?",
          input.title,
          input.period,
          input.weight,
          input.max,
          input.id,
        );
        return { id: input.id };
      }
      const columnId = newId();
      const position =
        (
          await ctx.db.first<{ n: number }>(
            "SELECT COUNT(*) AS n FROM grade_columns WHERE course_id = ?",
            input.courseId,
          )
        )?.n ?? 0;
      await ctx.db.run(
        "INSERT INTO grade_columns (id, course_id, title, period, weight, max, position) VALUES (?, ?, ?, ?, ?, ?, ?)",
        columnId,
        input.courseId,
        input.title,
        input.period,
        input.weight,
        input.max,
        position,
      );
      return { id: columnId };
    },
  ),

  removeColumn: teacherProcedure(z.object({ id }), async (ctx, input) => {
    const column = await columnCourse(ctx, input.id);
    // Columns of assignments follow the assignment; remove the assignment instead.
    if (column.item_id) fail("conflict");
    await ctx.db.run("DELETE FROM grade_columns WHERE id = ?", input.id);
    return { ok: true };
  }),

  setCell: teacherProcedure(
    z.object({ columnId: id, userId: id, value: z.number().min(0).nullable() }),
    async (ctx, input) => {
      const column = await columnCourse(ctx, input.columnId);
      if (input.value !== null && input.value > column.max) fail("invalid");
      await ctx.db.run(
        `INSERT INTO grade_cells (column_id, user_id, value, updated_at) VALUES (?, ?, ?, ?)
         ON CONFLICT (column_id, user_id) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
        input.columnId,
        input.userId,
        input.value,
        ctx.iso,
      );
      return { ok: true };
    },
  ),
};
