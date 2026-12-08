import { createFileRoute, notFound } from "@tanstack/react-router";
import { z } from "zod";

import { AieLesson } from "@/components/lms/aie-lesson";
import { EngPageSkeleton } from "@/components/lms/eng-skeleton";
import { lmsStrings } from "@/lms/strings";

// The tabs of a lesson (components/lms/aie-lesson.tsx), listed here because route options are not
// code-split.
const tabs = ["theory", "practice", "product", "quiz"] as const;

export const Route = createFileRoute("/engineering/$lessonId")({
  validateSearch: z.object({ tab: z.enum(tabs).optional() }),
  // Rendered in the browser only: the Worker carries no lesson text (lib/aie.ts).
  ssr: false,
  pendingComponent: EngPageSkeleton,
  // The lesson text comes in the reader's language only; the import is dynamic so that the route
  // tree every page loads carries none of it.
  loader: async ({ params, context }) => {
    const { lessonPage } = await import("@/lib/aie");
    const page = await lessonPage(context.locale, params.lessonId);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData, match }) => {
    const e = lmsStrings[match.context.locale].engineering;
    const lesson = loaderData ? loaderData.outline.lessons[loaderData.lessonId] : undefined;
    const title = lesson ? `${lesson.title} — ${e.nav.section}` : e.meta.title;
    return {
      meta: [
        { title },
        { name: "description", content: lesson?.goal ?? e.meta.description },
        { property: "og:title", content: title },
      ],
    };
  },
  component: LessonRoute,
});

function LessonRoute() {
  const { lessonId, outline, text, review } = Route.useLoaderData();
  const { tab } = Route.useSearch();
  return (
    <AieLesson
      key={lessonId}
      lessonId={lessonId}
      outline={outline}
      text={text}
      review={review}
      tab={tab ?? "theory"}
    />
  );
}
