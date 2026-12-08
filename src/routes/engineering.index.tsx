import { createFileRoute, notFound } from "@tanstack/react-router";
import { z } from "zod";

import { AieCourse } from "@/components/lms/aie-course";
import { EngPageSkeleton } from "@/components/lms/eng-skeleton";
import { lmsStrings } from "@/lms/strings";

// The tabs of the course page (components/lms/aie-course.tsx). Route options are not code-split,
// so they are listed here instead of imported from the component.
const tabs = ["lessons", "plan", "materials", "path"] as const;

export const Route = createFileRoute("/engineering/")({
  validateSearch: z.object({ tab: z.enum(tabs).optional() }),
  // Rendered in the browser only: the Worker carries no course text (lib/aie.ts).
  ssr: false,
  pendingComponent: EngPageSkeleton,
  // Dynamic import: the outline in the reader's language loads with this page, not with the
  // route tree that every page of the site carries.
  loader: async ({ context }) => {
    const { coursePage } = await import("@/lib/aie");
    const page = await coursePage(context.locale);
    if (!page) throw notFound();
    return page;
  },
  head: ({ match }) => {
    const e = lmsStrings[match.context.locale].engineering;
    return {
      meta: [
        { title: e.meta.title },
        { name: "description", content: e.meta.description },
        { property: "og:title", content: e.meta.title },
      ],
    };
  },
  component: CourseRoute,
});

function CourseRoute() {
  const { outline } = Route.useLoaderData();
  const { tab } = Route.useSearch();
  return <AieCourse outline={outline} tab={tab ?? "lessons"} />;
}
