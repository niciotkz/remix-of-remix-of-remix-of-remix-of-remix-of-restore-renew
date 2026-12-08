// The gradebook of a course: columns grouped into the two midterm periods and the exam, cells per
// student, and the final grade by the institution's rules.
import {
  finalGrade,
  periodScores,
  type FinalGrade,
  type GradeColumn,
  type Institution,
  type PeriodScores,
} from "../campus";
import type { Db } from "./db";
import { rosterQuery } from "./campus-core";

export type GradebookStudent = {
  id: string;
  name: string;
  hue: number;
  cells: Record<string, number | null>;
  scores: PeriodScores;
  final: FinalGrade;
};

export type Gradebook = {
  columns: (GradeColumn & { itemId: string | null; position: number })[];
  students: GradebookStudent[];
};

export async function computeGradebook(
  db: Db,
  courseId: string,
  institution: Institution,
  onlyUserId?: string,
): Promise<Gradebook> {
  const columns = (
    await db.all<{
      id: string;
      title: string;
      period: GradeColumn["period"];
      weight: number;
      max: number;
      item_id: string | null;
      position: number;
    }>(
      "SELECT id, title, period, weight, max, item_id, position FROM grade_columns WHERE course_id = ? ORDER BY period, position, title",
      courseId,
    )
  ).map((row) => ({
    id: row.id,
    title: row.title,
    period: row.period,
    weight: row.weight,
    max: row.max,
    itemId: row.item_id,
    position: row.position,
  }));
  const roster = rosterQuery(courseId);
  const people = (
    await db.all<{ id: string; name: string; hue: number }>(roster.sql, ...roster.params)
  ).filter((person) => !onlyUserId || person.id === onlyUserId);
  const cells = await db.all<{ column_id: string; user_id: string; value: number | null }>(
    `SELECT grade_cells.column_id, grade_cells.user_id, grade_cells.value FROM grade_cells
     JOIN grade_columns ON grade_columns.id = grade_cells.column_id WHERE grade_columns.course_id = ?`,
    courseId,
  );
  const graded = new Set(cells.filter((cell) => cell.value !== null).map((cell) => cell.column_id));
  const byUser = new Map<string, Record<string, number | null>>();
  for (const cell of cells) {
    let row = byUser.get(cell.user_id);
    if (!row) byUser.set(cell.user_id, (row = {}));
    row[cell.column_id] = cell.value;
  }
  const students = people.map((person) => {
    const own = byUser.get(person.id) ?? {};
    const scores = periodScores(
      columns,
      (columnId) => own[columnId] ?? null,
      (columnId) => graded.has(columnId),
    );
    return {
      id: person.id,
      name: person.name,
      hue: person.hue,
      cells: own,
      scores,
      final: finalGrade(scores, institution),
    };
  });
  return { columns, students };
}

// Keeps the gradebook column of an assignment in step with the assignment itself.
export async function syncItemColumn(
  db: Db,
  item: {
    id: string;
    courseId: string;
    title: string;
    period: GradeColumn["period"];
    weight: number;
    points: number;
  },
  newId: () => string,
) {
  const existing = await db.first<{ id: string }>(
    "SELECT id FROM grade_columns WHERE item_id = ?",
    item.id,
  );
  if (existing) {
    await db.run(
      "UPDATE grade_columns SET title = ?, period = ?, weight = ?, max = ? WHERE id = ?",
      item.title,
      item.period,
      item.weight,
      item.points,
      existing.id,
    );
    return existing.id;
  }
  const id = newId();
  const position =
    (
      await db.first<{ n: number }>(
        "SELECT COUNT(*) AS n FROM grade_columns WHERE course_id = ?",
        item.courseId,
      )
    )?.n ?? 0;
  await db.run(
    "INSERT INTO grade_columns (id, course_id, title, period, weight, max, item_id, position) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    id,
    item.courseId,
    item.title,
    item.period,
    item.weight,
    item.points,
    item.id,
    position,
  );
  return id;
}
