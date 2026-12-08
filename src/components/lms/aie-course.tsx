// Proto AI Engineering, the AI engineering course (/engineering): a header with the progress, then
// the tabs Уроки (five modules of three lessons, each module ending with its gate), Программа
// курса (outcomes, weeks, the midterms and the exam, grading, AI levels), Материалы (sources by
// kind) and Путь в продакшен (the checklists of every product step, which add up to the Production
// Readiness Review). Also the dashboard's «Продолжить» card.
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenCheck,
  CalendarRange,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flag,
  GraduationCap,
  Library,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { Fragment, useEffect, useState } from "react";

import { AiLevelBadge, ProgressBar } from "@/components/lms/campus-ui";
import {
  badgeClass,
  courseTitleClass,
  sectionTitleClass,
  tabClass,
  tabListClass,
} from "@/components/lms/course-tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { aieMaterials, type AieMaterialKind } from "@/content/aie-materials";
import type { AieOutline } from "@/content/eng-lessons";
import {
  aieLessons,
  courseProgress,
  LAST_WEEK,
  lessonState,
  lessonsOfModule,
  loadOutline,
  MODULE_COUNT,
  nextLesson,
  semesterOfModule,
  semesterOfWeek,
  semesterWeeks,
} from "@/lib/aie";
import { AIE_CREDITS, AIE_ID, productMark } from "@/lib/engineering-marks";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { defaultInstitution } from "@/lms/campus";
import { useLms } from "@/lms/client";

export const aieTabs = ["lessons", "plan", "materials", "path"] as const;
export type AieTab = (typeof aieTabs)[number];

const tabIcon: Readonly<Record<AieTab, LucideIcon>> = {
  lessons: GraduationCap,
  plan: CalendarRange,
  materials: Library,
  path: Rocket,
};

const WEEKS = LAST_WEEK;
// AI Assessment Scale levels: the lesson tasks and the product step (src/content/aie-code.ts).
const AI_TASKS = aieLessons[0]?.ai ?? 2;
const AI_PRODUCT = 4;

// The course's progress lives in the marks of one id (lib/engineering-marks.ts).
export function useAie() {
  const { progress, hydrated, setStep } = useLms();
  const steps = progress.steps[AIE_ID] ?? [];
  const mark = (stepId: string, done: boolean) => void setStep(AIE_ID, stepId, done);
  return { steps, hydrated, mark };
}

export function AieCourse({ outline, tab }: { outline: AieOutline; tab: AieTab }) {
  const { lms } = useI18n();
  const e = lms.engineering;
  const { steps, hydrated } = useAie();
  const progress = courseProgress(steps);
  const next = nextLesson(steps);
  const started = steps.length > 0;
  const reveal = cn("transition-opacity duration-150", hydrated ? "opacity-100" : "opacity-0");
  const target = next ?? aieLessons[0];

  return (
    <article className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-primary">
              {e.course.stage}
            </span>
            <span className={badgeClass}>{e.nav.section}</span>
          </div>
          <h1 className={courseTitleClass}>{e.course.title}</h1>
          <p className="mt-2.5 max-w-[68ch] text-pretty text-muted-foreground sm:text-lg">
            {e.course.lead}
          </p>
          <p className="mt-3 text-sm font-semibold text-foreground">
            {e.course.facts(WEEKS, AIE_CREDITS)}
          </p>
        </div>
        {target && (
          <Link
            to="/engineering/$lessonId"
            params={{ lessonId: target.id }}
            className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {!hydrated || !started ? e.course.start : next ? e.course.continue : e.course.finished}
            <ArrowRight className="size-4" />
          </Link>
        )}
      </header>

      <section className="grid gap-4 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] md:grid-cols-[1fr_1fr_minmax(0,1.2fr)]">
        <div className={reveal}>
          <p className="text-sm font-semibold text-foreground">
            {e.course.lessonsDone(progress.done, progress.total)}
          </p>
          <ProgressBar value={progress.done / progress.total} className="mt-2" />
        </div>
        <div className={reveal}>
          <p className="text-sm font-semibold text-foreground">
            {e.course.productDone(progress.product, progress.productTotal)}
          </p>
          <ProgressBar value={progress.product / progress.productTotal} className="mt-2" />
        </div>
        <p className="text-pretty text-sm text-muted-foreground">
          {e.course.before}{" "}
          <Link to="/course" className="font-semibold text-primary hover:underline">
            {e.course.toProto}
          </Link>
        </p>
      </section>

      <div role="tablist" aria-label={e.course.title} className={tabListClass}>
        {aieTabs.map((item) => {
          const Icon = tabIcon[item];
          const selected = item === tab;
          return (
            <Link
              key={item}
              role="tab"
              aria-selected={selected}
              to="/engineering"
              search={{ tab: item }}
              replace
              resetScroll={false}
              className={tabClass(selected)}
            >
              <Icon className="size-4" />
              {e.course.tabs[item]}
            </Link>
          );
        })}
      </div>

      <div role="tabpanel">
        {tab === "lessons" && <Lessons outline={outline} />}
        {tab === "plan" && <Plan outline={outline} />}
        {tab === "materials" && <Materials outline={outline} />}
        {tab === "path" && <Path outline={outline} />}
      </div>
    </article>
  );
}

