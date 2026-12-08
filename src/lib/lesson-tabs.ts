// The tabs of a Proto AI lesson page (src/components/lms/proto-lesson.tsx), in their order. The
// lesson route checks its `?tab=` against this list; route options are not code-split, so the list
// lives here and not in the page component.
export const lessonTabs = [
  "theory",
  "practice",
  "project",
  "materials",
  "quiz",
  "discussion",
  // Only where the lesson has its own slides (src/content/proto-slides.ts).
  "presentation",
] as const;

export type LessonTab = (typeof lessonTabs)[number];
