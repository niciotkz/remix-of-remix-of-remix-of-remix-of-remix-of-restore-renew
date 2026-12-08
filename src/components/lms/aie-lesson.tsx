// A lesson of Proto AI Engineering (/engineering/$lessonId), laid out like a Proto AI lesson: the
// course outline beside it, a header with the module, the week and the lesson's progress, then the
// tabs Теория (the goal, theory blocks with code to run, the lesson's sources), Практика (predict
// the output, a Parsons problem, two tasks checked in the browser), Ваш продукт (the step for the
// student's own prototype and its checklist) and Тест (common mistakes and the quiz with questions
// from the lessons two and five back). Each tab ends with a link to the next one.
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  ListChecks,
  Puzzle,
  Rocket,
  Sparkles,
  Target,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";

import { useAie, useMaterialTitle } from "@/components/lms/aie-course";
import { AiLevelBadge, ProgressBar } from "@/components/lms/campus-ui";
import {
  badgeClass,
  courseTitleClass,
  sectionTitleClass,
  tabClass,
  tabListClass,
} from "@/components/lms/course-tabs";
import {
  CodeExample,
  LessonQuiz,
  ParsonsBlock,
  PracticeTask,
  PredictBlock,
  type QuizQuestion,
  WritingTask,
} from "@/components/lms/eng-lesson-ui";
import { Markdown } from "@/components/lms/markdown";
import { Checkbox } from "@/components/ui/checkbox";
import { aieMaterials } from "@/content/aie-materials";
import type { AieOutline, EngLessonText } from "@/content/eng-lessons";
import { aieLessons, findLesson, lessonState, reviewSources } from "@/lib/aie";
import { lessonMark, productMark, quizMark, taskMark } from "@/lib/engineering-marks";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const aieLessonTabs = ["theory", "practice", "product", "quiz"] as const;
export type AieLessonTab = (typeof aieLessonTabs)[number];

const tabIcon: Readonly<Record<AieLessonTab, LucideIcon>> = {
  theory: BookOpenCheck,
  practice: Code2,
  product: Rocket,
  quiz: ListChecks,
};

const PRODUCT_AI = 4;

