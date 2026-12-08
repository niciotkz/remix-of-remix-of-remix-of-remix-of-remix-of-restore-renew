// The look of a page laid out like an Engineering discipline (/engineering/$disciplineId): the
// header and the tab bar. A Proto AI lesson (src/components/lms/proto-lesson.tsx) uses it; each page
// renders its own links, so the router keeps every address typed.
import { cn } from "@/lib/utils";

export const tabListClass =
  "flex gap-1 overflow-x-auto rounded-2xl border border-border bg-card p-1 shadow-[var(--shadow-card)]";

export const tabClass = (selected: boolean) =>
  cn(
    "press inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors duration-150",
    selected
      ? "bg-primary text-primary-foreground"
      : "text-muted-foreground hover:bg-secondary hover:text-foreground",
  );

// A section heading inside a tab, as on the discipline page.
export const sectionTitleClass =
  "flex items-center gap-2 font-display text-lg font-bold tracking-[-0.01em] text-foreground";

// The title of the page, the same size as a discipline's.
export const courseTitleClass =
  "mt-3 max-w-[30ch] text-balance font-display text-[clamp(1.7rem,3vw,2.5rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-foreground";

export const badgeClass = "rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground";
