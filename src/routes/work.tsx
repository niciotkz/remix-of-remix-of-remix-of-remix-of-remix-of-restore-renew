import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardCheck } from "lucide-react";

import { AiLevelBadge, courseGradient, WorkStatusBadge } from "@/components/lms/campus-ui";
import { Empty, PageHeader } from "@/components/lms/ui";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { formatDateTime } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/work")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: () => rpc("work.mine", {}),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "work")} | Proto AI` }],
  }),
  component: WorkPage,
});

function WorkPage() {
  const { lms, locale } = useI18n();
  const w = lms.campus.work;
  const rows = Route.useLoaderData();
  const now = Date.now();

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={lms.campus.nav.learning} title={w.mine} subtitle={w.mineSubtitle} />
      {rows.length === 0 ? (
        <Empty icon="📝">{w.noWork}</Empty>
      ) : (
        <ul className="space-y-2">
          {rows.map((row) => {
            const overdue =
              row.dueAt !== null &&
              Date.parse(row.dueAt) < now &&
              (row.status === null || row.status === "draft");
            return (
              <li key={row.itemId}>
                <Link
                  to="/c/$courseId/i/$itemId"
                  params={{ courseId: row.courseId, itemId: row.itemId }}
                  className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition-colors hover:border-primary/40"
                >
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl text-white"
                    style={{ background: courseGradient(row.hue) }}
                  >
                    <ClipboardCheck className="size-5" />
                  </span>
                  <span className="min-w-48 flex-1">
                    <span className="block font-medium text-foreground">{row.title}</span>
                    <span className="block text-xs text-muted-foreground">
                      <span className="font-mono">{row.courseCode}</span> · {row.courseTitle}
                    </span>
                  </span>
                  <AiLevelBadge level={row.aiLevel} />
                  {row.dueAt && (
                    <span
                      className={cn(
                        "text-xs",
                        overdue ? "font-semibold text-destructive" : "text-muted-foreground",
                      )}
                    >
                      {overdue
                        ? w.overdue
                        : lms.campus.course.due(formatDateTime(row.dueAt, locale))}
                    </span>
                  )}
                  <WorkStatusBadge status={row.status ?? "draft"} />
                  {row.score !== null && (
                    <span className="font-mono text-sm font-semibold text-foreground">
                      {row.score}/{row.maxScore}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
