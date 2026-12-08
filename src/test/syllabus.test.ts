import { describe, expect, it } from "vitest";

import { getContent } from "@/content";
import type { Syllabus, SyllabusTable } from "@/content/types";

const ru = getContent("ru").syllabus;
const translations = [
  ["Kazakh", getContent("kk").syllabus],
  ["English", getContent("en").syllabus],
  ["Uzbek", getContent("uz").syllabus],
  ["Kyrgyz", getContent("ky").syllabus],
] as const;
const weeksOf = (syllabus: Syllabus) => syllabus.plan.blocks.flatMap((block) => block.weeks);
const tablesOf = (syllabus: Syllabus): SyllabusTable[] => [
  syllabus.general,
  syllabus.competencies,
  syllabus.examples,
  syllabus.grading.criteria,
];

describe.each([["Russian", ru] as const, ...translations])("%s syllabus", (_, syllabus) => {
  it("runs through weeks 1 to 16 in order", () => {
    expect(weeksOf(syllabus).map((week) => week.week)).toEqual(
      Array.from({ length: 16 }, (_, i) => i + 1),
    );
  });

  it("grades out of 100 points", () => {
    expect(syllabus.grading.rows.reduce((sum, row) => sum + row.points, 0)).toBe(100);
  });

  it("plans only competencies from its own list", () => {
    const names = syllabus.competencies.rows.map((row) => row[0]);
    for (const week of weeksOf(syllabus))
      expect(names, String(week.week)).toContain(week.competency);
  });

  it("keeps every table rectangular", () => {
    for (const table of tablesOf(syllabus)) {
      for (const row of table.rows) expect(row, row[0]).toHaveLength(table.head.length);
    }
  });
});

describe("Syllabus translation", () => {
  const digits = (text: string) => text.match(/\d+/g) ?? [];
  // Everything but the wording: a translation must not change a week, a number or a score.
  const shape = (syllabus: Syllabus) => ({
    note: digits(syllabus.note),
    highlights: syllabus.highlights.map((item) => digits(item.value)),
    tables: tablesOf(syllabus).map((table) => table.rows.map((row) => row.map(digits))),
    tasks: syllabus.goal.tasks.length,
    stages: syllabus.concept.stages.length,
    blocks: syllabus.plan.blocks.map((block) => block.weeks.length),
    weeks: weeksOf(syllabus).map((week) => ({
      week: week.week,
      competency: syllabus.competencies.rows.findIndex((row) => row[0] === week.competency),
      topic: digits(week.topic),
      artifact: digits(week.artifact),
    })),
    requirements: syllabus.project.requirements.length,
    deliverables: syllabus.project.deliverables.map(digits),
    grading: syllabus.grading.rows.map((row) => [row.points, digits(row.when)]),
    passRule: digits(syllabus.grading.passRule),
    policy: syllabus.policy.items.length,
    resources: syllabus.resources.items.length,
    paragraphs: syllabus.organization.paragraphs.length,
  });

  it.each(translations)(
    "keeps the structure and numbers of the Russian text in %s",
    (_, syllabus) => {
      expect(shape(syllabus)).toEqual(shape(ru));
      expect(syllabus).not.toBe(ru);
    },
  );
});
