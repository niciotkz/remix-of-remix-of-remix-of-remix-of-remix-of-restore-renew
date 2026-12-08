// Finding copied passages without any outside service: texts become sets of fingerprints with the
// winnowing algorithm (Schleimer, Wilkerson, Aiken, SIGMOD 2003 — the method behind MOSS). Any shared
// passage of at least K + W − 1 words is guaranteed to share a fingerprint. Works the same for
// Russian, Kazakh and English, since it only looks at words.
import type { WritingProcess } from "./campus";

export const SHINGLE = 5;
export const WINDOW = 4;

export type Token = { word: string; start: number; end: number };
export type Fingerprint = { hash: number; pos: number };

export function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  for (const match of text.matchAll(/[\p{L}\p{N}]+/gu)) {
    const start = match.index ?? 0;
    tokens.push({
      word: match[0].toLowerCase().replaceAll("ё", "е"),
      start,
      end: start + match[0].length,
    });
  }
  return tokens;
}

// 32-bit FNV-1a: small, fast and the same on the server and in every browser.
function fnv1a(text: string) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function fingerprints(tokens: readonly Token[]): Fingerprint[] {
  if (tokens.length < SHINGLE) return [];
  const hashes: number[] = [];
  for (let i = 0; i + SHINGLE <= tokens.length; i++) {
    hashes.push(fnv1a(tokens.slice(i, i + SHINGLE).map((token) => token.word).join(" ")));
  }
  const result: Fingerprint[] = [];
  let last = -1;
  const width = Math.min(WINDOW, hashes.length);
  for (let start = 0; start + width <= hashes.length; start++) {
    // The rightmost minimum of each window.
    let best = start;
    for (let i = start; i < start + width; i++) {
      if ((hashes[i] ?? 0) <= (hashes[best] ?? 0)) best = i;
    }
    if (best !== last) {
      result.push({ hash: hashes[best] ?? 0, pos: best });
      last = best;
    }
  }
  return result;
}

export const fingerprintText = (text: string) => fingerprints(tokenize(text));

export type Span = { start: number; end: number };

// Character ranges of `text` covered by fingerprints in `shared`, merged.
export function matchedSpans(text: string, shared: ReadonlySet<number>): Span[] {
  const tokens = tokenize(text);
  const covered = new Array<boolean>(tokens.length).fill(false);
  for (const print of fingerprints(tokens)) {
    if (!shared.has(print.hash)) continue;
    for (let i = print.pos; i < print.pos + SHINGLE && i < tokens.length; i++) covered[i] = true;
  }
  const spans: Span[] = [];
  for (let i = 0; i < tokens.length; i++) {
    if (!covered[i]) continue;
    const startToken = tokens[i]!;
    let j = i;
    while (j + 1 < tokens.length && covered[j + 1]) j++;
    spans.push({ start: startToken.start, end: tokens[j]!.end });
    i = j;
  }
  return spans;
}

// Share of the words of `text` inside matched passages, 0..1.
export function coverage(text: string, shared: ReadonlySet<number>) {
  const tokens = tokenize(text);
  if (tokens.length === 0) return 0;
  const covered = new Set<number>();
  for (const print of fingerprints(tokens)) {
    if (!shared.has(print.hash)) continue;
    for (let i = print.pos; i < print.pos + SHINGLE && i < tokens.length; i++) covered.add(i);
  }
  return covered.size / tokens.length;
}

export type ProcessSignal = "mostly_pasted" | "big_paste" | "too_fast" | "single_sitting";

export type ProcessSummary = {
  typedShare: number;
  largestPaste: number;
  pasteCount: number;
  activeMinutes: number;
  signals: ProcessSignal[];
};

// Reads the writing record of a submission. These are prompts for a conversation, not verdicts:
// pasting your own notes from another editor is normal.
export function summarizeProcess(process: WritingProcess, finalLength: number): ProcessSummary {
  const total = process.typed + process.pasted;
  const typedShare = total > 0 ? process.typed / total : 0;
  const largestPaste = process.pastes.reduce((max, paste) => Math.max(max, paste.chars), 0);
  const activeMinutes = Math.round(process.activeMs / 60_000);
  const signals: ProcessSignal[] = [];
  if (finalLength > 400 && total > 0 && process.pasted / total > 0.6) signals.push("mostly_pasted");
  if (finalLength > 400 && largestPaste > finalLength * 0.4) signals.push("big_paste");
  // Faster than about 60 characters a minute of active time for a long text.
  if (finalLength > 1500 && process.activeMs > 0 && finalLength / Math.max(1, activeMinutes) > 600) {
    signals.push("too_fast");
  }
  if (finalLength > 1500 && process.sessions <= 1) signals.push("single_sitting");
  return { typedShare, largestPaste, pasteCount: process.pastes.length, activeMinutes, signals };
}

// Sentences worth asking the author about in a short oral check, picked without any model:
// the longest sentences that carry numbers or definitions.
export function keySentences(text: string, count = 3) {
  const sentences = text
    .split(/(?<=[.!?…])\s+|\n+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.split(/\s+/).length >= 6);
  const scored = sentences.map((sentence, index) => ({
    sentence,
    index,
    score:
      sentence.length +
      (/\d/.test(sentence) ? 60 : 0) +
      (/(—|это|потому|поэтому|следовательно|because|therefore)/i.test(sentence) ? 30 : 0),
  }));
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .sort((a, b) => a.index - b.index)
    .map((item) => item.sentence);
}
