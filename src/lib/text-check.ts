// Checks a written answer of a language lesson against the rules of its task (EngTextCheck in
// src/content/eng-lessons.ts). It runs in the browser and in the tests: no Python, no network.
// Phrases match without regard to case, spacing and the kind of apostrophe; `none` matches whole
// words only, so forbidding "big" does not forbid "bigger". Words are counted in any script, so a
// prompt written in Russian, Kazakh, Uzbek or Kyrgyz is measured the same way as English.
import type { EngTextCheck } from "@/content/eng-lessons";

export type TextFailure =
  | { kind: "all"; items: readonly string[] }
  | { kind: "any"; items: readonly string[] }
  | { kind: "none"; items: readonly string[] }
  | { kind: "starts"; items: readonly string[] }
  | { kind: "words"; count: number; min: number; max: number }
  | { kind: "count"; item: string; found: number; min: number };

const normalize = (text: string) =>
  text.toLowerCase().replace(/[‘’ʼ]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const contains = (answer: string, phrase: string) => answer.includes(normalize(phrase));

// A word boundary only where the phrase starts or ends with a letter or digit: "!" is found
// anywhere, "big" is not found in "bigger".
const containsWord = (answer: string, phrase: string) => {
  const text = normalize(phrase);
  const before = /^[\p{L}\p{N}]/u.test(text) ? "(^|[^\\p{L}\\p{N}])" : "";
  const after = /[\p{L}\p{N}]$/u.test(text) ? "($|[^\\p{L}\\p{N}])" : "";
  return new RegExp(`${before}${escapeRegExp(text)}${after}`, "u").test(answer);
};

const occurrences = (answer: string, phrase: string) => answer.split(normalize(phrase)).length - 1;

/** Words of a text in any script: Markdown marks and list bullets are not words. */
export const countWords = (text: string) =>
  text.match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}_'’ʻʼ.-]*/gu)?.length ?? 0;

/** The rules the answer breaks, in the order of the rules; an empty list means it passes. */
export function checkText(answer: string, rules: readonly EngTextCheck[]): TextFailure[] {
  const text = normalize(answer);
  const failures: TextFailure[] = [];
  for (const rule of rules) {
    if ("all" in rule) {
      const missing = rule.all.filter((phrase) => !contains(text, phrase));
      if (missing.length > 0) failures.push({ kind: "all", items: missing });
    } else if ("any" in rule) {
      if (!rule.any.some((phrase) => contains(text, phrase))) {
        failures.push({ kind: "any", items: rule.any });
      }
    } else if ("none" in rule) {
      const found = rule.none.filter((phrase) => containsWord(text, phrase));
      if (found.length > 0) failures.push({ kind: "none", items: found });
    } else if ("starts" in rule) {
      const first = text.match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}_'-]*/u)?.[0] ?? "";
      if (!rule.starts.some((word) => normalize(word) === first)) {
        failures.push({ kind: "starts", items: rule.starts });
      }
    } else if ("count" in rule) {
      const [item, min] = rule.count;
      const found = occurrences(text, item);
      if (found < min) failures.push({ kind: "count", item, found, min });
    } else {
      const count = countWords(answer);
      const [min, max] = rule.words;
      if (count < min || count > max) failures.push({ kind: "words", count, min, max });
    }
  }
  return failures;
}
