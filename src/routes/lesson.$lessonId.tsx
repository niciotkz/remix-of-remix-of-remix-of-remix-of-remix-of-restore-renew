import { createFileRoute, notFound, useRouter } from "@tanstack/react-router";
import { z } from "zod";

import { EngPageSkeleton } from "@/components/lms/eng-skeleton";
import { ProtoLesson } from "@/components/lms/proto-lesson";
import { englishLessonIds, getContent } from "@/content";
import { EnglishLessonProvider, useI18n } from "@/lib/i18n";
import { lessonTabs } from "@/lib/lesson-tabs";
import { getLessonEnglish, localeNames, saveLessonEnglish } from "@/lib/locale";
import { ui } from "@/lib/ui-strings";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/lesson/$lessonId")({
  // The lesson is laid out like a discipline: a header and tabs, the open one in `?tab=`.
  validateSearch: z.object({ tab: z.enum(lessonTabs).optional() }),
  // Rendered in the browser only, like the Engineering lessons: the practice of a lesson (its
  // puzzle and writing tasks) loads in the reader's language and never reaches the server bundle.
  ssr: false,
  pendingComponent: EngPageSkeleton,
  loader: async ({ params, context }) => {
    // A lesson opens in English when the reader chose it; English is also a site language, so the
    // switch only matters for the others.
    const english =
      context.locale !== "en" && englishLessonIds.has(params.lessonId) && getLessonEnglish();
    const locale = english ? "en" : context.locale;
    const lesson = getContent(locale).allLessons.find((item) => item.id === params.lessonId);
    if (!lesson) throw notFound();
    const { loadProtoSlides, loadProtoTasks } = await import("@/lib/proto-load");
    const [tasks, slides] = await Promise.all([loadProtoTasks(locale), loadProtoSlides(locale)]);
    return {
      ...lesson,
      english,
      tasks: tasks[lesson.id] ?? null,
      slides: slides[lesson.id] ?? null,
    };
  },
  head: ({ loaderData, match }) => {
    const strings = loaderData?.english ? ui.en : ui[match.context.locale];
    const t = strings.lesson;
    const title = t.numbered(loaderData?.num ?? 0, loaderData?.title ?? t.fallbackTitle);
    return {
      meta: [
        { title: `${title} | ${strings.brand}` },
        { name: "description", content: loaderData?.goal ?? t.fallbackDescription },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData?.goal ?? t.fallbackDescription },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: LessonPage,
});

function LessonPage() {
  const { tasks, slides, english, ...lesson } = Route.useLoaderData();
  const tab = Route.useSearch({ select: (search) => search.tab ?? "theory" });
  const { locale } = useI18n();
  return (
    <EnglishLessonProvider value={english}>
      <div lang={english ? "en" : locale}>
        <ProtoLesson
          key={lesson.id}
          lesson={lesson}
          tasks={tasks}
          slides={slides}
          tab={tab}
          extra={
            locale !== "en" &&
            englishLessonIds.has(lesson.id) && <LessonLanguage english={english} />
          }
        />
      </div>
    </EnglishLessonProvider>
  );
}

// Switches a lesson that has a translation between the site language and English.
function LessonLanguage({ english }: { english: boolean }) {
  const router = useRouter();
  const { locale } = useI18n();
  const choose = (next: boolean) => {
    if (next === english) return;
    saveLessonEnglish(next);
    void router.invalidate();
  };
  const option = (active: boolean) =>
    cn(
      "press min-h-8 rounded-lg px-2.5 text-xs font-semibold transition-colors duration-150",
      active
        ? "bg-background text-foreground shadow-sm"
        : "text-muted-foreground hover:text-foreground",
    );
  return (
    <div
      role="group"
      aria-label={ui[english ? "en" : locale].chrome.languageLabel}
      className="ml-auto flex items-center rounded-[10px] bg-secondary p-0.5"
    >
      <button
        type="button"
        aria-pressed={!english}
        onClick={() => choose(false)}
        className={option(!english)}
      >
        {localeNames[locale]}
      </button>
      <button
        type="button"
        aria-pressed={english}
        onClick={() => choose(true)}
        lang="en"
        className={option(english)}
      >
        EN
      </button>
    </div>
  );
}
