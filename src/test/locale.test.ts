import { describe, expect, it } from "vitest";

import { defaultLocale, localeFromCookieHeader, parseLocale } from "@/lib/locale";

describe("Site language", () => {
  it("defaults to Russian for a missing or unknown value", () => {
    expect(defaultLocale).toBe("ru");
    expect(parseLocale(undefined)).toBe("ru");
    expect(parseLocale("de")).toBe("ru");
  });

  it("reads the language cookie among other cookies", () => {
    expect(localeFromCookieHeader("course-locale=kk")).toBe("kk");
    expect(localeFromCookieHeader("theme=dark; course-locale=kk; other=1")).toBe("kk");
    expect(localeFromCookieHeader("not-course-locale=kk")).toBe("ru");
    expect(localeFromCookieHeader("")).toBe("ru");
  });
});