function Lessons({ outline }: { outline: AieOutline }) {
  const { lms } = useI18n();
  const e = lms.engineering;
  const { steps, hydrated } = useAie();
  return (
    <div className="space-y-8">
      {outline.modules.map((mod, m) => (
        <Fragment key={mod.title}>
          {(m === 0 || semesterOfModule(m - 1) !== semesterOfModule(m)) && (
            <SemesterTitle
              index={semesterOfModule(m)}
              title={outline.semesters[semesterOfModule(m)]?.title}
            />
          )}
          <section aria-labelledby={`module-${m}`} className="space-y-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {e.course.module(m + 1)}
              </p>
              <h3 id={`module-${m}`} className={sectionTitleClass}>
                {mod.title}
              </h3>
              <p className="mt-1 max-w-[72ch] text-pretty text-sm text-muted-foreground">
                {mod.lead}
              </p>
            </div>
            <ol className="space-y-2">
              {lessonsOfModule(m).map((lesson) => {
                const text = outline.lessons[lesson.id];
                const state = lessonState(steps, lesson);
                return (
                  <li key={lesson.id}>
                    <Link
                      to="/engineering/$lessonId"
                      params={{ lessonId: lesson.id }}
                      className="press flex items-start gap-4 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)] transition-colors duration-150 hover:border-primary/40"
                    >
                      <span
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold tabular-nums",
                          hydrated && state.done
                            ? "bg-success text-white"
                            : "bg-primary/10 text-primary",
                        )}
                      >
                        {hydrated && state.done ? (
                          <Check className="size-4" strokeWidth={3} />
                        ) : (
                          lesson.week
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display font-bold text-foreground">
                          {text?.title}
                        </span>
                        <span className="mt-0.5 block text-pretty text-sm text-muted-foreground">
                          {text?.goal}
                        </span>
                        <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                          <span>{e.course.week(lesson.week)}</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="size-3.5" />
                            {e.course.minutes(lesson.minutes)}
                          </span>
                          {hydrated && state.quiz && (
                            <span className="font-semibold text-success">
                              {e.course.quizPassed}
                            </span>
                          )}
                        </span>
                      </span>
                      <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground" />
                    </Link>
                  </li>
                );
              })}
            </ol>
            <p className="flex items-start gap-2 rounded-xl bg-secondary/60 px-4 py-3 text-pretty text-sm text-foreground">
              <Flag className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>
                <span className="font-semibold">{e.course.gate}:</span> {mod.gate}
              </span>
            </p>
          </section>
        </Fragment>
      ))}
    </div>
  );
}

// The title of a semester above its modules: two semesters of 15 weeks (lib/aie.ts).
function SemesterTitle({ index, title }: { index: number; title: string | undefined }) {
  const { lms } = useI18n();
  return (
    <div className="border-b border-border pb-3 pt-2">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
        {lms.engineering.course.semester(index + 1)}
      </p>
      <h2 className="mt-0.5 text-balance font-display text-xl font-extrabold tracking-[-0.015em] text-foreground sm:text-2xl">
        {title}
      </h2>
    </div>
  );
}

