import { describe, expect, it } from "vitest";

import { getKumis, incidents } from "@/content/kumis";
import { checkMessage } from "@/lib/kumis-check";
import { lmsStrings } from "@/lms/strings";

const ru = getKumis("ru");
const translations = (["kk", "en", "uz", "ky"] as const).map(
  (locale) => [locale, getKumis(locale)] as const,
);

describe("Күміс университет guide", () => {
  it.each(translations)("keeps the %s guide in step with the Russian one", (_locale, kk) => {
    expect(kk.scams.map((scam) => scam.id)).toEqual(ru.scams.map((scam) => scam.id));
    kk.scams.forEach((scam, index) => {
      const source = ru.scams[index]!;
      expect(scam.audience).toEqual(source.audience);
      // Names are written in each script: Сауле, Saule.
      expect(Boolean(scam.author)).toBe(Boolean(source.author));
      expect(scam.image).toBe(source.image);
      for (const part of ["phrases", "signs", "protect", "ifHappened"] as const) {
        expect(scam[part].length, `${scam.id}.${part}`).toBe(source[part].length);
      }
    });
    expect(kk.quiz.map((item) => [item.options.length, item.correct])).toEqual(
      ru.quiz.map((item) => [item.options.length, item.correct]),
    );
    expect(kk.rules.length).toBe(ru.rules.length);
    expect(kk.firstSteps.length).toBe(ru.firstSteps.length);
    for (const id of incidents) expect(kk.recovery[id].length).toBe(ru.recovery[id].length);
  });

  it("is written for Kazakhstan", () => {
    const text = JSON.stringify([ru, ...translations.map(([, content]) => content)]);
    expect(text).not.toMatch(/(?<!\p{L})сом(?!\p{L})|милици|Түндүк|Кыргызстан/u);
  });

  it("flags the guide's own scam messages", () => {
    for (const locale of ["ru", "kk", "en", "uz", "ky"] as const) {
      const sample = lmsStrings[locale].kumis.check.sample;
      const { verdict, flags } = checkMessage(sample);
      expect(verdict, locale).toBe("likely");
      expect(flags).toEqual(
        expect.arrayContaining(["code", "card", "transfer", "link", "urgency"]),
      );
    }
    expect(checkMessage("Служба безопасности банка: продиктуйте код из СМС").verdict).toBe(
      "likely",
    );
    expect(checkMessage("Мама, я попал в аварию, отдайте деньги водителю").flags).toEqual(
      expect.arrayContaining(["relative", "courier"]),
    );
  });

  it("stays calm about an ordinary message", () => {
    const calm = checkMessage("Привет! Завтра в 10 встречаемся у школы, захвати тетради.");
    expect(calm.flags).toEqual([]);
    expect(calm.verdict).toBe("none");
    expect(checkMessage("Сәлем! Ертең сағат онда мектептің жанында кездесеміз.").verdict).toBe(
      "none",
    );
  });

  it("writes a statement draft with the date in day order and tenge", () => {
    const text = lmsStrings.ru.kumis.help.statement({
      category: ru.incidents.money,
      date: "2026-11-25",
      amount: "15 000",
      details: "",
    });
    expect(text).toContain("25.11.2026");
    expect(text).toContain("15 000 тенге");
    expect(
      lmsStrings.kk.kumis.help.statement({
        category: getKumis("kk").incidents.card,
        date: "",
        amount: "",
        details: "",
      }),
    ).not.toContain("Сомасы");
  });
});