export function AieLesson({
  lessonId,
  outline,
  text,
  review,
  tab,
}: {
  lessonId: string;
  outline: AieOutline;
  text: EngLessonText;
  review: Readonly<Record<string, EngLessonText["quiz"]>>;
  tab: AieLessonTab;
}) {
  const { lms } = useI18n();
  const e = lms.engineering;
  const { steps, hydrated, mark } = useAie();
  const titleOf = useMaterialTitle();
  const lesson = findLesson(lessonId);
  if (!lesson) return null;

  const meta = outline.lessons[lesson.id];
  const mod = outline.modules[lesson.module];
  const index = aieLessons.findIndex((item) => item.id === lesson.id);
  const next = aieLessons[index + 1];
  const state = lessonState(steps, lesson);
  const sources = aieMaterials.filter((item) => item.lessons.includes(lesson.id));
  const reveal = cn("transition-opacity duration-150", hydrated ? "opacity-100" : "opacity-0");

  // A closed lesson counts as done in full, as in the Proto AI course.
  const parts = [...state.tasks, state.quiz, ...state.product];
  const count = state.done ? parts.length : parts.filter(Boolean).length;

  const tabDone: Readonly<Partial<Record<AieLessonTab, boolean>>> = {
    practice: state.done || state.tasks.every(Boolean),
    product: state.done || state.product.every(Boolean),
    quiz: state.done || state.quiz,
  };
  const nextTab = aieLessonTabs[aieLessonTabs.indexOf(tab) + 1];

  // The lesson's own questions, then one from each of the lessons two and five back.
  const questions: QuizQuestion[] = [
    ...text.quiz.map((question, i) => ({ ...question, correct: lesson.quiz[i] ?? 0 })),
    ...reviewSources(lesson.id).flatMap((source, k) => {
      const quiz = review[source.id] ?? [];
      if (quiz.length === 0) return [];
      const qi = (index + k) % quiz.length;
      const question = quiz[qi];
      return question ? [{ ...question, correct: source.quiz[qi] ?? 0, review: true }] : [];
    }),
  ];

  const toNextTab = nextTab && (
    <div className="flex justify-end border-t border-border pt-6">
      <Link
        to="/engineering/$lessonId"
        params={{ lessonId: lesson.id }}
        search={{ tab: nextTab }}
        className="press inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2.5 text-sm font-semibold text-secondary-foreground hover:bg-accent"
      >
        {e.page.next}: {e.page.tabs[nextTab]}
        <ArrowRight className="size-4" />
      </Link>
    </div>
  );

  return (
    <div className="grid gap-8 xl:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="hidden xl:block">
        <nav
          aria-label={e.nav.section}
          className="sticky top-6 max-h-[calc(100vh-3rem)] space-y-4 overflow-y-auto pr-1"
        >
          <Link
            to="/engineering"
            className="block font-display text-base font-bold text-foreground hover:text-primary"
          >
            {e.nav.section}
          </Link>
          {outline.modules.map((item, m) => (
            <div key={item.title}>
              <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {e.course.module(m + 1)}
              </p>
              <ol className="mt-1 space-y-0.5">
                {aieLessons
                  .filter((entry) => entry.module === m)
                  .map((entry) => {
                    const current = entry.id === lesson.id;
                    const finished = hydrated && steps.includes(lessonMark(entry.id));
                    return (
                      <li key={entry.id}>
                        <Link
                          to="/engineering/$lessonId"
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
                            {finished ? <Check className="size-2.5" strokeWidth={4} /> : entry.week}
                          </span>
                          <span className="min-w-0 flex-1 leading-snug">
                            {outline.lessons[entry.id]?.title}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
              </ol>
            </div>
          ))}
        </nav>
      </aside>

      <article className="min-w-0 max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link to="/engineering" className="inline-flex items-center gap-1.5 hover:text-primary">
            <ArrowLeft className="size-4" />
            {e.lesson.back}
          </Link>
          <span aria-hidden>·</span>
          <span>{e.lesson.of(index + 1, aieLessons.length)}</span>
        </div>

        <header>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-primary">
              {e.course.module(lesson.module + 1)} · {mod?.title}
            </span>
            <span className={badgeClass}>{e.course.week(lesson.week)}</span>
          </div>
          <h1 className={courseTitleClass}>{meta?.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" />
              {e.course.minutes(lesson.minutes)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              {e.lesson.aiLevel}
              <AiLevelBadge level={lesson.ai} />
            </span>
            {hydrated && state.done && (
              <span className="inline-flex items-center gap-1 font-semibold text-success">
                <CheckCircle2 className="size-4" />
                {e.lesson.completed}
              </span>
            )}
          </div>
          <div className={cn("mt-5 flex max-w-md items-center gap-3", reveal)}>
            <ProgressBar value={count / parts.length} className="flex-1" />
            <span className="text-xs tabular-nums text-muted-foreground">
              {count} / {parts.length}
            </span>
          </div>
        </header>

        <div role="tablist" aria-label={meta?.title} className={tabListClass}>
          {aieLessonTabs.map((item) => {
            const Icon = tabIcon[item];
            const selected = item === tab;
            const finished = hydrated && tabDone[item];
            return (
              <Link
                key={item}
                role="tab"
                aria-selected={selected}
                to="/engineering/$lessonId"
                params={{ lessonId: lesson.id }}
                search={{ tab: item }}
                replace
                resetScroll={false}
                className={tabClass(selected)}
              >
                {finished ? <CheckCircle2 className="size-4" /> : <Icon className="size-4" />}
                {e.page.tabs[item]}
              </Link>
            );
          })}
        </div>

        <div role="tabpanel" className="space-y-10">
          {tab === "theory" && (
            <>
              <section className="rounded-2xl border border-primary/20 bg-primary/[0.04] px-5 py-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Target className="size-4" />
                  {e.lesson.goal}
                </p>
                <p className="mt-1.5 text-pretty text-foreground">{meta?.goal}</p>
              </section>
              {text.blocks.map((block, i) => {
                const example = lesson.examples[i];
                return (
                  <section key={block.title} className="space-y-3">
                    <h2 className="font-display text-lg font-bold text-foreground">
                      <span className="mr-2 text-primary/50">{i + 1}.</span>
                      {block.title}
                    </h2>
                    <Markdown text={block.text} className="text-pretty leading-relaxed" />
                    {example && <CodeExample example={example} />}
                  </section>
                );
              })}
              {sources.length > 0 && (
                <section className="space-y-2">
                  <h2 className={sectionTitleClass}>{e.page.sources}</h2>
                  <ul className="space-y-1.5">
                    {sources.map((item) => (
                      <li key={item.url}>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-start gap-1.5 text-sm font-semibold text-foreground hover:text-primary"
                        >
                          {titleOf(item.kind, item.title)}
                          <ExternalLink className="mt-0.5 size-3.5 shrink-0" />
                        </a>
                        <span className="ml-2 text-sm text-muted-foreground">
                          {item.by} · {item.year}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {toNextTab}
            </>
          )}

          {tab === "practice" && (
            <>
              <section aria-labelledby="lesson-predict" className="space-y-3">
                <h2 id="lesson-predict" className={sectionTitleClass}>
                  <Sparkles className="size-5 shrink-0 text-primary" />
                  {e.lesson.predict}
                </h2>
                <p className="text-sm text-muted-foreground">{e.lesson.predictLead}</p>
                <PredictBlock
                  code={lesson.predict.code}
                  output={lesson.predict.output}
                  question={text.predict.question}
                  explain={text.predict.explain}
                />
              </section>
              <section aria-labelledby="lesson-parsons" className="space-y-3">
                <h2 id="lesson-parsons" className={sectionTitleClass}>
                  <Puzzle className="size-5 shrink-0 text-primary" />
                  {e.lesson.parsons}
                </h2>
                <p className="text-sm text-muted-foreground">{e.lesson.parsonsLead}</p>
                <ParsonsBlock
                  lines={lesson.parsons}
                  task={text.parsons}
                  seed={`aie.${lesson.id}`}
                />
              </section>
              <section aria-labelledby="lesson-practice" className="space-y-4">
                <h2 id="lesson-practice" className={sectionTitleClass}>
                  <Code2 className="size-5 shrink-0 text-primary" />
                  {e.lesson.practice}
                </h2>
                {lesson.practice.map((task, i) =>
                  "rules" in task ? (
                    <WritingTask
                      key={`${lesson.id}-${i}`}
                      number={i + 1}
                      task={text.practice[i]?.task ?? ""}
                      hint={text.practice[i]?.hint ?? ""}
                      starter={task.starter}
                      solution={task.solution}
                      rules={task.rules}
                      solved={hydrated && Boolean(state.tasks[i])}
                      onSolved={() => mark(taskMark(lesson.id, i), true)}
                    />
                  ) : (
                    <PracticeTask
                      key={`${lesson.id}-${i}`}
                      number={i + 1}
                      task={text.practice[i]?.task ?? ""}
                      hint={text.practice[i]?.hint ?? ""}
                      starter={task.starter}
                      solution={task.solution}
                      check={task.check}
                      solved={hydrated && Boolean(state.tasks[i])}
                      onSolved={() => mark(taskMark(lesson.id, i), true)}
                    />
                  ),
                )}
              </section>
              {toNextTab}
            </>
          )}

          {tab === "product" && (
            <>
              <section className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className={sectionTitleClass}>
                    <Rocket className="size-5 shrink-0 text-primary" />
                    {e.page.product}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                    {e.plan.aiProduct}
                    <AiLevelBadge level={PRODUCT_AI} />
                  </span>
                </div>
                <p className="text-pretty text-sm text-muted-foreground">{e.page.productLead}</p>
                <Markdown text={text.product} className="text-pretty leading-relaxed" />
                <div>
                  <h3 className="font-display font-bold text-foreground">{e.page.checklist}</h3>
                  <ul className="mt-2 space-y-0.5">
                    {(meta?.checklist ?? []).map((item, i) => {
                      const checked = hydrated && Boolean(state.product[i]);
                      return (
                        <li key={item}>
                          <label className="flex cursor-pointer items-start gap-3 rounded-xl px-3 py-2 transition-colors duration-150 hover:bg-secondary/60">
                            <Checkbox
                              checked={checked}
                              onCheckedChange={(value) =>
                                mark(productMark(lesson.id, i), value === true)
                              }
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
                </div>
              </section>
              {toNextTab}
            </>
          )}

          {tab === "quiz" && (
            <>
              <section aria-labelledby="lesson-mistakes" className="space-y-3">
                <h2 id="lesson-mistakes" className={sectionTitleClass}>
                  <TriangleAlert className="size-5 shrink-0 text-primary" />
                  {e.lesson.mistakes}
                </h2>
                <ul className="space-y-2">
                  {text.mistakes.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-pretty text-foreground">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-destructive/70" />
                      <Markdown text={line} />
                    </li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="lesson-quiz" className="space-y-3">
                <h2 id="lesson-quiz" className={sectionTitleClass}>
                  <ListChecks className="size-5 shrink-0 text-primary" />
                  {e.lesson.quiz}
                </h2>
                <p className="text-sm text-muted-foreground">{e.lesson.quizLead}</p>
                <LessonQuiz
                  key={lesson.id}
                  questions={questions}
                  passed={hydrated && state.quiz}
                  onPassed={() => mark(quizMark(lesson.id), true)}
                />
              </section>
              <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
                <button
                  type="button"
                  onClick={() => mark(lessonMark(lesson.id), !state.done)}
                  className={cn(
                    "press inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold",
                    hydrated && state.done
                      ? "bg-success/15 text-success hover:bg-success/25"
                      : "bg-secondary text-secondary-foreground hover:bg-accent",
                  )}
                >
                  <CheckCircle2 className="size-4" />
                  {hydrated && state.done ? e.lesson.completed : e.lesson.complete}
                </button>
                {next ? (
                  <Link
                    to="/engineering/$lessonId"
                    params={{ lessonId: next.id }}
                    onClick={() => {
                      if (!state.done) mark(lessonMark(lesson.id), true);
                    }}
                    className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    {e.lesson.next}: {outline.lessons[next.id]?.title}
                    <ArrowRight className="size-4" />
                  </Link>
                ) : (
                  <Link
                    to="/engineering"
                    search={{ tab: "path" }}
                    onClick={() => {
                      if (!state.done) mark(lessonMark(lesson.id), true);
                    }}
                    className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    {e.lesson.toCourse}
                    <ArrowRight className="size-4" />
                  </Link>
                )}
              </footer>
            </>
          )}
        </div>
      </article>
    </div>
  );
}
