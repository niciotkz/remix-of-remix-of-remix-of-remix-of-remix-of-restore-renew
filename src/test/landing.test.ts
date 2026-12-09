import { describe, expect, it } from "vitest";

import { works } from "@/components/lms/landing-notebook";
import { certificateKk } from "@/content/kk/certificate";
import { twoCoursesDeck } from "@/content/two-courses-deck";
import { locales } from "@/lib/locale";
import { ui } from "@/lib/ui-strings";
import { lmsStrings } from "@/lms/strings";

const digits = (text: string) => text.match(/\d+/g) ?? [];

describe("Landing page copy", () => {
  it.each(locales)("%s: the highlighted headline is the course title, word for word", (locale) => {
    expect(lmsStrings[locale].landing.heroTitle.join("")).toBe(ui[locale].home.title);
  });

  it.each(locales)("%s: every student's work has its analysis", (locale) => {
    expect(lmsStrings[locale].landing.notebook.cases).toHaveLength(works.length);
  });

  it("marks one existing line as the mistake in every work", () => {
    for (const work of works) {
      expect(work.slip).toBeGreaterThanOrEqual(0);
      expect(work.slip).toBeLessThan(work.lines.length);
    }
  });

  it("gives the same mathematics in both languages", () => {
    const { ru, kk } = lmsStrings;
    ru.landing.notebook.cases.forEach((item, i) => {
      const other = kk.landing.notebook.cases[i];
      expect(digits(other?.error ?? "").sort()).toEqual(digits(item.error).sort());
      expect(digits(other?.cause ?? "").sort()).toEqual(digits(item.cause).sort());
      expect(digits(other?.next ?? "").sort()).toEqual(digits(item.next).sort());
    });
  });

  it.each(locales)("%s: the presentation gives stage II three one-year steps", (locale) => {
    const years = twoCoursesDeck[locale].stage2.years;
    expect(years).toHaveLength(3);
    years.forEach((year, i) => expect(digits(year.year)).toContain(String(i + 1)));
  });

  it.each(locales)("%s: every stage II year lists its own university disciplines", (locale) => {
    const years = twoCoursesDeck[locale].stage2.years;
    years.forEach((year) => {
      expect(year.disciplines.title).not.toBe("");
      expect(year.disciplines.items).toHaveLength(4);
    });
    const all = years.flatMap(year => year.disciplines.items);
    expect(new Set(all).size).toBe(all.length);
    if (locale !== "ru") {
      expect(all).not.toEqual(twoCoursesDeck.ru.stage2.years.flatMap(year => year.disciplines.items));
    }
  });

  it("names the twelve university subjects the author listed", () => {
    const all = twoCoursesDeck.ru.stage2.years.flatMap(year => year.disciplines.items);
    expect(all).toHaveLength(12);
    expect(new Set(all)).toEqual(new Set([
      "Алгебра",
      "Английский язык",
      "Философия",
      "Маркетинг",
      "Психология",
      "Педагогика",
      "Право и этика ИИ",
      "Экономика и финансы продукта",
      "Менеджмент",
      "Физика",
      "Предпринимательство",
      "Теория вероятностей",
    ]));
  });

  it("issues the certificate under the Digital AI Zhastar name", () => {
    expect(certificateKk.meta).toContain("Digital AI Zhastar");
    expect(certificateKk.meta).not.toContain("Proto AI");
  });

  it("states on the certificate that stage I of the AI micro-credentials course is complete", () => {
    expect(certificateKk.completed).toBe("Жасанды интеллект микробіліктілік курсының I кезеңін сәтті аяқтағанын растайды:");
  });

  it("records the completed 36-hour training, the 11 groups and the 95% to 100% result in step 01", () => {
    expect(twoCoursesDeck.ru.why.items[0]).toEqual({
      title: "1-й семестр",
      text: "Студенты 4-го курса прошли обучение — 36 часов. К диплому у них есть прототипы. Обучение прошли 11 групп факультета физики и математики.",
      impact: "До курса 95% студентов не знали, что такое ИИ-агентная разработка. Сейчас 100% научились ей.",
    });
  });

  it("moves the prototype pilot to step 02 with the semester 2 rollout", () => {
    expect(twoCoursesDeck.ru.why.items[1]).toEqual({ title: "Со 2-го семестра", text: "Внедряем курс в расписание и в Платонус. Апробацию прототипов проведут на практике." });
  });

  it("covers first-year students and a faculty workshop in step 03", () => {
    expect(twoCoursesDeck.ru.why.items[2]).toEqual({ title: "На очереди", text: "ППС, 1-й курс бакалавриата, докторанты, магистранты и сотрудники вуза." });
  });

  it("separates the completed work from the next steps on slide 2", () => {
    expect(twoCoursesDeck.ru.why.done).toBe("Что уже сделано");
    expect(twoCoursesDeck.ru.why.next).toBe("Что дальше");
  });

  it("states the four-year ideal from year 1 on slide 2", () => {
    expect(twoCoursesDeck.ru.why.lead).toContain("1-го курса");
    expect(twoCoursesDeck.ru.why.lead).toContain("четыре года");
  });

  it.each(locales)("%s: slide 2 keeps the rollout numbers in translation", (locale) => {
    const why = twoCoursesDeck[locale].why;
    expect(why.items).toHaveLength(3);
    expect(digits(why.items[0]?.text ?? "")).toContain("36");
    expect(digits(why.items[1]?.title ?? "")).toContain("2");
    expect(digits(why.items[0]?.text ?? "")).toContain("4");
    expect(digits(why.items[0]?.text ?? "")).toContain("11");
    expect(digits(why.items[0]?.impact ?? "")).toEqual(expect.arrayContaining(["95", "100"]));
    expect(digits(why.items[2]?.text ?? "")).toContain("1");
    expect(digits(why.lead)).toContain("1");
    if (locale !== "ru") {
      expect(why.done).not.toBe(twoCoursesDeck.ru.why.done);
      expect(why.next).not.toBe(twoCoursesDeck.ru.why.next);
      expect(why.items.map(item => item.text)).not.toEqual(twoCoursesDeck.ru.why.items.map(item => item.text));
      expect(why.items.map(item => item.impact)).not.toEqual(twoCoursesDeck.ru.why.items.map(item => item.impact));
      expect(why.lead).not.toBe(twoCoursesDeck.ru.why.lead);
    }
  });

  it("names science, startup and Astana Hub as where the product lands", () => {
    const note = twoCoursesDeck.ru.path.steps[3]?.note ?? "";
    expect(note).toBe("Наука · стартап · Астана Хаб");
  });

  it.each(locales)("%s: the production step carries its own landing note", (locale) => {
    const note = twoCoursesDeck[locale].path.steps[3]?.note ?? "";
    expect(note.split("·")).toHaveLength(3);
    expect(note).toMatch(/Astana Hub|Астана Хаб/);
    if (locale !== "ru") expect(note).not.toBe(twoCoursesDeck.ru.path.steps[3]?.note);
  });
});
