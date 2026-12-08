import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  ExternalLink,
  FileText,
  GraduationCap,
  Link2,
  Settings2,
} from "lucide-react";
import { z } from "zod";

import {
  AiLevelBadge,
  LetterBadge,
  ProgressBar,
  WorkStatusBadge,
} from "@/components/lms/campus-ui";
import { Avatar, Empty, Panel } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { periods } from "@/lms/campus";
import { useAction } from "@/lms/client";
import { formatDateTime } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc, type RpcOutput } from "@/lms/rpc";

const tabs = ["content", "grades", "sessions"] as const;

export const Route = createFileRoute("/c/$courseId/")({
  validateSearch: z.object({ tab: z.enum(tabs).optional() }),
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loaderDeps: ({ search }) => ({ tab: search.tab ?? "content" }),
  loader: async ({ params, deps }) => {
    const course = await rpc("campus.course", { id: params.courseId });
    const student = course.role === "student";
    const [grades, sessions] = await Promise.all([
      student && deps.tab === "grades"
        ? rpc("gradebook.mine", { courseId: params.courseId })
        : Promise.resolve(null),
      course.role !== "guest" && deps.tab === "sessions"
        ? rpc("campus.sessions", { courseId: params.courseId })
        : Promise.resolve(null),
    ]);
    return { ...course, grades, sessions };
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.course.title ?? ""} | Proto AI` }] }),
  component: CoursePage,
});

const kindIcon = {
  lesson: BookOpen,
  assignment: ClipboardCheck,
  quiz: CheckCircle2,
  link: Link2,
} as const;

function CoursePage() {
  const { lms, locale } = useI18n();
  const c = lms.campus;
  const data = Route.useLoaderData();
  const tab = Route.useSearch({ select: (search) => search.tab ?? "content" });
  const navigate = useNavigate();
  const router = useRouter();
  const run = useAction();
  const { course } = data;
  const tabLabels = {
    content: c.course.contents,
    grades: c.course.myGrades,
    sessions: c.course.sessions,
  };

  return (
    <div className="space-y-6">
      <section className="py-2 text-foreground">
        <div className="flex flex-wrap items-start gap-6">
          <div className="min-w-0 flex-[1_1_20rem]">
            <p className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted-foreground">
              <span className="rounded-md bg-secondary px-1.5 py-0.5 font-mono text-secondary-foreground">
                {course.code}
              </span>
              <span>{course.unitName}</span>
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {course.title}
            </h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">{course.summary}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <span className="flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
                <GraduationCap className="size-3.5" />
                {c.levels[course.level] ?? course.level}
              </span>
              <span className="rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
                {c.courses.credits(course.credits)}
              </span>
              <span className="rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
                {c.langs[course.language] ?? course.language}
              </span>
              <span
                className="flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground"
                title={c.ai.levels[course.aiLevel]?.text}
              >
                <Cpu className="size-3.5" />
                {c.course.aiPolicy}: {course.aiLevel} · {c.ai.levels[course.aiLevel]?.short}
              </span>
            </div>
          </div>
          <div className="w-full max-w-xs space-y-3 rounded-2xl border border-border bg-card p-4 shadow-sm">
            <p className="text-xs font-medium text-muted-foreground">{c.course.teachers}</p>
            {data.teachers.map((teacher) => (
              <div key={teacher.id} className="flex items-center gap-2">
                <Avatar name={teacher.name} hue={teacher.hue} size={30} />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">{teacher.name}</span>
                  <span className="block truncate text-[11px] text-muted-foreground">
                    {teacher.title}
                  </span>
                </span>
              </div>
            ))}
            {data.progress && (
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{c.course.progress}</span>
                  <span>{c.courses.progress(data.progress.done, data.progress.total)}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{
                      width: `${data.progress.total ? Math.round((data.progress.done / data.progress.total) * 100) : 0}%`,
                    }}
                  />
                </div>
              </div>
            )}
            {data.role === "staff" && (
              <Button asChild size="sm" className="w-full">
                <Link to="/teach/courses/$courseId" params={{ courseId: course.id }}>
                  <Settings2 />
                  {c.course.manage}
                </Link>
              </Button>
            )}
            {data.role === "guest" && (
              <Button
                size="sm"
                className="w-full"
                onClick={async () => {
                  if (
                    await run(() => rpc("campus.enroll", { courseId: course.id }), c.courses.joined)
                  )
                    await router.invalidate();
                }}
              >
                {c.courses.enroll}
              </Button>
            )}
          </div>
        </div>
      </section>

      {data.role === "guest" && (
        <p className="rounded-2xl border border-dashed border-border p-4 text-sm text-muted-foreground">
          {c.course.guest}
        </p>
      )}

      {data.role !== "guest" && (
        <div className="flex gap-1 overflow-x-auto rounded-2xl border border-border bg-card p-1">
          {tabs
            .filter((item) => item !== "grades" || data.role === "student")
            .map((item) => (
              <button
                key={item}
                type="button"
                onClick={() =>
                  void navigate({
                    to: "/c/$courseId",
                    params: { courseId: course.id },
                    search: { tab: item },
                  })
                }
                className={cn(
                  "whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition-colors",
                  tab === item
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {tabLabels[item]}
              </button>
            ))}
        </div>
      )}

      {tab === "content" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_20rem]">
          <div className="space-y-4">
            {data.modules.length === 0 && <Empty icon="🗂️">{c.course.empty}</Empty>}
            {data.modules.map((module, index) => (
              <section
                key={module.id}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
              >
                <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-border bg-muted/40 px-5 py-3">
                  <span className="font-mono text-xs font-semibold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-base font-semibold text-foreground">
                    {module.title}
                  </h2>
                  <span className="text-xs text-muted-foreground">
                    {c.course.weeks(module.weekFrom, module.weekTo)}
                  </span>
                  {module.summary && (
                    <p className="w-full text-sm text-muted-foreground">{module.summary}</p>
                  )}
                </header>
                <ul className="divide-y divide-border">
                  {module.items.map((item) => {
                    const Icon = kindIcon[item.kind] ?? FileText;
                    const finished =
                      item.done ||
                      item.work?.status === "submitted" ||
                      item.work?.status === "graded";
                    return (
                      <li key={item.id}>
                        <Link
                          to="/c/$courseId/i/$itemId"
                          params={{ courseId: course.id, itemId: item.id }}
                          className="flex flex-wrap items-center gap-3 px-5 py-3 transition-colors hover:bg-secondary/50"
                        >
                          <span
                            className={cn(
                              "flex size-9 shrink-0 items-center justify-center rounded-xl",
                              finished
                                ? "bg-success/15 text-success"
                                : item.kind === "assignment"
                                  ? "bg-primary/10 text-primary"
                                  : "bg-muted text-muted-foreground",
                            )}
                          >
                            {finished ? <Check className="size-4" /> : <Icon className="size-4" />}
                          </span>
                          <span className="min-w-40 flex-1">
                            <span className="block text-sm font-medium text-foreground">
                              {item.title}
                            </span>
                            <span className="block text-xs text-muted-foreground">
                              {c.course.kinds[item.kind]}
                              {item.dueAt &&
                                ` · ${c.course.due(formatDateTime(item.dueAt, locale))}`}
                              {item.points !== null && ` · ${c.course.points(item.points)}`}
                              {!item.published && ` · ${c.course.hidden}`}
                            </span>
                          </span>
                          {item.aiLevel !== null && <AiLevelBadge level={item.aiLevel} />}
                          {item.work && (
                            <span className="flex items-center gap-2">
                              <WorkStatusBadge status={item.work.status} />
                              {item.work.score !== null && (
                                <span className="font-mono text-xs font-semibold text-foreground">
                                  {item.work.score}/{item.work.maxScore}
                                </span>
                              )}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
          <div className="space-y-4">
            {course.outcomes.length > 0 && (
              <Panel title={c.course.outcomes}>
                <ol className="list-decimal space-y-1.5 pl-5 text-sm text-foreground/90">
                  {course.outcomes.map((outcome) => (
                    <li key={outcome}>{outcome}</li>
                  ))}
                </ol>
              </Panel>
            )}
            <Panel title={c.course.aiPolicy}>
              <AiLevelBadge level={course.aiLevel} />
              <p className="mt-2 text-sm text-muted-foreground">
                {c.ai.levels[course.aiLevel]?.text}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">{c.ai.scaleNote}</p>
            </Panel>
            {data.groups.length > 0 && (
              <Panel title={c.course.groups}>
                <div className="flex flex-wrap gap-1.5">
                  {data.groups.map((group) => (
                    <span
                      key={group.id}
                      className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground"
                    >
                      {group.name}
                    </span>
                  ))}
                </div>
              </Panel>
            )}
          </div>
        </div>
      )}

      {tab === "grades" && data.grades && <MyGrades grades={data.grades} />}

      {tab === "sessions" && (
        <Panel title={c.course.sessions}>
          {!data.sessions || data.sessions.length === 0 ? (
            <Empty>{c.course.noSessions}</Empty>
          ) : (
            <ul className="divide-y divide-border">
              {data.sessions.map((session) => (
                <li key={session.id} className="flex flex-wrap items-center gap-3 py-3 text-sm">
                  <CalendarDays className="size-4 text-primary" />
                  <span className="w-36 font-medium text-foreground">
                    {formatDateTime(session.startsAt, locale)}
                  </span>
                  <span className="min-w-40 flex-1 text-foreground/90">{session.topic}</span>
                  <span className="text-xs text-muted-foreground">{session.groupName}</span>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                    {lms.status[session.status]}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      )}
    </div>
  );
}

type GradesData = RpcOutput<"gradebook.mine">;

function MyGrades({ grades }: { grades: GradesData }) {
  const { lms } = useI18n();
  const c = lms.campus;
  const t = c.teachCourse;
  const me = grades.me;
  if (!me) return <Empty>{c.course.noSessions}</Empty>;
  const college = grades.institution.type === "college";
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_18rem]">
      <div className="space-y-4">
        {periods.map((period) => {
          const columns = grades.columns.filter((column) => column.period === period);
          if (columns.length === 0) return null;
          return (
            <Panel key={period} title={`${c.periodNames[period]} · ${me.scores[period] ?? "—"}`}>
              <ul className="divide-y divide-border text-sm">
                {columns.map((column) => {
                  const value = me.cells[column.id];
                  return (
                    <li key={column.id} className="flex items-center gap-3 py-2">
                      <span className="min-w-0 flex-1 truncate text-foreground">
                        {column.title}
                      </span>
                      <span className="text-xs text-muted-foreground">×{column.weight}</span>
                      <span className="w-16 text-right font-mono font-semibold text-foreground">
                        {value ?? "—"}/{column.max}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Panel>
          );
        })}
      </div>
      <Panel title={t.final}>
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">{t.admission}</dt>
            <dd
              title={me.final.provisional ? t.provisional : undefined}
              className={cn(
                "font-semibold",
                me.final.admission !== null &&
                  me.final.admission < grades.institution.admissionMin &&
                  "text-destructive",
              )}
            >
              {me.final.admission ?? "—"}
              {me.final.provisional && me.final.admission !== null && "*"}
              {!me.final.provisional &&
                me.final.admission !== null &&
                !me.final.admitted &&
                ` · ${t.notAdmitted}`}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">{c.periods.exam}</dt>
            <dd className="font-semibold">{me.scores.exam ?? "—"}</dd>
          </div>
          <div className="flex items-center justify-between border-t border-border pt-3">
            <dt className="text-muted-foreground">{t.final}</dt>
            <dd className="flex items-center gap-2 font-display text-2xl font-bold">
              {me.final.final ?? "—"}
              <LetterBadge letter={me.final.letter} />
            </dd>
          </div>
          {me.final.gpa !== null && (
            <div className="flex justify-between">
              <dt className="text-muted-foreground">{college ? t.mark : t.gpa}</dt>
              <dd className="font-semibold">{college ? me.final.mark : me.final.gpa}</dd>
            </div>
          )}
        </dl>
        <ProgressBar value={(me.final.admission ?? 0) / 100} className="mt-4" />
        <p className="mt-2 text-xs text-muted-foreground">{t.gradebookHint}</p>
        <Link
          to="/integrity"
          className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
        >
          {c.nav.integrity}
          <ExternalLink className="size-3" />
        </Link>
      </Panel>
    </div>
  );
}
