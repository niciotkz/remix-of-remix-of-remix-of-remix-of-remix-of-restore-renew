// A lesson of the Proto AI course, laid out like a discipline of Proto AI Engineering: a header with
// the module, the hours and the lesson's progress, then tabs. Теория holds the goal and the theory
// by steps with a quick check after every step; Практика a puzzle that puts a process in order and
// two writing tasks on the running case checked in the browser; Ваш проект the student's own
// project (the workshop fields), the graded assignment and the checklist; Материалы the terms, the
// templates and the module's presentation; Тест the common mistakes and a quiz that brings back
// questions from earlier lessons; Обсуждение the lesson's discussion. Progress is the course's own:
// the tasks and the checklist are marks in the lesson's steps, the quiz is the lesson's quiz result
// and the button closes the lesson.
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Flag,
  FolderKanban,
  Home,
  Library,
  ListChecks,
  ListOrdered,
  MessagesSquare,
  PencilLine,
  Presentation,
  School,
  Target,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { Fragment, useMemo, type ReactNode } from "react";

import { CopyButton } from "@/components/copy-button";
import { TheoryBlockView } from "@/components/lesson-theory";
import { ProgressBar } from "@/components/lms/campus-ui";
import {
  badgeClass,
  courseTitleClass,
  sectionTitleClass,
  tabClass,
  tabListClass,
} from "@/components/lms/course-tabs";
import {
  LessonQuiz,
  ParsonsBlock,
  type QuizQuestion,
  WritingTask,
} from "@/components/lms/eng-lesson-ui";
import {
  AssignmentCallout,
  LessonCommunity,
  LessonStatusBar,
} from "@/components/lms/lesson-extras";
import { LessonDeck } from "@/components/lms/lesson-deck";
import { CaseExample, QuickCheck, WorkFields } from "@/components/lms/lesson-workshop";
import { LlmSimulator } from "@/components/llm-simulator";
import { Checkbox } from "@/components/ui/checkbox";
import type { getContent } from "@/content";
import type { ProtoLessonTasks } from "@/content/proto-tasks";
import type { DeckSlide, TheoryBlock } from "@/content/types";
import { useProgress } from "@/hooks/use-progress";
import { useI18n } from "@/lib/i18n";
import { checkId, lessonFlow, quizPassed, type StepStage } from "@/lib/lesson-flow";
import { lessonTabs, type LessonTab } from "@/lib/lesson-tabs";
import { protoTaskMark, protoTaskMarks } from "@/lib/proto-marks";
import { protoLessonProgress } from "@/lib/proto-progress";
import { cn } from "@/lib/utils";
import { useAnswers } from "@/lms/answers";

type CourseLesson = ReturnType<typeof getContent>["allLessons"][number];

const tabIcon: Readonly<Record<LessonTab, LucideIcon>> = {
  theory: BookOpenCheck,
  practice: PencilLine,
  project: FolderKanban,
  materials: Library,
  quiz: ListChecks,
  discussion: MessagesSquare,
  presentation: Presentation,
};

const iconClass = "size-5 shrink-0 text-primary";

// Earlier lessons whose quiz questions come back: two and five lessons back.
const reviewDistances = [2, 5];

function Blocks({ blocks, title }: { blocks: readonly TheoryBlock[]; title?: string }) {
  const { contentLocale } = useI18n();
  return blocks.map((block, i) => (
    <Fragment key={`${block.h}-${i}`}>
      <TheoryBlockView block={block} heading={block.h !== title} />
      {/* The chat's language is part of its state, so a language switch starts it over. */}
      {block.widget === "llm-simulator" && <LlmSimulator key={contentLocale} />}
    </Fragment>
  ));
}

