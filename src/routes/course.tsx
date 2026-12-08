import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Bot,
  CalendarRange,
  Check,
  FileText,
  GraduationCap,
  Library,
  Lightbulb,
  NotebookText,
  PackageCheck,
  Presentation,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { z } from "zod";

import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useLms } from "@/lms/client";
import { ui } from "@/lib/ui-strings";

// The course page is laid out like a discipline of Proto AI Engineering: the header, the progress
// and four tabs: the lessons by module, the programme (syllabus, grading, safety), the materials
// and the projects (the tracks and, for a student, the hand-in).
const tabs = ["lessons", "plan", "materials", "projects"] as const;
type Tab = (typeof tabs)[number];

const tabIcon: Readonly<Record<Tab, LucideIcon>> = {
  lessons: GraduationCap,
  plan: CalendarRange,
  materials: Library,
  projects: Sparkles,
};

export const Route = createFileRoute("/course")({
  validateSearch: z.object({ tab: z.enum(tabs).optional() }),
  head: ({ match }) => {
    const t = ui[match.context.locale].home;
    return {
      meta: [
        { title: t.metaTitle },
        { name: "description", content: t.metaDescription },
        { property: "og:title", content: t.metaTitle },
        { property: "og:description", content: t.ogDescription },
      ],
    };
  },
  component: CoursePage,
});

const sectionTitle =
  "flex items-center gap-2 font-display text-lg font-bold tracking-[-0.01em] text-foreground";

// This page is opened many times a day, so only colour reacts to the pointer. Progress is data:
// it is drawn in its final state and fades in once, when the reader's own numbers have arrived.
function usePlan() {
  const { content } = useI18n();
  const { progress, hydrated, status } = useLms();
  const trackId = status.user?.trackId ?? "full";
  const track = content.tracks.find((item) => item.id === trackId) ?? content.tracks[0];
  const inTrack = new Set<string>(track?.moduleIds ?? []);
  const isDone = (lessonId: string) => Boolean(progress.completed[lessonId]);
  const lessons = content.modules
    .filter((mod) => inTrack.has(mod.id))
    .flatMap((mod) => mod.lessons);
  const done = lessons.filter((lesson) => isDone(lesson.id)).length;
  const next = hydrated ? lessons.find((lesson) => !isDone(lesson.id)) : undefined;
  return { track, inTrack, isDone, lessons, done, next, hydrated };
}

