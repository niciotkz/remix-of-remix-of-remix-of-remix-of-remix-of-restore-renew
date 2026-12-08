// The lessons' own presentations (the Презентация tab of a Proto AI lesson): the slides in
// src/content/proto-slides.ts and its translations. Every language has the same lessons, slides,
// layouts and numbers, the translations are written rather than copied, the screening scores add
// up, the search log adds up to its funnel, the matrix's white spot is really empty, the chapters
// fit the chapter bar, and the tab comes last, after the quiz and the discussion.
import { describe, expect, it } from "vitest";

import { allLessons } from "@/content";
import { protoSlides as en } from "@/content/en/proto-slides";
import { protoSlides as kk } from "@/content/kk/proto-slides";
import { protoSlides as ky } from "@/content/ky/proto-slides";
import { protoSlides as ru, type ProtoSlides } from "@/content/proto-slides";
import { protoSlides as uz } from "@/content/uz/proto-slides";
import { lessonTabs } from "@/lib/lesson-tabs";
import { loadProtoSlides } from "@/lib/proto-load";

const languages: Record<string, ProtoSlides> = { ru, kk, en, uz, ky };
const translations = ["kk", "en", "uz", "ky"] as const;
const cyrillic = /[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]/;
// "1,75" and "1.75" give the same digit groups.
const numbers = (text: string) => (text.match(/\d+/g) ?? []).sort();
// Values that pick a layout, a picture or a colour, the marks of a matrix and the signs of a
// calculation: the same in every language.
const codes = new Set(["kind", "robot", "tone", "marks", "op", "eq"]);

