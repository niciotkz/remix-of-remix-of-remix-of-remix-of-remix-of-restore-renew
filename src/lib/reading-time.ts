import type { TheoryBlock } from "@/content/types";

// Study reading of dense text is slower than leisure reading: about 130 words a minute.
const WORDS_PER_MINUTE = 130;

export const countWords = (text: string | undefined) =>
  text?.trim() ? text.trim().split(/\s+/).length : 0;

const sum = (texts: readonly string[] | undefined) =>
  (texts ?? []).reduce((total, text) => total + countWords(text), 0);

export function blockWords(block: TheoryBlock) {
  return (
    countWords(block.h) +
    sum(block.p) +
    sum(block.list) +
    sum(block.table ? [block.table.head, ...block.table.rows].flat() : undefined) +
    countWords(block.rule) +
    countWords(block.example)
  );
}

// Whole minutes a reader needs for this many words, never less than one.
export const readMinutes = (words: number) => Math.max(1, Math.round(words / WORDS_PER_MINUTE));
