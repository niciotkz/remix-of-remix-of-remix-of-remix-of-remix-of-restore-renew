import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, RotateCcw } from "lucide-react";

import { SectionTitle } from "@/components/site-chrome";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useI18n } from "@/lib/i18n";
import { progressStats } from "@/lib/progress";
import { ui } from "@/lib/ui-strings";
import { useProgress } from "@/hooks/use-progress";

export const Route = createFileRoute("/progress")({
  component: ProgressPage,
  head: ({ match }) => {
    const t = ui[match.context.locale].progress;
    return {
      meta: [
        { title: t.metaTitle },
        { name: "description", content: t.metaDescription },
        { property: "og:title", content: t.ogTitle },
        { property: "og:description", content: t.ogDescription },
        { property: "og:type", content: "website" },
      ],
    };
  },
});

function ProgressPage() {
  const { t, content } = useI18n();
  const { allLessons, modules, totalHours } = content;
  const { state, hydrated, reset } = useProgress();
  const stats = progressStats(state, allLessons);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <SectionTitle>{t.progress.title}</SectionTitle>
      <p className="mt-2 text-sm text-muted-foreground">{t.progress.intro}</p>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          [
            t.progress.stats.lessons,
            hydrated ? `${stats.completedCount} / ${stats.totalLessons}` : "—",
          ],
          [t.progress.stats.percent, hydrated ? `${stats.percent}%` : "—"],
          [t.progress.stats.quizzes, hydrated ? String(stats.quizCount) : "—"],
          [t.progress.stats.hours, hydrated ? `${stats.hoursDone} / ${totalHours}` : "—"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-border bg-card px-4 py-3">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
            <p className="mt-1 font-display text-2xl font-bold text-primary">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${hydrated ? stats.percent : 0}%` }}
        />
      </div>

      <div className="mt-8 space-y-4">
        {modules.map((mod) => {
          const done = mod.lessons.filter((l) => state.completed[l.id]).length;
          const percent = Math.round((done / mod.lessons.length) * 100);
          return (
            <Card key={mod.id}>
              <CardHeader className="pb-3">
                <CardTitle className="flex flex-wrap items-center justify-between gap-2 text-base">
                  <span>
                    <span className="text-primary">{mod.code}</span> · {mod.title}
                  </span>
                  <Badge variant="secondary">
                    {done} / {mod.lessons.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <ul className="mt-3 divide-y divide-border">
                  {mod.lessons.map((lesson) => {
                    const isDone = Boolean(state.completed[lesson.id]);
                    const quizRecord = state.quiz[lesson.id];
                    return (
                      <li key={lesson.id} className="flex items-center justify-between gap-3 py-2">
                        <Link
                          to="/lesson/$lessonId"
                          params={{ lessonId: lesson.id }}
                          className="flex min-w-0 items-center gap-2 text-sm text-foreground underline-offset-4 hover:text-primary hover:underline"
                        >
                          <CheckCircle2
                            className={`size-4 shrink-0 ${isDone ? "text-success" : "text-muted-foreground/40"}`}
                          />
                          <span className="truncate">
                            {t.lesson.numbered(lesson.num, lesson.title)}
                          </span>
                        </Link>
                        <span className="shrink-0 text-xs text-muted-foreground">
                          {quizRecord ? t.lesson.quizScore(quizRecord.best, quizRecord.total) : `—`}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-8">
        <Button variant="outline" onClick={reset} disabled={!hydrated}>
          <RotateCcw className="size-4" />
          {t.progress.reset}
        </Button>
      </div>
    </div>
  );
}
