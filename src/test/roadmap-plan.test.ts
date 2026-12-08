import { describe, expect, it } from "vitest";
import { buildRoadmap, examplePrototype, exportRoadmap } from "@/lib/roadmap-plan";
describe("prototype roadmap", () => {
  it("covers exactly three years and six semesters", () => {
    const plan = buildRoadmap(examplePrototype);
    expect(plan.semesters.map((s) => s.year)).toEqual([1, 1, 2, 2, 3, 3]);
    expect(plan.semesters.map((s) => s.id)).toEqual([1, 2, 3, 4, 5, 6]);
  });
  it("layers Python, ML, marketing, ethics and production onto the same prototype", () => {
    const tasks = buildRoadmap(examplePrototype).semesters.flatMap((s) => s.tasks);
    for (const name of [
      "Python и алгоритмы",
      "Машинное обучение",
      "Маркетинг и позиционирование",
      "Этика и критическое мышление",
      "Production-инженерия",
    ])
      expect(tasks.some((t) => t.discipline === name)).toBe(true);
    expect(tasks.every((t) => t.application.includes("ИИ-агент учителя"))).toBe(true);
  });
  it("uses the student brief, audience and specialty in the generated result", () => {
    const plan = buildRoadmap({
      ...examplePrototype,
      name: "Помощник магазина",
      description: "Сортирует обращения покупателей и готовит ответы для проверки продавцом.",
      audience: "Продавцы небольших магазинов",
      sector: "business",
    });
    const output = exportRoadmap(plan);
    expect(output).toContain("Помощник магазина");
    expect(output).toContain("Сортирует обращения покупателей");
    expect(output).toContain("Продавцы небольших магазинов");
    expect(output).toContain("Менеджмент и бизнес-процессы");
    expect(output).not.toContain("ИИ-агент учителя");
  });
  it("adds supplied university disciplines without duplicates", () => {
    const plan = buildRoadmap({
      ...examplePrototype,
      disciplines: "Философия, История; Философия",
    });
    const tasks = plan.semesters.flatMap((s) => s.tasks);
    expect(tasks.filter((t) => t.discipline === "Философия")).toHaveLength(1);
    expect(tasks.filter((t) => t.discipline === "История")).toHaveLength(1);
  });
  it("rejects an empty prototype instead of generating a meaningless plan", () => {
    expect(() => buildRoadmap({ ...examplePrototype, description: "   " })).toThrow();
  });
  it("keeps dependencies valid and exports every artifact", () => {
    const plan = buildRoadmap(examplePrototype);
    const tasks = plan.semesters.flatMap((s) => s.tasks);
    const ids = new Set(tasks.map((t) => t.id));
    expect(tasks.flatMap((t) => t.dependsOn).every((id) => ids.has(id))).toBe(true);
    expect(new Set(tasks.map((t) => t.id)).size).toBe(24);
    for (const task of tasks) expect(exportRoadmap(plan)).toContain(task.artifact);
  });
});
