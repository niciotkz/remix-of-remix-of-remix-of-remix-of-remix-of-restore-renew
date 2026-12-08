import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Star } from "lucide-react";

import { Empty, PageHeader, StatusBadge } from "@/components/lms/ui";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { formatDateTime } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/assignments/")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: () => rpc("assignments.mine"),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "assignments")} | Proto AI` }],
  }),
  component: AssignmentsPage,
});

function AssignmentsPage() {
  const { lms, content, locale } = useI18n();
  const rows = Route.useLoaderData();
  const now = Date.now();

  return (
    <div className="space-y-6">
      <PageHeader title={lms.assignments.title} subtitle={lms.assignments.subtitle} />
      {rows.length === 0 ? (
        <Empty>{lms.actions.empty}</Empty>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <ul className="divide-y divide-border">
            {rows.map((row) => {
              const lesson = content.allLessons.find((item) => item.id === row.lessonId);
              const overdue =
                row.dueAt &&
                Date.parse(row.dueAt) < now &&
                row.status !== "accepted" &&
                row.status !== "submitted";
              return (
                <li key={row.lessonId}>
                  <Link
                    to="/assignments/$lessonId"
                    params={{ lessonId: row.lessonId }}
                    className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 transition-colors hover:bg-secondary/50 sm:flex-nowrap"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-secondary font-display text-sm font-bold text-primary">
                      {lesson?.num}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-foreground">
                        {lesson?.practice.title ?? lesson?.title}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {lesson?.title}
                      </span>
                    </span>
                    {row.maxScore !== null && (
                      <span className="flex items-center gap-1 rounded-full bg-chart-4/15 px-2 py-0.5 text-xs font-semibold text-[oklch(0.5_0.12_70)] dark:text-chart-4">
                        <Star className="size-3" />
                        {row.score !== null
                          ? `${row.score}/${row.maxScore}`
                          : lms.lesson.points(row.maxScore)}
                      </span>
                    )}
                    {row.dueAt && (
                      <span
                        className={cn(
                          "w-28 text-xs",
                          overdue ? "font-medium text-destructive" : "text-muted-foreground",
                        )}
                      >
                        {overdue
                          ? lms.assignments.overdue
                          : lms.dashboard.due(formatDateTime(row.dueAt, locale))}
                      </span>
                    )}
                    <StatusBadge status={row.status} />
                    <ArrowRight className="hidden size-4 text-muted-foreground sm:block" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
