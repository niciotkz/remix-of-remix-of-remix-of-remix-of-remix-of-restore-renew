import { createFileRoute, Link } from "@tanstack/react-router";
import { ScanLine } from "lucide-react";

import { Empty, PageHeader, Panel, StatusBadge } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { formatDay, formatRelative, formatTime } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/schedule")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: () => rpc("classes.mine"),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "schedule")} | Proto AI` }],
  }),
  component: SchedulePage,
});

function SchedulePage() {
  const { lms, content, t, locale } = useI18n();
  const sessions = Route.useLoaderData();
  const upcoming = sessions.filter((session) => session.status !== "closed");
  const past = sessions.filter((session) => session.status === "closed").reverse();
  const title = (lessonId: string) => {
    const lesson = content.allLessons.find((item) => item.id === lessonId);
    return lesson ? t.lesson.numbered(lesson.num, lesson.title) : lessonId;
  };

  const row = (session: (typeof sessions)[number], showMine: boolean) => (
    <li key={session.id} className="flex items-center gap-4 py-3">
      <span
        className={cn(
          "flex w-16 shrink-0 flex-col items-center rounded-xl border px-2 py-1.5",
          session.status === "open"
            ? "border-success bg-success/10"
            : "border-border bg-secondary/40",
        )}
      >
        <span className="text-[11px] font-medium uppercase text-muted-foreground">
          {formatDay(session.startsAt, locale)}
        </span>
        <span className="font-display text-sm font-bold text-foreground">
          {formatTime(session.startsAt)}
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <Link
          to="/lesson/$lessonId"
          params={{ lessonId: session.lessonId }}
          className="block truncate text-sm font-medium text-foreground hover:text-primary"
        >
          {session.topic || title(session.lessonId)}
        </Link>
        <span className="block text-xs text-muted-foreground">
          {session.groupName} · {formatRelative(session.startsAt, lms)}
        </span>
      </span>
      {showMine ? (
        <StatusBadge status={session.myStatus ?? "absent"} />
      ) : session.status === "open" ? (
        session.myStatus && session.myStatus !== "absent" ? (
          <StatusBadge status={session.myStatus} />
        ) : (
          <Button asChild size="sm">
            <Link to="/scan">
              <ScanLine />
              {lms.schedule.scan}
            </Link>
          </Button>
        )
      ) : (
        <span className="text-xs text-muted-foreground">{lms.status.planned}</span>
      )}
    </li>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title={lms.schedule.title}
        subtitle={lms.schedule.subtitle}
        actions={
          <Button asChild>
            <Link to="/scan">
              <ScanLine />
              {lms.schedule.scan}
            </Link>
          </Button>
        }
      />
      {sessions.length === 0 ? (
        <Empty icon="🗓️">{lms.schedule.empty}</Empty>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Panel title={lms.schedule.upcoming}>
            {upcoming.length === 0 ? (
              <Empty>{lms.dashboard.noUpcoming}</Empty>
            ) : (
              <ul className="divide-y divide-border">
                {upcoming.map((session) => row(session, false))}
              </ul>
            )}
          </Panel>
          <Panel title={lms.schedule.past}>
            {past.length === 0 ? (
              <Empty>{lms.dashboard.noClasses}</Empty>
            ) : (
              <ul className="divide-y divide-border">
                {past.map((session) => row(session, true))}
              </ul>
            )}
          </Panel>
        </div>
      )}
    </div>
  );
}
