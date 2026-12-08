import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";

import { WorkList } from "@/components/lms/course-admin";
import { Empty, PageHeader } from "@/components/lms/ui";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

const filters = ["submitted", "returned", "graded", "all"] as const;

export const Route = createFileRoute("/teach/works")({
  validateSearch: z.object({ status: z.enum(filters).optional() }),
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href, ["faculty", "admin"]);
  },
  loaderDeps: ({ search }) => ({ status: search.status ?? "submitted" }),
  loader: ({ deps }) => rpc("work.queue", { status: deps.status }),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "works")} | Proto AI` }],
  }),
  component: WorksQueuePage,
});

function WorksQueuePage() {
  const { lms, locale } = useI18n();
  const r = lms.campus.review;
  const works = Route.useLoaderData();
  const status = Route.useSearch({ select: (search) => search.status ?? "submitted" });
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={lms.nav.teaching} title={r.queueTitle} subtitle={r.queueSubtitle} />
      <div className="flex gap-1 overflow-x-auto rounded-2xl border border-border bg-card p-1">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => void navigate({ to: "/teach/works", search: { status: filter } })}
            className={cn(
              "whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition-colors",
              status === filter
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            {r.filters[filter]}
          </button>
        ))}
      </div>
      {works.length === 0 ? (
        <Empty icon="📭">{r.empty}</Empty>
      ) : (
        <WorkList works={works} locale={locale} />
      )}
    </div>
  );
}