function Bullets({
  items,
  icon,
  title,
}: {
  items: readonly string[];
  icon: ReactNode;
  title: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-background p-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
        {icon}
        {title}
      </p>
      <ul className="mt-2.5 space-y-2 text-sm sm:text-base">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
            <span className="min-w-0 text-pretty text-foreground">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProtoLesson({
  lesson,
  tasks,
  slides,
  tab: requested,
  extra,
}: {
  lesson: CourseLesson;
  tasks: ProtoLessonTasks | null;
  // The lesson's own presentation; without it the lesson has no Презентация tab.
  slides: readonly DeckSlide[] | null;
  tab: LessonTab;
  // The switch between the site language and English, where the lesson has a translation.
  extra?: ReactNode;
}) {
  const { t, lms, content, contentLocale } = useI18n();
  const e = lms.engineering;
  const f = t.lesson.flow;
  const { state, hydrated, toggleCompleted, recordQuiz, setStep } = useProgress();
  const work = useAnswers(lesson.id);
  const flow = useMemo(() => lessonFlow(lesson, contentLocale), [lesson, contentLocale]);

  const lessons = content.allLessons;
  const index = lessons.findIndex((item) => item.id === lesson.id);
  const next = lessons[index + 1];
  const mod = content.modules.find((item) => item.id === lesson.moduleId);
  const studio = content.studio[lesson.id] ?? [];
  const checks = content.checks[lesson.id] ?? [];
  const marks = state.steps[lesson.id] ?? [];
  const done = Boolean(state.completed[lesson.id]);
  const progress = protoLessonProgress(lesson, state);
  const reveal = cn("transition-opacity duration-150", hydrated ? "opacity-100" : "opacity-0");
  const mark = (stepId: string, value: boolean) => void setStep(lesson.id, stepId, value);

  // A lesson written as a route of steps keeps them as the parts of its theory and its project;
  // a lesson without steps reads its theory as one list.
  const intro = flow ? (flow.find((stage) => stage.kind === "intro")?.blocks ?? []) : lesson.theory;
  const steps = (flow ?? []).filter((stage): stage is StepStage => stage.kind === "step");
  const after = flow?.find((stage) => stage.kind === "tools")?.blocks ?? [];
  const checklist = lesson.checklist ?? [];
  const own = lesson.templates ?? [];
  const templates = own.concat(
    content.templates.filter(
      (item) => item.lessonId === lesson.id && !own.some((mine) => mine.name === item.name),
    ),
  );

  // The lesson's own questions, then one question from each of two earlier lessons.
  const questions: QuizQuestion[] = [
    ...lesson.quiz.map((item) => ({ ...item })),
    ...reviewDistances.flatMap((distance, k) => {
      const source = index - distance >= 0 ? lessons[index - distance] : undefined;
      const quiz = source?.quiz ?? [];
      const item = quiz.length > 0 ? quiz[(index + k) % quiz.length] : undefined;
      return item ? [{ ...item, review: true }] : [];
    }),
  ];

  const labels: Readonly<Record<LessonTab, string>> = {
    theory: e.lesson.theory,
    practice: t.lesson.sections.practice,
    project: f.workTitle,
    materials: e.syllabus.tabs.materials,
    quiz: t.lesson.sections.quiz,
    discussion: lms.lesson.discussion,
    presentation: t.lesson.presentation,
  };
  const tabs = lessonTabs.filter((item) => item !== "presentation" || slides);
  const tab: LessonTab = tabs.includes(requested) ? requested : "theory";
  // A tab whose part of the lesson is done shows a tick; a closed lesson counts as done in full.
  const tabDone: Readonly<Partial<Record<LessonTab, boolean>>> = {
    practice: done || protoTaskMarks.every((item) => marks.includes(item)),
    project:
      checklist.length > 0 && (done || checklist.every((_, i) => marks.includes(checkId(i)))),
    quiz: done || quizPassed(state.quiz[lesson.id]),
  };
  const nextTab = tabs[tabs.indexOf(tab) + 1];

  return (
    // The presentation takes the whole width: the course outline steps aside for it.
    <div
      className={cn("grid gap-8", tab !== "presentation" && "xl:grid-cols-[16rem_minmax(0,1fr)]")}
    >
      <aside className={cn("hidden", tab !== "presentation" && "xl:block")}>
        <nav
          aria-label={lms.campus.nav.protoAi}
          className="sticky top-6 max-h-[calc(100vh-3rem)] space-y-4 overflow-y-auto pr-1"
        >
          <Link
            to="/course"
            className="block font-display text-base font-bold text-foreground hover:text-primary"
          >
            {lms.campus.nav.protoAi}
          </Link>
          {content.modules.map((item) => (
            <div key={item.id}>
              <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {item.code}
              </p>
              <ol className="mt-1 space-y-0.5">
                {item.lessons.map((entry) => {
                  const current = entry.id === lesson.id;
                  const finished = hydrated && Boolean(state.completed[entry.id]);
                  return (
                    <li key={entry.id}>
                      <Link
                        to="/lesson/$lessonId"
                        params={{ lessonId: entry.id }}
                        aria-current={current ? "page" : undefined}
                        className={cn(
                          "flex items-start gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors duration-150",
                          current
                            ? "bg-primary/10 font-semibold text-foreground"
                            : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border text-[9px] tabular-nums",
                            finished ? "border-success bg-success text-white" : "border-border",
                          )}
                        >
                          {finished ? <Check className="size-2.5" strokeWidth={4} /> : entry.num}
                        </span>
                        <span className="min-w-0 flex-1 leading-snug">{entry.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </nav>
      </aside>

      <article className="min-w-0 space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link to="/course" className="inline-flex items-center gap-1.5 hover:text-primary">
            <ArrowLeft className="size-4" />
            {e.lesson.back}
          </Link>
          <span aria-hidden>·</span>
          <span>{e.lesson.of(index + 1, lessons.length)}</span>
          {extra}
        </div>

        <header>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            {mod && (
              <Link
                to="/module/$moduleId"
                params={{ moduleId: mod.id }}
                className="rounded-full bg-primary/10 px-2.5 py-1 text-primary transition-colors duration-150 hover:bg-primary/15"
              >
                {mod.code} · {mod.title}
              </Link>
            )}
            <span className={badgeClass}>{t.lesson.number(lesson.num)}</span>
          </div>
          <h1 className={courseTitleClass}>{lesson.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{t.lesson.hours(lesson.hours)}</span>
            <span>
              {e.lesson.theory} · {t.lesson.minutes(lesson.hours * 45 - lesson.practice.minutes)}
            </span>
            <span>
              {t.lesson.sections.practice} · {t.lesson.minutes(lesson.practice.minutes)}
            </span>
            {hydrated && done && (
              <span className="inline-flex items-center gap-1 font-semibold text-success">
                <CheckCircle2 className="size-4" />
                {e.lesson.completed}
              </span>
            )}
          </div>
          <div className={cn("mt-5 flex max-w-md items-center gap-3", reveal)}>
            <ProgressBar
              value={progress.total ? progress.count / progress.total : 0}
              className="flex-1"
            />
            <span className="text-xs tabular-nums text-muted-foreground">
              {t.module.flow.parts(progress.count, progress.total)}
            </span>
          </div>
          <LessonStatusBar lessonId={lesson.id} />
        </header>

        <div role="tablist" aria-label={lesson.title} className={tabListClass}>
          {tabs.map((item) => {
            const Icon = tabIcon[item];
            const selected = item === tab;
            return (
              <Link
                key={item}
                role="tab"
                aria-selected={selected}
                to="/lesson/$lessonId"
                params={{ lessonId: lesson.id }}
                search={{ tab: item }}
                replace
                resetScroll={false}
                className={tabClass(selected)}
              >
                <Icon className="size-4" />
                {labels[item]}
                {hydrated && tabDone[item] && (
                  <Check
                    aria-hidden
                    className={cn(
                      "size-3.5",
                      selected ? "text-primary-foreground" : "text-success",
                    )}
                    strokeWidth={3}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div role="tabpanel" className={cn("space-y-10", tab !== "presentation" && "max-w-3xl")}>
          {tab === "theory" && (
            <>
              <section className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-primary/20 bg-primary/[0.04] px-5 py-4">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    <Target className="size-4" />
                    {e.lesson.goal}
                  </p>
                  <p className="mt-1.5 text-pretty text-foreground">{lesson.goal}</p>
                </div>
                <div className="rounded-2xl border border-border bg-card px-5 py-4">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <Flag className="size-4" />
                    {t.lesson.outcome}
                  </p>
                  <p className="mt-1.5 text-pretty text-foreground">{lesson.outcome}</p>
                </div>
              </section>
              {intro.length > 0 && (
                <div className="space-y-6">
                  <Blocks blocks={intro} />
                </div>
              )}
              {steps.map((step) => {
                const check = checks[step.num - 1];
                return (
                  <section key={step.id} className="space-y-5">
                    <h2 className="text-balance font-display text-xl font-bold text-foreground">
                      <span className="mr-2 text-primary/50">{step.num}.</span>
                      {step.title}
                    </h2>
                    <div className="space-y-6">
                      <Blocks blocks={step.blocks} title={step.title} />
                    </div>
                    {check && (
                      <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
                          {f.checkTitle}
                        </p>
                        <QuickCheck item={check} />
                      </div>
                    )}
                  </section>
                );
              })}
              {after.length > 0 && (
                <div className="space-y-6">
                  <Blocks blocks={after} />
                </div>
              )}
            </>
          )}

          {tab === "practice" &&
            (tasks ? (
              <>
                <section aria-labelledby="lesson-order" className="space-y-3">
                  <h2 id="lesson-order" className={sectionTitleClass}>
                    <ListOrdered className={iconClass} />
                    {t.lesson.orderTitle}
                  </h2>
                  <p className="text-sm text-muted-foreground">{e.lesson.parsonsLead}</p>
                  <ParsonsBlock
                    lines={tasks.order.lines}
                    task={tasks.order.task}
                    seed={`proto.${lesson.id}`}
                    text
                  />
                </section>
                <section aria-labelledby="lesson-tasks" className="space-y-4">
                  <h2 id="lesson-tasks" className={sectionTitleClass}>
                    <PencilLine className={iconClass} />
                    {e.lesson.practice}
                  </h2>
                  <p className="text-sm text-muted-foreground">{t.lesson.tasksLead}</p>
                  {tasks.tasks.map((task, i) => (
                    <WritingTask
                      // A language switch brings the starter and the rules of the other language.
                      key={`${lesson.id}-${contentLocale}-${i}`}
                      number={i + 1}
                      task={task.task}
                      hint={task.hint}
                      starter={task.starter}
                      solution={task.sample}
                      rules={task.rules}
                      solved={hydrated && marks.includes(protoTaskMark(i))}
                      onSolved={() => mark(protoTaskMark(i), true)}
                    />
                  ))}
                </section>
              </>
            ) : (
              <Bullets
                items={lesson.practice.steps}
                icon={<School className="size-4 text-primary" />}
                title={lesson.practice.title}
              />
            ))}

          {tab === "project" && (
            <>
              <section aria-labelledby="lesson-project" className="space-y-4">
                <h2 id="lesson-project" className={sectionTitleClass}>
                  <FolderKanban className={iconClass} />
                  {f.workTitle}
                </h2>
                <p className="text-sm text-muted-foreground">{f.workHint}</p>
                {steps.length === 0 && lesson.practice.steps.length > 0 && (
                  <Bullets
                    items={lesson.practice.steps}
                    icon={<School className="size-4 text-primary" />}
                    title={f.inClass}
                  />
                )}
                {steps.map((step) => {
                  const workshop = studio[step.num - 1];
                  // The step's workshop replaces its homework, as in the lesson taken in stages.
                  const homework = workshop ? [] : step.homework;
                  if (!workshop && step.tasks.length === 0 && homework.length === 0) return null;
                  return (
                    <div
                      key={step.id}
                      className="space-y-4 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)] sm:p-5"
                    >
                      <h3 className="text-balance font-display text-base font-bold text-foreground">
                        <span className="mr-2 text-primary/60">{f.step(step.num)}</span>
                        {step.title}
                      </h3>
                      {workshop && (
                        <div>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
                            {f.caseTitle}
                          </p>
                          <CaseExample rows={workshop.example} />
                        </div>
                      )}
                      {step.tasks.length > 0 && (
                        <Bullets
                          items={step.tasks.map((task) =>
                            task.minutes === null
                              ? task.text
                              : `${task.text} · ${f.minutesShort(task.minutes)}`,
                          )}
                          icon={<School className="size-4 text-primary" />}
                          title={f.inClass}
                        />
                      )}
                      {workshop && (
                        <WorkFields
                          step={step.num}
                          fields={workshop.fields}
                          answers={work.answers}
                          saving={work.saving}
                          onSave={work.save}
                        />
                      )}
                      {homework.length > 0 && (
                        <Bullets
                          items={homework}
                          icon={<Home className="size-4 text-primary" />}
                          title={f.atHome}
                        />
                      )}
                    </div>
                  );
                })}
                <p className="rounded-xl border border-primary/25 bg-secondary px-4 py-3 text-sm text-secondary-foreground">
                  <span className="font-semibold text-primary">{t.lesson.practiceResult}</span>{" "}
                  {lesson.practice.deliverable}
                </p>
                <AssignmentCallout lessonId={lesson.id} />
              </section>
              {checklist.length > 0 && (
                <section aria-labelledby="lesson-checklist" className="space-y-3">
                  <h2 id="lesson-checklist" className={sectionTitleClass}>
                    <ClipboardCheck className={iconClass} />
                    {t.lesson.checklistTitle}
                  </h2>
                  <p className="text-sm text-muted-foreground">{t.lesson.checklistText}</p>
                  <ul className="space-y-1">
                    {checklist.map((item, i) => {
                      const checked = hydrated && (done || marks.includes(checkId(i)));
                      return (
                        <li key={item}>
                          <label className="flex cursor-pointer items-start gap-3 rounded-xl px-3 py-2 transition-colors duration-150 hover:bg-secondary/60">
                            <Checkbox
                              checked={checked}
                              disabled={done}
                              onCheckedChange={(value) => mark(checkId(i), value === true)}
                              className="mt-0.5"
                            />
                            <span
                              className={cn(
                                "min-w-0 text-pretty text-sm sm:text-base",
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
                </section>
              )}
            </>
          )}

          {tab === "materials" && (
            <>
              {lesson.terms.length > 0 && (
                <section aria-labelledby="lesson-terms" className="space-y-3">
                  <h2 id="lesson-terms" className={sectionTitleClass}>
                    <BookOpenCheck className={iconClass} />
                    {t.lesson.termsTitle}
                  </h2>
                  <dl className="grid gap-3 sm:grid-cols-2">
                    {lesson.terms.map(([term, definition]) => (
                      <div key={term} className="rounded-xl border border-border bg-card p-4">
                        <dt className="font-display text-sm font-semibold text-primary">{term}</dt>
                        <dd className="mt-1 text-sm text-muted-foreground">{definition}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}
              {templates.length > 0 && (
                <section aria-labelledby="lesson-templates" className="space-y-3">
                  <h2 id="lesson-templates" className={sectionTitleClass}>
                    <FileText className={iconClass} />
                    {t.lesson.sections.templates}
                  </h2>
                  {templates.map((template) => (
                    <div
                      key={template.name}
                      className="rounded-xl border border-border bg-card p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-display text-sm font-semibold text-foreground">
                          {template.name}
                        </p>
                        <CopyButton text={template.body} />
                      </div>
                      <p className="mt-2 whitespace-pre-wrap font-mono text-sm text-muted-foreground">
                        {template.body}
                      </p>
                    </div>
                  ))}
                </section>
              )}
              {mod?.deck && mod.deck.length > 0 && (
                <Link
                  to="/module/$moduleId"
                  params={{ moduleId: mod.id }}
                  className="press flex items-center gap-4 rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] hover:bg-secondary/40"
                >
                  <Presentation className="size-6 shrink-0 text-primary" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-bold tracking-[-0.01em] text-foreground">
                      {t.module.deck.title}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {mod.code} · {mod.title}
                    </span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-muted-foreground" />
                </Link>
              )}
            </>
          )}

          {tab === "quiz" && (
            <>
              {lesson.mistakes && lesson.mistakes.length > 0 && (
                <section aria-labelledby="lesson-mistakes" className="space-y-3">
                  <h2 id="lesson-mistakes" className={sectionTitleClass}>
                    <TriangleAlert className={iconClass} />
                    {e.lesson.mistakes}
                  </h2>
                  <ul className="space-y-2">
                    {lesson.mistakes.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-pretty text-foreground"
                      >
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-destructive/70" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              <section aria-labelledby="lesson-quiz" className="space-y-3">
                <h2 id="lesson-quiz" className={sectionTitleClass}>
                  <ListChecks className={iconClass} />
                  {e.lesson.quiz}
                </h2>
                <p className="text-sm text-muted-foreground">{e.lesson.quizLead}</p>
                <LessonQuiz
                  key={`${lesson.id}-${contentLocale}`}
                  questions={questions}
                  passed={hydrated && quizPassed(state.quiz[lesson.id])}
                  onScore={(correct, total) => recordQuiz(lesson.id, correct, total)}
                />
              </section>
            </>
          )}

          {tab === "discussion" && <LessonCommunity lessonId={lesson.id} />}

          {tab === "presentation" && slides && (
            <LessonDeck
              key={`${lesson.id}-${contentLocale}`}
              slides={slides}
              label={`${t.lesson.presentation}: ${lesson.title}`}
            />
          )}

          {nextTab && (
            <Link
              to="/lesson/$lessonId"
              params={{ lessonId: lesson.id }}
              search={{ tab: nextTab }}
              className="press inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2.5 text-sm font-semibold text-secondary-foreground hover:bg-accent"
            >
              {f.next}: {labels[nextTab]}
              <ArrowRight className="size-4" />
            </Link>
          )}
        </div>

        <footer className="flex max-w-3xl flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
          <button
            type="button"
            onClick={() => toggleCompleted(lesson.id)}
            className={cn(
              "press inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold",
              hydrated && done
                ? "bg-success/15 text-success hover:bg-success/25"
                : "bg-secondary text-secondary-foreground hover:bg-accent",
            )}
          >
            <CheckCircle2 className="size-4" />
            {hydrated && done ? e.lesson.completed : e.lesson.complete}
          </button>
          {next ? (
            <Link
              to="/lesson/$lessonId"
              params={{ lessonId: next.id }}
              className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {e.lesson.next}: {next.title}
              <ArrowRight className="size-4" />
            </Link>
          ) : (
            <Link
              to="/course"
              className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {e.lesson.toCourse}
              <ArrowRight className="size-4" />
            </Link>
          )}
        </footer>
      </article>
    </div>
  );
}