// Every text of a slide with its place, to compare languages field by field.
function texts(value: unknown, place = ""): [string, string][] {
  if (typeof value === "string") return [[place, value]];
  if (Array.isArray(value)) return value.flatMap((item, i) => texts(item, `${place}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) =>
      codes.has(key) ? [] : texts(item, place ? `${place}.${key}` : key),
    );
  }
  return [];
}

// A slide without its wording: kinds, robots, tones, marks, scores, flags, the numbers of a funnel
// and the length of every list.
function shape(value: unknown, key = ""): unknown {
  if (typeof value === "string") return codes.has(key) ? value : "";
  if (Array.isArray(value)) return value.map((item) => shape(item, key));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([name, item]) => [name, shape(item, name)]),
    );
  }
  return value;
}

describe("Proto AI lesson presentations", () => {
  it("puts the presentation tab last, after the quiz and the discussion", () => {
    expect(lessonTabs.slice(-3)).toEqual(["quiz", "discussion", "presentation"]);
  });

  it("has the same lessons, slides and layouts in every language", () => {
    const ids = new Set(allLessons.map((lesson) => lesson.id));
    expect(Object.keys(ru)).toEqual(expect.arrayContaining(["m1-l1", "m1-l2", "m1-l3"]));
    for (const id of Object.keys(ru)) expect(ids.has(id), id).toBe(true);
    for (const locale of translations) {
      const theirs = languages[locale]!;
      expect(Object.keys(theirs).sort(), locale).toEqual(Object.keys(ru).sort());
      for (const [id, slides] of Object.entries(ru)) {
        expect(
          theirs[id]!.map((slide) => shape(slide)),
          `${locale} ${id}`,
        ).toEqual(slides.map((slide) => shape(slide)));
      }
    }
  });

  it("keeps the numbers of every slide in every translation", () => {
    for (const locale of translations) {
      for (const [id, slides] of Object.entries(ru)) {
        slides.forEach((slide, i) => {
          const theirs = new Map(texts(languages[locale]![id]![i]));
          for (const [place, text] of texts(slide)) {
            expect(numbers(theirs.get(place) ?? ""), `${locale} ${id} ${i + 1} ${place}`).toEqual(
              numbers(text),
            );
          }
        });
      }
    }
  });

  it("is translated, not copied from Russian", () => {
    for (const locale of translations) {
      for (const [id, slides] of Object.entries(ru)) {
        slides.forEach((slide, i) => {
          const theirs = new Map(texts(languages[locale]![id]![i]));
          for (const [place, text] of texts(slide)) {
            const own = theirs.get(place) ?? "";
            const where = `${locale} ${id} ${i + 1} ${place}`;
            // A Latin term or a one- or two-word label («Практика», «0–2 мин») may read the same.
            if (!cyrillic.test(text) || text.split(/\s+/).length <= 2) continue;
            expect(own, where).not.toBe(text);
            if (locale === "en" || locale === "uz") {
              expect(cyrillic.test(own), `${where}: ${own}`).toBe(false);
            }
          }
        });
      }
    }
  });

  it("writes Uzbek oʻ and gʻ with U+02BB and the tutuq with U+02BC", () => {
    const text = Object.values(uz)
      .flatMap((slides) => slides.flatMap((slide) => texts(slide)))
      .map(([, value]) => value)
      .join("\n");
    expect(text).not.toMatch(/[oOgG]['‘’`]/);
    expect(text).not.toMatch(/[oOgG]ʼ/);
    expect(text).toMatch(/oʻ/);
  });

  it("adds up the screening scores to the verdict", () => {
    for (const [locale, lessons] of Object.entries(languages)) {
      for (const [id, slides] of Object.entries(lessons)) {
        for (const slide of slides) {
          if (slide.kind !== "scores") continue;
          for (const item of slide.items) {
            const where = `${locale} ${id} ${item.name}`;
            expect(item.scores, where).toHaveLength(slide.criteria.length);
            expect(
              item.scores.every((score) => score >= 0 && score <= 2),
              where,
            ).toBe(true);
            const sum = item.scores.reduce((total, score) => total + score, 0);
            expect(item.verdict.match(/\d+/)?.[0], where).toBe(String(sum));
          }
        }
      }
    }
  });

  it("adds up the search log to the funnel above it", () => {
    for (const [locale, lessons] of Object.entries(languages)) {
      for (const [id, slides] of Object.entries(lessons)) {
        for (const slide of slides) {
          if (slide.kind !== "funnel") continue;
          const where = `${locale} ${id} ${slide.title}`;
          const [found, fit] = slide.steps;
          expect(
            slide.log.reduce((sum, row) => sum + row.found, 0),
            where,
          ).toBe(found?.value);
          expect(
            slide.log.reduce((sum, row) => sum + row.fit, 0),
            where,
          ).toBe(fit?.value);
          // Each step keeps part of the one before it.
          slide.steps.forEach((step, i) => {
            if (i > 0) expect(step.value, where).toBeLessThanOrEqual(slide.steps[i - 1]!.value);
          });
        }
      }
    }
  });

  it("marks every criterion of the matrix and leaves its white spot empty", () => {
    for (const [locale, lessons] of Object.entries(languages)) {
      for (const [id, slides] of Object.entries(lessons)) {
        for (const slide of slides) {
          if (slide.kind !== "matrix") continue;
          const where = `${locale} ${id} ${slide.title}`;
          const focus = slide.focus ?? [];
          for (const column of focus) {
            expect(column, where).toBeLessThan(slide.columns.length);
          }
          // A white spot takes at least two criteria together.
          if (slide.gap) expect(focus.length, where).toBeGreaterThan(1);
          for (const row of slide.rows) {
            expect(row.marks, `${where} ${row.name}`).toHaveLength(slide.columns.length);
            // No option is good on all the criteria of the white spot at once: that is the gap.
            if (slide.gap) {
              expect(
                focus.every((column) => row.marks[column] === "+"),
                `${where} ${row.name}`,
              ).toBe(false);
            }
          }
        }
      }
    }
  });

  it("gives every option of a bar chart a share, the shares adding up to at most 100%", () => {
    for (const [locale, lessons] of Object.entries(languages)) {
      for (const [id, slides] of Object.entries(lessons)) {
        for (const slide of slides) {
          if (slide.kind !== "bars") continue;
          const where = `${locale} ${id} ${slide.title}`;
          for (const bar of slide.bars) {
            expect(bar.value >= 0 && bar.value <= 100, `${where} ${bar.label}`).toBe(true);
          }
          const total = slide.bars.reduce((sum, bar) => sum + bar.value, 0);
          expect(total, where).toBeLessThanOrEqual(100);
          expect(
            slide.bars.filter((bar) => bar.accent),
            where,
          ).toHaveLength(1);
        }
      }
    }
  });

  it("keeps a lesson's slides in a few chapters that each stand together", () => {
    for (const [locale, lessons] of Object.entries(languages)) {
      for (const [id, slides] of Object.entries(lessons)) {
        const chapters = slides
          .map((slide) => slide.nav)
          .filter((nav, i, all) => nav !== all[i - 1]);
        // The chapter bar above the deck has room for 8.
        expect(chapters.length, `${locale} ${id}`).toBeLessThanOrEqual(8);
        expect(new Set(chapters).size, `${locale} ${id}`).toBe(chapters.length);
      }
    }
  });

  it("loads each language's own slides in the browser", async () => {
    // Vitest runs in jsdom, as the browser would; on the server the loader has no language.
    for (const locale of ["ru", ...translations] as const) {
      await expect(loadProtoSlides(locale), locale).resolves.toBe(languages[locale]);
    }
  });
});
