import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarClock,
  Flame,
  Medal,
  MessageSquareText,
  Presentation,
  ScanLine,
  Sparkles,
  Star,
  Target,
  Users,
} from "lucide-react";
import { lazy, Suspense, useState } from "react";

import {
  courseGradient,
  LetterBadge,
  ProgressBar,
  WorkStatusBadge,
} from "@/components/lms/campus-ui";
import { Heatmap } from "@/components/lms/heatmap";
import { Empty, Panel, Ring, Stat, StatusBadge } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { useAction, useLms } from "@/lms/client";
import { formatDateTime, formatRelative } from "@/lms/format";
import { achievementIcons, levelOf, type AchievementKey } from "@/lms/gamification";
import { requireUser } from "@/lms/guards";
import { rpc, type RpcOutput } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

// The Proto AI Engineering card loads only for a student who has started the course: a mark under
// the course's id ("eng.aie", lib/engineering-marks.ts, written out here so that the dashboard does
// not import the course to find out).
const AieContinue = lazy(() =>
  import("@/components/lms/aie-course").then((module) => ({ default: module.AieContinue })),
);

function EngineeringCard() {
  const { progress, hydrated } = useLms();
  const started = hydrated && (progress.steps["eng.aie"] ?? []).length > 0;
  if (!started) return null;
  return (
    <Suspense fallback={null}>
      <AieContinue />
    </Suspense>
  );
}