function ProgressCard() {
  const { t, lms, content } = useI18n();
  const { inTrack, isDone, lessons, done, next, hydrated } = usePlan();
  const total = lessons.length;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  const finished = hydrated && total > 0 && done === total;
  const reveal = cn("transition-opacity duration-150", hydrated ? "opacity-100" : "opacity-0");

  return (
    <section className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] sm:p-6">
      <div className="flex min-h-16 flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className={cn("shrink-0", reveal)}>
          <p className="text-sm text-muted-foreground">{lms.dashboard.progress}</p>
          <p className="mt-1 flex items-baseline gap-2.5">
            <span className="font-display text-[2.5rem] font-extrabold leading-none tracking-[-0.03em] tabular-nums text-foreground">
              {percent}%
            </span>
            <span className="text-sm tabular-nums text-muted-foreground">
              {lms.dashboard.lessonsOf(done, total)}
            </span>
          </p>
        </div>

        <div className={cn("min-w-0", reveal)}>
          {next && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <div className="min-w-0 md:max-w-[26rem] md:text-right">
                <p className="text-sm text-muted-foreground">{lms.dashboard.nextLesson}</p>
                <p className="mt-0.5 text-pretty font-semibold leading-snug text-foreground">
                  {t.lesson.numbered(next.num, next.title)}
                </p>
              </div>
              <Link
                to="/lesson/$lessonId"
                params={{ lessonId: next.id }}
                className="press group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                {done === 0 ? lms.dashboard.start : lms.dashboard.continue}
                <ArrowRight className="size-4 shrink-0" />
              </Link>
            </div>
          )}
          {finished && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <p className="flex items-center gap-2 font-semibold text-success">
                <Check className="size-5 shrink-0" strokeWidth={3} />
                {lms.dashboard.trackDone}
              </p>
              <Link
                to="/certificate"
                className="press inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                {lms.nav.certificate}
                <ArrowRight className="size-4 shrink-0" />
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* The whole course to scale: one block per lesson, as wide as its hours. */}
      <div
        role="img"
        aria-label={lms.dashboard.lessonsOf(done, total)}
        className="mt-6 flex gap-2.5"
      >
        {content.modules.map((mod) => {
          const active = inTrack.has(mod.id);
          return (
            <div key={mod.id} className="min-w-0" style={{ flexGrow: mod.hours, flexBasis: 0 }}>
              <p className="mb-2 truncate text-xs font-semibold text-muted-foreground">
                <span className={active ? "text-foreground" : undefined}>{mod.code}</span>
                <span className="ml-1.5 hidden font-normal tabular-nums md:inline">
                  {lms.course.hours(mod.hours)}
                </span>
              </p>
              <div className="flex gap-[3px]">
                {mod.lessons.map((lesson) => (
                  <span
                    key={lesson.id}
                    style={{ flexGrow: lesson.hours, flexBasis: 0 }}
                    className={cn(
                      "h-2.5 rounded-[3px] transition-colors duration-150",
                      !active
                        ? "bg-[repeating-linear-gradient(135deg,var(--border)_0_2px,transparent_2px_5px)]"
                        : hydrated && isDone(lesson.id)
                          ? "bg-primary"
                          : next?.id === lesson.id
                            ? "bg-primary/30 shadow-[0_0_0_1.5px_var(--primary)]"
                            : "bg-secondary",
                    )}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ModuleRow({ moduleId }: { moduleId: string }) {
  const { t, lms, content } = useI18n();
  const { track, inTrack, isDone, next, hydrated } = usePlan();
  const mod = content.modules.find((item) => item.id === moduleId);
  if (!mod) return null;
  const active = inTrack.has(mod.id);
  const done = mod.lessons.filter((lesson) => isDone(lesson.id)).length;
  const complete = hydrated && done === mod.lessons.length;
  const focus = track?.focus[mod.id];

  return (
    <section
      id={mod.id}
      className="grid scroll-mt-20 gap-x-12 gap-y-4 border-t border-border py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-10"
    >
      {/* Stays beside the list while a long module scrolls past. */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
          <span
            className={cn(
              "flex items-center gap-1 font-semibold",
              active ? "text-primary" : "text-muted-foreground",
            )}
          >
            {complete && <Check className="size-4 shrink-0 text-success" strokeWidth={3} />}
            {mod.code}
          </span>
          <span className="tabular-nums text-muted-foreground">
            {lms.course.lessons(mod.lessons.length)} · {lms.course.hours(mod.hours)}
          </span>
          {!active && (
            <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
              {lms.course.notInTrack}
            </span>
          )}
          {hydrated && done > 0 && (
            <span className="text-xs font-medium tabular-nums text-success">
              {t.home.moduleDone(done, mod.lessons.length)}
            </span>
          )}
        </p>
        <Link to="/module/$moduleId" params={{ moduleId: mod.id }} className="group mt-2 block">
          <h2
            className={cn(
              "text-balance font-display text-xl font-bold leading-snug tracking-[-0.015em] transition-colors duration-150 group-hover:text-primary sm:text-2xl",
              active ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {mod.title}
          </h2>
          <p className="mt-1.5 text-pretty text-sm leading-relaxed text-muted-foreground">
            {mod.subtitle}
          </p>
        </Link>
        <p className="mt-3.5 max-w-[60ch] text-pretty text-sm leading-relaxed text-foreground">
          <span className="font-semibold">{t.home.resultLabel}</span> {mod.result}
        </p>
        {focus && (
          <p className="mt-3 flex max-w-[60ch] gap-2 text-sm leading-relaxed text-foreground">
            <Lightbulb className="mt-0.5 size-4 shrink-0 text-chart-4" />
            <span className="min-w-0 text-pretty">
              <span className="font-semibold">{lms.course.focus}:</span> {focus}
            </span>
          </p>
        )}
      </div>

      <ol className="-mx-3 lg:mt-5">
        {mod.lessons.map((lesson) => {
          const finished = hydrated && isDone(lesson.id);
          const upNext = next?.id === lesson.id;
          return (
            <li key={lesson.id}>
              <Link
                to="/lesson/$lessonId"
                params={{ lessonId: lesson.id }}
                className={cn(
                  "flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors duration-150 hover:bg-secondary/70 active:bg-secondary",
                  upNext && "bg-primary/[0.07] hover:bg-primary/10 active:bg-primary/15",
                )}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-end text-sm font-semibold tabular-nums">
                  {finished ? (
                    <>
                      <Check className="size-4 text-success" strokeWidth={3} />
                      <span className="sr-only">{lms.lesson.completed}</span>
                    </>
                  ) : (
                    <span className={upNext ? "text-primary" : "text-muted-foreground"}>
                      {lesson.num}
                    </span>
                  )}
                </span>
                <span
                  className={cn(
                    "min-w-0 flex-1 text-pretty leading-6",
                    upNext
                      ? "font-semibold text-foreground"
                      : active
                        ? "text-foreground"
                        : "text-muted-foreground",
                  )}
                >
                  {lesson.title}
                </span>
                {upNext && (
                  <span className="hidden shrink-0 text-xs font-semibold leading-6 text-primary sm:inline">
                    {lms.dashboard.nextLesson}
                  </span>
                )}
                <span className="shrink-0 text-sm leading-6 tabular-nums text-muted-foreground">
                  {lms.course.hours(lesson.hours)}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Assessment() {
  const { t, content } = useI18n();
  return (
    <div className="grid gap-x-12 gap-y-10 border-t border-border pt-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <section>
        <h2 className={sectionTitle}>
          <GraduationCap className="size-5 shrink-0 text-primary" />
          {t.home.gradingTitle}
        </h2>
        {/* 100 points to scale, in the order they are earned. */}
        <div aria-hidden className="mt-4 flex gap-[3px]">
          {content.grading.map(([item, points]) => (
            <span
              key={item}
              className="h-2.5 rounded-[3px] bg-primary/75"
              style={{ flexGrow: points, flexBasis: 0 }}
            />
          ))}
        </div>
        <ul className="mt-2 divide-y divide-border">
          {content.grading.map(([item, points, lesson]) => (
            <li
              key={item}
              className="grid grid-cols-[minmax(0,1fr)_auto_3.5rem] items-baseline gap-x-4 py-2.5 text-[0.95rem]"
            >
              <span className="text-pretty text-foreground">{item}</span>
              <span className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">
                {lesson}
              </span>
              <span className="whitespace-nowrap text-right font-semibold tabular-nums text-foreground">
                {t.home.points(points)}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className={sectionTitle}>
          <ShieldCheck className="size-5 shrink-0 text-primary" />
          {t.home.safetyTitle}
        </h2>
        <ol className="mt-4 space-y-3 text-[0.95rem] leading-relaxed text-foreground">
          {content.safetyRules.map((rule, i) => (
            <li key={rule} className="flex gap-3">
              <span className="w-4 shrink-0 text-right font-semibold tabular-nums text-muted-foreground">
                {i + 1}
              </span>
              <span className="min-w-0 text-pretty">{rule}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

const card =
  "press block rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] hover:bg-secondary/40";
const cardTitle = "mt-2.5 font-display text-lg font-bold tracking-[-0.01em] text-foreground";
const cardText = "mt-1 text-pretty text-sm leading-relaxed text-muted-foreground";

function Plan() {
  const { lms, content } = useI18n();
  return (
    <div className="space-y-10">
      <Link to="/syllabus" className={cn(card, "flex items-start gap-4")}>
        <NotebookText className="mt-0.5 size-6 shrink-0 text-primary" />
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg font-bold tracking-[-0.01em] text-foreground">
            {lms.nav.syllabus}
          </span>
          <span className={cn(cardText, "block")}>{content.syllabus.subtitle}</span>
        </span>
        <ArrowRight className="mt-1 size-5 shrink-0 text-muted-foreground" />
      </Link>
      <Assessment />
    </div>
  );
}

function Materials() {
  const { t, content } = useI18n();
  const decks = content.modules.filter((mod) => (mod.deck?.length ?? 0) > 0);
  // The chat with the model's insides lives in the lesson about LLMs.
  const simulator = content.allLessons.find((lesson) =>
    lesson.theory.some((block) => block.widget === "llm-simulator"),
  );
  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <Link to="/glossary" className={card}>
          <BookOpen className="size-5 text-primary" />
          <h3 className={cardTitle}>{t.home.glossaryTitle}</h3>
          <p className={cardText}>{t.home.glossaryText(content.glossary.length)}</p>
        </Link>
        <Link to="/templates" className={card}>
          <FileText className="size-5 text-primary" />
          <h3 className={cardTitle}>{t.home.templatesTitle}</h3>
          <p className={cardText}>{t.home.templatesText(content.templates.length)}</p>
        </Link>
        {simulator && (
          <Link to="/lesson/$lessonId" params={{ lessonId: simulator.id }} className={card}>
            <Bot className="size-5 text-primary" />
            <h3 className={cardTitle}>{t.simulator.title}</h3>
            <p className={cardText}>
              {t.simulator.kicker} · {t.lesson.numbered(simulator.num, simulator.title)}
            </p>
          </Link>
        )}
      </div>
      {decks.length > 0 && (
        <section>
          <h2 className={sectionTitle}>
            <Presentation className="size-5 shrink-0 text-primary" />
            {t.module.deck.title}
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {decks.map((mod) => (
              <li key={mod.id}>
                <Link
                  to="/module/$moduleId"
                  params={{ moduleId: mod.id }}
                  className={cn(card, "flex items-center gap-3")}
                >
                  <span className="rounded-md bg-primary/10 px-2 py-0.5 text-sm font-semibold text-primary">
                    {mod.code}
                  </span>
                  <span className="min-w-0 flex-1 text-pretty font-medium text-foreground">
                    {mod.title}
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function Projects() {
  const { lms, content } = useI18n();
  const { status } = useLms();
  const { track } = usePlan();
  const codes = (ids: readonly string[]) =>
    ids.map((id) => content.modules.find((mod) => mod.id === id)?.code ?? id).join(" · ");
  return (
    <div className="space-y-10">
      <section>
        <h2 className={sectionTitle}>
          <Sparkles className="size-5 shrink-0 text-primary" />
          {lms.tracks.title}
        </h2>
        <p className="mt-1.5 max-w-[70ch] text-pretty text-sm text-muted-foreground">
          {lms.tracks.subtitle}
        </p>
        <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {content.tracks.map((item) => {
            const current = item.id === track?.id;
            return (
              <li
                key={item.id}
                className={cn(
                  "rounded-2xl border bg-card p-5 shadow-[var(--shadow-card)]",
                  current ? "border-primary/40" : "border-transparent",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-bold tracking-[-0.01em] text-foreground">
                    {item.title}
                  </h3>
                  {current && (
                    <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                      {lms.tracks.current}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-semibold text-primary">{item.short}</p>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <p className="mt-3 text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">{lms.tracks.modules}:</span>{" "}
                  {codes(item.moduleIds)}
                </p>
              </li>
            );
          })}
        </ul>
        <Link
          to="/tracks"
          className="press mt-4 inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2.5 text-sm font-semibold text-secondary-foreground hover:bg-accent"
        >
          {lms.course.chooseTrack}
          <ArrowRight className="size-4 shrink-0" />
        </Link>
      </section>
      {status.user?.role === "student" && (
        <Link to="/handin" className={cn(card, "flex items-start gap-4")}>
          <PackageCheck className="mt-0.5 size-6 shrink-0 text-primary" />
          <span className="min-w-0 flex-1">
            <span className="block font-display text-lg font-bold tracking-[-0.01em] text-foreground">
              {lms.handin.title}
            </span>
            <span className={cn(cardText, "block")}>{lms.handin.subtitle}</span>
          </span>
          <ArrowRight className="mt-1 size-5 shrink-0 text-muted-foreground" />
        </Link>
      )}
    </div>
  );
}

function CoursePage() {
  const { lms, content } = useI18n();
  const { tab: requested } = Route.useSearch();
  const tab: Tab = requested ?? "lessons";
  const { track } = usePlan();
  const e = lms.engineering;
  const title = lms.landing.programs.items[0]?.title ?? lms.course.title;

  return (
    <article className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-primary">
              {lms.landing.path.stages[0]?.mark}
            </span>
            <span className="rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
              {lms.campus.nav.protoAi}
            </span>
          </div>
          <h1 className="mt-3 max-w-[30ch] text-balance font-display text-[clamp(1.7rem,3vw,2.5rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-foreground">
            {title}
          </h1>
          <p className="mt-2.5 max-w-[60ch] text-pretty text-muted-foreground sm:text-lg">
            {lms.course.subtitle}
          </p>
        </div>
        <Link
          to="/tracks"
          className="press inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2.5 text-sm font-semibold text-secondary-foreground hover:bg-accent"
        >
          <span className="font-normal opacity-70">{lms.course.yourTrack}:</span>
          {track?.title}
          <ArrowRight className="size-4 shrink-0" />
        </Link>
      </header>

      <ProgressCard />

      <div
        role="tablist"
        aria-label={title}
        className="flex gap-1 overflow-x-auto rounded-2xl border border-border bg-card p-1 shadow-[var(--shadow-card)]"
      >
        {tabs.map((item) => {
          const Icon = tabIcon[item];
          const selected = item === tab;
          return (
            <Link
              key={item}
              role="tab"
              aria-selected={selected}
              to="/course"
              search={{ tab: item }}
              replace
              resetScroll={false}
              className={cn(
                "press inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors duration-150",
                selected
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <Icon className="size-4" />
              {e.syllabus.tabs[item]}
            </Link>
          );
        })}
      </div>

      <div role="tabpanel">
        {tab === "lessons" &&
          content.modules.map((mod) => <ModuleRow key={mod.id} moduleId={mod.id} />)}
        {tab === "plan" && <Plan />}
        {tab === "materials" && <Materials />}
        {tab === "projects" && <Projects />}
      </div>
    </article>
  );
}
