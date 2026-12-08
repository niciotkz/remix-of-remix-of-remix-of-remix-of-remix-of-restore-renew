import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Paperclip } from "lucide-react";
import { z } from "zod";

import { Avatar, Empty, PageHeader, StatusBadge } from "@/components/lms/ui";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { formatRelative } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

const filters = ["submitted", "returned", "accepted", "all"] as const;

export const Route = createFileRoute("/teach/review/")({
  validateSearch: z.object({ status: z.enum(filters).optional() }),
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href, ["faculty", "admin"]);
  },
  loaderDeps: ({ search }) => ({ status: search.status ?? "submitted" }),
  loader: ({ deps }) => rpc("assignments.queue", { status: deps.status }),
  head: ({ match }) => ({
    meta: [
      {
        title: `${titleWord(match.context.locale, "reviewQueue")} | Proto AI`,
      },
    ],
  }),
  component: ReviewQueue,
});

function ReviewQueue() {
  const { lms, content } = useI18n();
  const rows = Route.useLoaderData();
  const status = Route.useSearch({ select: (search) => search.status ?? "submitted" });
  const tr = lms.teach.review;

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={lms.nav.teaching} title={tr.title} subtitle={tr.subtitle} />
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <Link
            key={filter}
            to="/teach/review"
            search={{ status: filter }}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
              status === filter
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-primary/40",
            )}
          >
            {tr.filters[filter]}
          </Link>
        ))}
      </div>
      {rows.length === 0 ? (
        <Empty icon="📭">{tr.empty}</Empty>
      ) : (
        <ul className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {rows.map((row) => {
            const lesson = content.allLessons.find((item) => item.id === row.lessonId);
            return (
              <li key={row.id} className="border-b border-border last:border-0">
                <Link
                  to="/teach/review/$id"
                  params={{ id: row.id }}
                  className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 transition-colors hover:bg-secondary/50 sm:flex-nowrap"
                >
                  <Avatar name={row.userName} hue={row.userHue} size={36} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium text-foreground">
                      {row.userName}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {lesson?.num}. {lesson?.practice.title} · {tr.attempt(row.attempt)}
                    </span>
                  </span>
                  {row.hasFile && <Paperclip className="size-4 text-muted-foreground" />}
                  {row.score !== null && row.maxScore !== null && (
                    <span className="font-mono text-sm font-semibold">
                      {row.score}/{row.maxScore}
                    </span>
                  )}
                  <span className="w-24 text-xs text-muted-foreground">
                    {row.submittedAt ? formatRelative(row.submittedAt, lms) : ""}
                  </span>
                  <StatusBadge status={row.status} />
                  <ArrowRight className="hidden size-4 text-muted-foreground sm:block" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