export const Route = createFileRoute("/dashboard")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: async ({ context }) => {
    const teacher = context.lms.user?.role === "faculty" || context.lms.user?.role === "admin";
    const [dashboard, announcements, teaching, campus, tasks] = await Promise.all([
      rpc("learn.dashboard"),
      rpc("social.announcements"),
      teacher ? rpc("teach.overview") : Promise.resolve(null),
      rpc("campus.mine"),
      rpc("work.mine", {}),
    ]);
    return { dashboard, announcements, teaching, campus, tasks };
  },
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "dashboard")} | Proto AI` }],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const { lms, content, t, locale } = useI18n();
  const { dashboard: d, announcements, teaching, campus, tasks } = Route.useLoaderData();
  const user = Route.useRouteContext({ select: (context) => context.lms.user });
  const router = useRouter();
  const run = useAction();
  const [code, setCode] = useState("");
  const lessonTitle = (id: string) => {
    const lesson = content.allLessons.find((item) => item.id === id);
    return lesson ? t.lesson.numbered(lesson.num, lesson.title) : id;
  };
  const next = d.nextLessonId
    ? content.allLessons.find((lesson) => lesson.id === d.nextLessonId)
    : null;
  const track = content.tracks.find((item) => item.id === d.trackId);
  const level = levelOf(d.xp);
  const percent = d.trackTotal ? d.trackDone / d.trackTotal : 0;
  const openNow = d.upcoming.find((session) => session.status === "open");
  const firstName = (user?.name ?? "").split(" ")[0] ?? "";

  return (
    <div className="space-y-6">
      <section className="py-2">
        <div className="flex flex-wrap items-center gap-8">
          {/* Wide enough that on a phone the ring drops below the text instead of squeezing it. */}
          <div className="min-w-0 flex-[1_1_17rem]">
            <p className="text-sm font-medium text-primary">{track?.title}</p>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {lms.dashboard.hello(firstName)}
            </h1>
            <p className="mt-2 text-muted-foreground">{lms.dashboard.subtitle}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {next ? (
                <Button asChild size="lg" className="h-12 rounded-xl">
                  <Link to="/lesson/$lessonId" params={{ lessonId: next.id }}>
                    {d.trackDone === 0 ? lms.dashboard.start : lms.dashboard.continue}
                    <ArrowRight />
                  </Link>
                </Button>
              ) : (
                <Button asChild size="lg" className="h-12 rounded-xl">
                  <Link to="/certificate">
                    {lms.dashboard.trackDone} <Sparkles />
                  </Link>
                </Button>
              )}
              {next && (
                <span className="text-sm text-muted-foreground">
                  {lms.dashboard.nextLesson}:{" "}
                  <span className="font-medium text-foreground">{lessonTitle(next.id)}</span>
                </span>
              )}
            </div>
            <div className="mt-6 max-w-md">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Star className="size-3.5 text-chart-4" />
                  {lms.level(level.level)} · {lms.levels[level.level - 1]}
                </span>
                <span>
                  {level.ceiling === null ? lms.maxLevel : lms.xpToNext(level.ceiling - d.xp)}
                </span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-chart-2 via-primary to-chart-5"
                  style={{ width: `${level.progress * 100}%` }}
                />
              </div>
            </div>
          </div>
          <Ring
            value={percent}
            size={150}
            stroke={12}
            tone="url(#ring-gradient)"
            className="mx-auto text-foreground"
          >
            <svg width="0" height="0" className="absolute">
              <defs>
                <linearGradient id="ring-gradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#7fe7ff" />
                  <stop offset="1" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
            <span className="font-display text-3xl font-extrabold">
              {Math.round(percent * 100)}%
            </span>
            <span className="text-[11px] text-muted-foreground">
              {lms.dashboard.lessonsOf(d.trackDone, d.trackTotal)}
            </span>
          </Ring>
        </div>
      </section>

      {openNow && (
        <Link
          to="/scan"
          className="flex items-center gap-4 rounded-2xl border border-success/30 bg-success/10 p-4 transition-colors hover:bg-success/15"
        >
          <span className="relative flex size-11 items-center justify-center rounded-xl bg-success text-white">
            <ScanLine className="size-5" />
            <span className="absolute -right-1 -top-1 size-3 animate-ping rounded-full bg-success" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-foreground">{lms.dashboard.openClass}</span>
            <span className="block truncate text-sm text-muted-foreground">
              {openNow.groupName} · {openNow.topic || lessonTitle(openNow.lessonId)}
            </span>
          </span>
          <ArrowRight className="size-5 text-success" />
        </Link>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat
          label={lms.dashboard.streak}
          value={lms.dashboard.streakDays(d.streak)}
          icon={<Flame className="size-4 text-chart-4" />}
        />
        <Stat
          label={lms.dashboard.attendance}
          value={d.attendance.percent === null ? "—" : `${d.attendance.percent}%`}
          hint={
            d.attendance.percent === null
              ? lms.dashboard.noClasses
              : `${d.attendance.attended} / ${d.attendance.total}`
          }
          icon={<CalendarClock className="size-4" />}
        />
        <Stat
          label={lms.dashboard.score}
          value={`${d.score} / ${d.maxScore}`}
          icon={<Target className="size-4" />}
        />
        <Stat
          label={lms.dashboard.rank}
          value={d.rank ? lms.dashboard.rankOf(d.rank.rank, d.rank.size) : "—"}
          icon={<Medal className="size-4" />}
        />
      </div>

      <EngineeringCard />

      <MyCourses courses={campus.learning} />

      {teaching && (
        <Link
          to="/teach"
          className="flex flex-wrap items-center gap-4 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 to-chart-5/10 p-5 transition-colors hover:border-primary/40"
        >
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Presentation className="size-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-foreground">{lms.dashboard.teaching}</span>
            <span className="block text-sm text-muted-foreground">
              {lms.teach.overview.groups(teaching.groups.length)} ·{" "}
              {lms.teach.overview.pending(teaching.pending)}
            </span>
          </span>
          <span className="flex items-center gap-1 text-sm font-medium text-primary">
            {lms.dashboard.toTeach} <ArrowRight className="size-4" />
          </span>
        </Link>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Panel title={lms.dashboard.activity}>
            <Heatmap activity={d.activity} today={d.today} />
          </Panel>
          <Panel title={lms.dashboard.upcoming}>
            {d.upcoming.length === 0 ? (
              <Empty>{lms.dashboard.noUpcoming}</Empty>
            ) : (
              <ul className="divide-y divide-border">
                {d.upcoming.map((session) => (
                  <li key={session.id} className="flex items-center gap-4 py-3">
                    <span className="w-24 shrink-0 text-sm font-semibold text-foreground">
                      {formatDateTime(session.startsAt, locale)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-foreground">
                        {session.topic || lessonTitle(session.lessonId)}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {session.groupName} · {formatRelative(session.startsAt, lms)}
                      </span>
                    </span>
                    {session.status === "open" && (
                      <Button asChild size="sm">
                        <Link to="/scan">{lms.dashboard.scan}</Link>
                      </Button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </Panel>
          <Panel title={lms.dashboard.deadlines}>
            {d.deadlines.length === 0 ? (
              <Empty>{lms.dashboard.noDeadlines}</Empty>
            ) : (
              <ul className="space-y-2">
                {d.deadlines.map((item) => (
                  <li key={item.lessonId}>
                    <Link
                      to="/assignments/$lessonId"
                      params={{ lessonId: item.lessonId }}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border px-3 py-2.5 text-sm transition-colors hover:border-primary/40"
                    >
                      <span className="truncate">{lessonTitle(item.lessonId)}</span>
                      <span
                        className={`shrink-0 text-xs font-medium ${item.soon ? "text-destructive" : "text-muted-foreground"}`}
                      >
                        {lms.dashboard.due(formatDateTime(item.dueAt, locale))}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
          <OpenTasks tasks={tasks} />
        </div>

        <div className="space-y-6">
          {d.groups.length === 0 && !teaching?.groups.length && (
            <Panel title={lms.dashboard.joinTitle}>
              <p className="text-sm text-muted-foreground">{lms.dashboard.joinText}</p>
              <form
                className="mt-3 flex gap-2"
                onSubmit={async (event) => {
                  event.preventDefault();
                  const joined = await run(() => rpc("groups.join", { code }));
                  if (joined) {
                    setCode("");
                    await router.invalidate();
                  }
                }}
              >
                <input
                  value={code}
                  onChange={(event) => setCode(event.target.value.toUpperCase())}
                  className="h-10 min-w-0 flex-1 rounded-xl border border-input bg-background px-3 font-mono uppercase tracking-widest"
                  placeholder="ABC123"
                />
                <Button type="submit" className="h-10 rounded-xl">
                  <Users />
                  {lms.dashboard.join}
                </Button>
              </form>
            </Panel>
          )}
          <Panel title={lms.dashboard.feedback}>
            {d.feedback.length === 0 ? (
              <Empty>{lms.dashboard.noFeedback}</Empty>
            ) : (
              <ul className="space-y-2">
                {d.feedback.map((item) => (
                  <li key={item.lessonId}>
                    <Link
                      to="/assignments/$lessonId"
                      params={{ lessonId: item.lessonId }}
                      className="flex items-center gap-3 rounded-xl border border-border px-3 py-2.5 transition-colors hover:border-primary/40"
                    >
                      <MessageSquareText className="size-4 shrink-0 text-primary" />
                      <span className="min-w-0 flex-1 truncate text-sm">
                        {lessonTitle(item.lessonId)}
                      </span>
                      {item.score !== null && item.maxScore !== null && (
                        <span className="font-mono text-xs font-semibold text-foreground">
                          {item.score}/{item.maxScore}
                        </span>
                      )}
                      <StatusBadge status={item.status as "accepted" | "returned"} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
          <Panel
            title={lms.dashboard.achievements}
            action={
              <Link to="/achievements" className="text-xs font-medium text-primary hover:underline">
                {lms.dashboard.allAchievements}
              </Link>
            }
          >
            {d.achievements.length === 0 ? (
              <Empty icon="🏅">{lms.achievements.locked}</Empty>
            ) : (
              <div className="flex flex-wrap gap-2">
                {d.achievements.map((key) => (
                  <span
                    key={key}
                    title={lms.achievements.items[key as AchievementKey]?.[1]}
                    className="flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium"
                  >
                    <span>{achievementIcons[key as AchievementKey]}</span>
                    {lms.achievements.items[key as AchievementKey]?.[0]}
                  </span>
                ))}
              </div>
            )}
          </Panel>
          <Panel title={lms.dashboard.announcements}>
            {announcements.length === 0 ? (
              <Empty>{lms.dashboard.noAnnouncements}</Empty>
            ) : (
              <ul className="space-y-4">
                {announcements.slice(0, 4).map((item) => (
                  <li key={item.id} className="border-l-2 border-primary/40 pl-3">
                    <p className="font-medium text-foreground">{item.title}</p>
                    <p className="mt-0.5 line-clamp-3 text-sm text-muted-foreground">{item.body}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.authorName}
                      {item.groupName ? ` · ${item.groupName}` : ""} ·{" "}
                      {formatRelative(item.createdAt, lms)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}

// The campus courses next to the Proto AI track: progress and the current admission rating.
function MyCourses({ courses }: { courses: RpcOutput<"campus.mine">["learning"] }) {
  const { lms } = useI18n();
  const c = lms.campus;
  const native = courses.filter((course) => course.kind === "native");
  if (native.length === 0) return null;
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-semibold text-foreground">
          {c.dashboard.myCourses}
        </h2>
        <Link
          to="/courses"
          className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          {c.dashboard.allCourses}
          <ArrowRight className="size-4" />
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {native.slice(0, 4).map((course) => (
          <Link
            key={course.id}
            to="/c/$courseId"
            params={{ courseId: course.id }}
            className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="block h-1.5" style={{ background: courseGradient(course.hue) }} />
            <span className="block space-y-2 p-4">
              <span className="block font-mono text-[11px] text-muted-foreground">
                {course.code}
              </span>
              <span className="line-clamp-2 block font-display font-semibold leading-snug text-foreground">
                {course.title}
              </span>
              <ProgressBar value={course.total ? course.done / course.total : 0} />
              <span className="flex items-center justify-between text-xs text-muted-foreground">
                {c.courses.progress(course.done, course.total)}
                <span className="flex items-center gap-1.5">
                  {course.admission ?? "—"}
                  <LetterBadge letter={course.letter} />
                </span>
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

// Unfinished assignments of the campus courses, nearest deadline first.
function OpenTasks({ tasks }: { tasks: RpcOutput<"work.mine"> }) {
  const { lms, locale } = useI18n();
  const c = lms.campus;
  const open = tasks
    .filter((task) => task.status === null || task.status === "draft" || task.status === "returned")
    .slice(0, 5);
  if (open.length === 0) return null;
  return (
    <Panel
      title={c.dashboard.openTasks}
      action={
        <Link to="/work" className="text-xs font-medium text-primary hover:underline">
          {c.nav.work}
        </Link>
      }
    >
      <ul className="space-y-2">
        {open.map((task) => (
          <li key={task.itemId}>
            <Link
              to="/c/$courseId/i/$itemId"
              params={{ courseId: task.courseId, itemId: task.itemId }}
              className="flex items-center gap-3 rounded-xl border border-border px-3 py-2.5 text-sm transition-colors hover:border-primary/40"
            >
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ background: courseGradient(task.hue) }}
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-foreground">{task.title}</span>
                <span className="block truncate text-xs text-muted-foreground">
                  {task.courseCode}
                </span>
              </span>
              {task.status && <WorkStatusBadge status={task.status} />}
              {task.dueAt && (
                <span className="shrink-0 text-xs text-muted-foreground">
                  {formatDateTime(task.dueAt, locale)}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
