// Classes and helpers shared by the slides of the module decks (module-deck.tsx) and of the lessons'
// own presentations (lesson-deck.tsx). Sizes follow the deck's unit (--u).
import type { CSSProperties } from "react";

export const panel =
  "rounded-2xl border border-deck-line p-[clamp(0.9rem,calc(var(--u)*1.4),2.1rem)]";

export const chip =
  "flex size-[1.5em] shrink-0 items-center justify-center rounded-full bg-deck-ink font-display font-bold text-deck-bg";

export const cardLabel = "deck-small font-semibold uppercase tracking-[0.08em] text-deck-glow";

// The order in which the pieces of a slide appear.
export const at = (order: number) => ({ "--i": order }) as CSSProperties;