function Plan({ outline }: { outline: AieOutline }) {
  const { lms } = useI18n();
  const e = lms.engineering;
  const periods = lms.campus.periodNames;
  const admission = Math.round(defaultInstitution.admissionWeight * 100);
  const semesters = outline.semesters.map((semester, s) => {
    const weeks = semesterWeeks(s);
    return {
      title: semester.title,
      checkpoints: [
        { name: periods.rk1, after: weeks.rk1, text: semester.rk1 },
        { name: periods.rk2, after: weeks.last, text: semester.rk2 },
        { name: periods.exam, after: weeks.last, text: semester.exam },
      ],
    };
  });
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h2 className={sectionTitleClass}>
          <BookOpenCheck className="size-5 text-primary" />
          {e.plan.title}
        </h2>
        <p className="max-w-[72ch] text-pretty text-muted-foreground">{e.plan.lead}</p>
        <h3 className="pt-2 font-display font-bold text-foreground">{e.plan.outcomes}</h3>
        <ul className="space-y-1.5">
          {outline.outcomes.map((line) => (
            <li key={line} className="flex items-start gap-2.5 text-pretty text-foreground">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
              {line}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={sectionTitleClass}>
          <CalendarRange className="size-5 text-primary" />
          {e.plan.weeks}
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
          <table className="w-full text-sm">
            <tbody>
              {aieLessons.map((lesson, i) => (
                <Fragment key={lesson.id}>
                  {(i === 0 ||
                    semesterOfWeek(aieLessons[i - 1]?.week ?? 1) !==
                      semesterOfWeek(lesson.week)) && (
                    <tr className="border-b border-border bg-secondary/60">
                      <th
                        colSpan={3}
                        scope="colgroup"
                        className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-primary"
                      >
                        {e.course.semester(semesterOfWeek(lesson.week) + 1)} ·{" "}
                        {outline.semesters[semesterOfWeek(lesson.week)]?.title}
                      </th>
                    </tr>
                  )}
                  <tr className="border-b border-border last:border-0">
                    <td className="whitespace-nowrap px-4 py-2.5 tabular-nums text-muted-foreground">
                      {e.course.week(lesson.week)}
                    </td>
                    <td className="px-4 py-2.5 text-muted-foreground">
                      {outline.modules[lesson.module]?.title}
                    </td>
                    <td className="px-4 py-2.5 font-semibold text-foreground">
                      <Link
                        to="/engineering/$lessonId"
                        params={{ lessonId: lesson.id }}
                        className="hover:text-primary"
                      >
                        {outline.lessons[lesson.id]?.title}
                      </Link>
                    </td>
                  </tr>
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className={sectionTitleClass}>
          <Flag className="size-5 text-primary" />
          {e.plan.checkpoints}
        </h2>
        {semesters.map((semester, s) => (
          <div key={semester.title} className="space-y-2">
            <h3 className="font-display font-bold text-foreground">
              {e.course.semester(s + 1)} · {semester.title}
            </h3>
            <div className="grid gap-3 md:grid-cols-3">
              {semester.checkpoints.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)]"
                >
                  <p className="font-display font-bold text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{e.plan.after(item.after)}</p>
                  <p className="mt-2 text-pretty text-sm text-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
        <p className="text-pretty text-sm text-foreground">
          {e.plan.grading(admission, 100 - admission)}.{" "}
          {e.plan.gradingNote(defaultInstitution.admissionMin, defaultInstitution.examMin)}
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{e.plan.ai}:</span>
          <span className="inline-flex items-center gap-1.5">
            {e.plan.aiTasks}
            <AiLevelBadge level={AI_TASKS} />
          </span>
          <span className="inline-flex items-center gap-1.5">
            {e.plan.aiProduct}
            <AiLevelBadge level={AI_PRODUCT} />
          </span>
        </div>
      </section>
    </div>
  );
}

const kinds: readonly AieMaterialKind[] = ["book", "course", "guide", "standard", "law"];

// A source's title: a law's name is interface text, the rest keep their original titles.
export function useMaterialTitle() {
  const { lms } = useI18n();
  const laws = lms.engineering.materials.laws as Readonly<Record<string, string>>;
  return (kind: AieMaterialKind, title: string) =>
    kind === "law" ? (laws[title] ?? title) : title;
}

function Materials({ outline }: { outline: AieOutline }) {
  const { lms } = useI18n();
  const e = lms.engineering;
  const titleOf = useMaterialTitle();
  return (
    <div className="space-y-8">
      <div>
        <h2 className={sectionTitleClass}>
          <Library className="size-5 text-primary" />
          {e.materials.title}
        </h2>
        <p className="mt-1 max-w-[72ch] text-pretty text-muted-foreground">{e.materials.lead}</p>
      </div>
      {kinds.map((kind) => {
        const items = aieMaterials.filter((item) => item.kind === kind);
        if (items.length === 0) return null;
        return (
          <section key={kind} className="space-y-2">
            <h3 className="font-display font-bold text-foreground">{e.materials.kinds[kind]}</h3>
            <ul className="space-y-2">
              {items.map((item) => (
                <li
                  key={item.url}
                  className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)]"
                >
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-start gap-1.5 font-semibold text-foreground hover:text-primary"
                  >
                    {titleOf(item.kind, item.title)}
                    <ExternalLink className="mt-1 size-3.5 shrink-0" />
                  </a>
                  <p className="text-sm text-muted-foreground">
                    {item.by} · {item.year}
                  </p>
                  <p className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="text-muted-foreground">{e.materials.lessons}:</span>
                    {item.lessons.map((id) => (
                      <Link
                        key={id}
                        to="/engineering/$lessonId"
                        params={{ lessonId: id }}
                        className="rounded-full bg-secondary px-2 py-0.5 text-secondary-foreground hover:bg-accent"
                      >
                        {outline.lessons[id]?.title}
                      </Link>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

function Path({ outline }: { outline: AieOutline }) {
  const { lms } = useI18n();
  const e = lms.engineering;
  const { steps, hydrated, mark } = useAie();
  const progress = courseProgress(steps);
  return (
    <div className="space-y-8">
      <div>
        <h2 className={sectionTitleClass}>
          <Rocket className="size-5 text-primary" />
          {e.path.title}
        </h2>
        <p className="mt-1 max-w-[72ch] text-pretty text-muted-foreground">{e.path.lead}</p>
        <div
          className={cn(
            "mt-3 flex max-w-md items-center gap-3 transition-opacity duration-150",
            hydrated ? "opacity-100" : "opacity-0",
          )}
        >
          <ProgressBar value={progress.product / progress.productTotal} className="flex-1" />
          <span className="text-xs tabular-nums text-muted-foreground">
            {e.path.done(progress.product, progress.productTotal)}
          </span>
        </div>
      </div>
      {Array.from({ length: MODULE_COUNT }, (_, m) => (
        <section key={m} className="space-y-3">
          <h3 className="font-display font-bold text-foreground">
            {e.course.module(m + 1)} · {outline.modules[m]?.title}
          </h3>
          {lessonsOfModule(m).map((lesson) => {
            const text = outline.lessons[lesson.id];
            const state = lessonState(steps, lesson);
            return (
              <div
                key={lesson.id}
                className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-foreground">
                    <span className="mr-2 text-muted-foreground">{e.course.week(lesson.week)}</span>
                    {text?.title}
                  </p>
                  <Link
                    to="/engineering/$lessonId"
                    params={{ lessonId: lesson.id }}
                    search={{ tab: "product" }}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  >
                    {e.path.open}
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
                <ul className="mt-2 space-y-0.5">
                  {(text?.checklist ?? []).map((item, i) => {
                    const checked = hydrated && Boolean(state.product[i]);
                    return (
                      <li key={item}>
                        <label className="flex cursor-pointer items-start gap-3 rounded-xl px-2 py-1.5 transition-colors duration-150 hover:bg-secondary/60">
                          <Checkbox
                            checked={checked}
                            onCheckedChange={(value) =>
                              mark(productMark(lesson.id, i), value === true)
                            }
                            className="mt-0.5"
                          />
                          <span
                            className={cn(
                              "min-w-0 text-pretty text-sm",
                              checked ? "text-muted-foreground" : "text-foreground",
                            )}
                          >
                            {item}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
          <p className="flex items-start gap-2 rounded-xl bg-secondary/60 px-4 py-3 text-pretty text-sm text-foreground">
            <Flag className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>
              <span className="font-semibold">{e.course.gate}:</span> {outline.modules[m]?.gate}
            </span>
          </p>
        </section>
      ))}
    </div>
  );
}

// The dashboard card for a student who has started the course: the progress and the next lesson.
// The lesson titles come with the outline, loaded after the card shows.
export function AieContinue() {
  const { lms, contentLocale } = useI18n();
  const e = lms.engineering;
  const { steps } = useAie();
  const [outline, setOutline] = useState<AieOutline | null>(null);
  useEffect(() => {
    let live = true;
    void loadOutline(contentLocale).then((value) => {
      if (live) setOutline(value);
    });
    return () => {
      live = false;
    };
  }, [contentLocale]);
  const progress = courseProgress(steps);
  const next = nextLesson(steps);
  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {e.dash.title}
          </p>
          <p className="mt-1 font-display text-lg font-bold text-foreground">{e.dash.lead}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {e.course.lessonsDone(progress.done, progress.total)} ·{" "}
            {e.course.productDone(progress.product, progress.productTotal)}
          </p>
          {next && outline && (
            <p className="mt-2 text-sm text-foreground">
              <span className="text-muted-foreground">{e.dash.next}:</span>{" "}
              <span className="font-semibold">{outline.lessons[next.id]?.title}</span>
            </p>
          )}
        </div>
        {next ? (
          <Link
            to="/engineering/$lessonId"
            params={{ lessonId: next.id }}
            className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {e.dash.continue}
            <ArrowRight className="size-4" />
          </Link>
        ) : (
          <Link
            to="/engineering"
            className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {e.course.finished}
            <ArrowRight className="size-4" />
          </Link>
        )}
      </div>
      <ProgressBar value={progress.done / progress.total} className="mt-4" />
    </section>
  );
}
