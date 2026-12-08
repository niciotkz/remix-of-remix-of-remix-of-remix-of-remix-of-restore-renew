import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { ModuleDeck } from "@/components/lms/module-deck";
import { SectionTitle } from "@/components/site-chrome";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getContent } from "@/content";
import { useI18n } from "@/lib/i18n";
import { protoLessonProgress } from "@/lib/proto-progress";
import { ui } from "@/lib/ui-strings";
import { useProgress } from "@/hooks/use-progress";

export const Route = createFileRoute("/module/$moduleId")({
  loader: ({ params, context }) => {
    const mod = getContent(context.locale).modules.find((m) => m.id === params.moduleId);
    if (!mod) throw notFound();
    return mod;
  },
  head: ({ loaderData, match }) => {
    const strings = ui[match.context.locale];
    const t = strings.module;
    const title = `${loaderData?.code ?? t.fallbackCode} — ${loaderData?.title ?? t.fallbackTitle}`;
    return {
      meta: [
        { title: `${title} | ${strings.brand}` },
        {
          name: "description",
          content: loaderData
            ? t.metaDescription(loaderData.subtitle, loaderData.result)
            : t.fallbackDescription,
        },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData?.subtitle ?? t.fallbackDescription },
        { property: "og:type", content: "website" },
      ],
    };
  },
  component: ModulePage,
});

function ModulePage() {
  const mod = Route.useLoaderData();
  const { t } = useI18n();
  const f = t.module.flow;
  const { state, hydrated } = useProgress();
  const done = mod.lessons.filter((l) => state.completed[l.id]).length;

  // Every lesson shows how much of it is done (tasks, quiz, checklist, closed); the module adds them up.
  const rows = mod.lessons.map((lesson) => ({ lesson, parts: protoLessonProgress(lesson, state) }));
  const total = rows.reduce((sum, row) => sum + row.parts.total, 0);
  const count = rows.reduce((sum, row) => sum + row.parts.count, 0);
  const percent = total ? Math.round((count / total) * 100) : 0;
  const resume = rows.find((row) => !row.parts.done);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link
        to="/"
        className="text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
      >
        {t.module.back}
      </Link>

      <header className="mt-4">
        <Badge variant="secondary">{mod.code}</Badge>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          {mod.title}
        </h1>
        <p className="mt-2 max-w-2xl text-base text-muted-foreground">{mod.subtitle}</p>
        {mod.intro?.map((paragraph, i) => (
          <p
            key={i}
            className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            {paragraph}
          </p>
        ))}
        <p className="mt-4 max-w-2xl rounded-xl border border-primary/25 bg-secondary px-4 py-3 text-sm text-secondary-foreground">
          <span className="font-semibold text-primary">{t.module.result}</span> {mod.result}
        </p>
      </header>

      {hydrated ? (
        <section className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-2xl border border-primary/25 bg-card p-5 shadow-sm sm:p-6">
          <div className="min-w-56 flex-1">
            <h2 className="font-display text-lg font-semibold text-foreground">{f.title}</h2>
            <div className="mt-3 flex items-center gap-3">
              <Progress value={percent} aria-label={f.title} className="h-2.5" />
              <span className="whitespace-nowrap font-display text-lg font-bold text-foreground">
                {percent}%
              </span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {f.parts(count, total)} · {t.module.done(done, mod.lessons.length)}
            </p>
          </div>
          {resume ? (
            <Button asChild size="lg">
              <Link to="/lesson/$lessonId" params={{ lessonId: resume.lesson.id }}>
                {count > 0 ? f.resume : f.start}: {t.lesson.number(resume.lesson.num)}
                <ArrowRight />
              </Link>
            </Button>
          ) : (
            <p className="flex items-center gap-2 font-display font-semibold text-success">
              <CheckCircle2 className="size-5" />
              {f.complete}
            </p>
          )}
        </section>
      ) : (
        <div aria-hidden className="mt-6 h-32 animate-pulse rounded-2xl bg-muted" />
      )}

      <section className="mt-8">
        <SectionTitle>{t.module.lessonsTitle}</SectionTitle>
        <div className="mt-4 space-y-3">
          {rows.map(({ lesson, parts }) => {
            const isDone = Boolean(state.completed[lesson.id]);
            const quizRecord = state.quiz[lesson.id];
            const share = Math.round((parts.count / parts.total) * 100);
            return (
              <Link
                key={lesson.id}
                to="/lesson/$lessonId"
                params={{ lessonId: lesson.id }}
                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50 hover:bg-secondary/50"
              >
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full border font-display text-sm font-bold ${
                    isDone
                      ? "border-success bg-success/10 text-success"
                      : "border-primary/40 text-primary"
                  }`}
                >
                  {isDone ? <CheckCircle2 className="size-5" /> : lesson.num}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display font-semibold text-foreground">
                    {t.lesson.numbered(lesson.num, lesson.title)}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{lesson.goal}</span>
                  <span className="mt-1 block text-sm text-secondary-foreground">
                    <span className="font-medium text-primary">{t.module.resultLabel}</span>{" "}
                    {lesson.outcome}
                  </span>
                  {hydrated && (
                    <span className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="block h-1.5 w-40 overflow-hidden rounded-full bg-primary/15">
                        <span
                          className={`block h-full rounded-full ${isDone ? "bg-success" : "bg-primary"}`}
                          style={{ width: `${share}%` }}
                        />
                      </span>
                      <span className="whitespace-nowrap text-xs font-medium text-muted-foreground">
                        {f.parts(parts.count, parts.total)}
                      </span>
                      <span
                        className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${
                          isDone
                            ? "bg-success/10 text-success"
                            : parts.count > 0
                              ? "bg-primary/10 text-primary"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {isDone ? f.status.done : parts.count > 0 ? f.status.doing : f.status.todo}
                      </span>
                    </span>
                  )}
                </span>
                <span className="flex shrink-0 items-center gap-3 text-xs text-muted-foreground">
                  {quizRecord && (
                    <Badge variant="secondary" className="hidden sm:inline-flex">
                      {t.lesson.quizScore(quizRecord.best, quizRecord.total)}
                    </Badge>
                  )}
                  <span className="flex items-center gap-1">
                    <Clock className="size-3.5" />
                    {t.module.hoursShort(lesson.hours)}
                  </span>
                  <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {mod.deck && (
        <section className="mt-8">
          <SectionTitle>{t.module.deck.title}</SectionTitle>
          <div className="mt-4">
            <ModuleDeck slides={mod.deck} />
          </div>
        </section>
      )}

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>{t.module.aboutTitle}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          {t.module.about(mod.title, mod.code, mod.hours, mod.lessons.length)}
        </CardContent>
      </Card>
    </div>
  );
}
