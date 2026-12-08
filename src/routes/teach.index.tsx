import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, ClipboardList, Play, Plus, QrCode, Users } from "lucide-react";
import { useState } from "react";

import { Avatar, Empty, PageHeader, Panel, Ring } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { useAction } from "@/lms/client";
import { trackIds } from "@/lms/course";
import { formatDateTime, formatDay, formatRelative } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/teach/")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href, ["faculty", "admin"]);
  },
  loader: async () => {
    const [overview, sessions] = await Promise.all([
      rpc("teach.overview"),
      rpc("classes.teaching"),
    ]);
    return { overview, sessions };
  },
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "teach")} | Proto AI` }],
  }),
  component: TeachPage,
});

function TeachPage() {
  const { lms, content, t, locale } = useI18n();
  const { overview, sessions } = Route.useLoaderData();
  const router = useRouter();
  const navigate = useNavigate();
  const run = useAction();
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [trackId, setTrackId] = useState<string>("full");
  const to = lms.teach.overview;
  const lessonTitle = (id: string) => {
    const lesson = content.allLessons.find((item) => item.id === id);
    return lesson ? t.lesson.numbered(lesson.num, lesson.title) : id;
  };

  async function start(id: string, open: boolean) {
    if (!open) {
      const done = await run(() => rpc("classes.open", { id }));
      if (!done) return;
    }
    await navigate({ to: "/teach/live/$sessionId", params: { sessionId: id } });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={lms.nav.teaching}
        title={to.title}
        subtitle={to.subtitle}
        actions={
          <>
            <Button asChild variant="outline">
              <Link to="/teach/review" search={{ status: "submitted" }}>
                <ClipboardList />
                {to.toReview}
                {overview.pending > 0 && (
                  <span className="rounded-full bg-destructive px-1.5 text-[11px] font-bold text-white">
                    {overview.pending}
                  </span>
                )}
              </Link>
            </Button>
            <Button onClick={() => setCreating((value) => !value)}>
              <Plus />
              {to.newGroup}
            </Button>
          </>
        }
      />

      {creating && (
        <Panel>
          <form
            className="flex flex-wrap items-end gap-3"
            onSubmit={async (event) => {
              event.preventDefault();
              const made = await run(() => rpc("groups.create", { name, trackId }));
              if (made) {
                setCreating(false);
                setName("");
                await navigate({ to: "/teach/groups/$groupId", params: { groupId: made.id } });
              }
            }}
          >
            <label className="min-w-48 flex-1">
              <span className="text-sm font-medium">{to.groupName}</span>
              <input
                required
                minLength={2}
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-1 h-10 w-full rounded-xl border border-input bg-background px-3"
                placeholder="ПИ-24"
              />
            </label>
            <label>
              <span className="text-sm font-medium">{to.track}</span>
              <select
                value={trackId}
                onChange={(event) => setTrackId(event.target.value)}
                className="mt-1 h-10 rounded-xl border border-input bg-background px-3"
              >
                {trackIds.map((id) => (
                  <option key={id} value={id}>
                    {content.tracks.find((track) => track.id === id)?.title}
                  </option>
                ))}
              </select>
            </label>
            <Button type="submit" className="h-10">
              {to.create}
            </Button>
          </form>
        </Panel>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Panel title={to.today}>
            {sessions.length === 0 ? (
              <Empty>{to.noSessions}</Empty>
            ) : (
              <ul className="divide-y divide-border">
                {sessions.map((session) => (
                  <li key={session.id} className="flex flex-wrap items-center gap-3 py-3">
                    <span className="w-28 shrink-0">
                      <span className="block text-sm font-semibold text-foreground">
                        {formatDateTime(session.startsAt, locale)}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {formatRelative(session.startsAt, lms)}
                      </span>
                    </span>
                    {/* The title keeps a readable width; on a phone the button moves to its own line. */}
                    <span className="min-w-40 flex-1">
                      <span className="block truncate text-sm text-foreground">
                        {session.topic || lessonTitle(session.lessonId)}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {session.groupName}
                      </span>
                    </span>
                    <Button
                      size="sm"
                      variant={session.status === "open" ? "default" : "outline"}
                      className={
                        session.status === "open"
                          ? "ml-auto bg-success hover:bg-success/90"
                          : "ml-auto"
                      }
                      onClick={() => void start(session.id, session.status === "open")}
                    >
                      {session.status === "open" ? <QrCode /> : <Play />}
                      {session.status === "open" ? to.resume : to.start}
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          {overview.groups.length === 0 ? (
            <Empty icon="👩‍🏫">{to.noGroups}</Empty>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {overview.groups.map((group) => (
                <Link
                  key={group.id}
                  to="/teach/groups/$groupId"
                  params={{ groupId: group.id }}
                  className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-display text-lg font-bold text-foreground">
                        {group.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {content.tracks.find((track) => track.id === group.trackId)?.title}
                      </p>
                    </div>
                    <span className="rounded-lg bg-secondary px-2 py-1 font-mono text-xs font-semibold tracking-widest text-primary">
                      {group.code}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <Ring value={group.progress / 100} size={64} stroke={7}>
                      <span className="text-sm font-bold">{group.progress}%</span>
                    </Ring>
                    <dl className="grid flex-1 grid-cols-2 gap-2 text-sm">
                      <div>
                        <dt className="text-xs text-muted-foreground">{to.attendance}</dt>
                        <dd className="font-semibold text-foreground">
                          {group.attendance === null ? "—" : `${group.attendance}%`}
                        </dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Users className="size-3" />
                        </dt>
                        <dd className="font-semibold text-foreground">
                          {to.members(group.members)}
                        </dd>
                      </div>
                    </dl>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    {group.pending > 0 ? (
                      <span className="rounded-full bg-chart-4/15 px-2 py-0.5 text-xs font-semibold">
                        {to.pending(group.pending)}
                      </span>
                    ) : (
                      <span />
                    )}
                    <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <Panel
          title={
            <span className="flex items-center gap-2">
              <AlertTriangle className="size-4 text-chart-4" />
              {to.risk}
            </span>
          }
        >
          <p className="-mt-2 mb-3 text-xs text-muted-foreground">{to.riskText}</p>
          {overview.atRisk.length === 0 ? (
            <Empty icon="✨">{to.noRisk}</Empty>
          ) : (
            <ul className="space-y-2">
              {overview.atRisk.map((student) => (
                <li key={`${student.groupId}-${student.id}`}>
                  <Link
                    to="/teach/groups/$groupId"
                    params={{ groupId: student.groupId }}
                    className="flex items-center gap-3 rounded-xl border border-border p-2.5 transition-colors hover:border-chart-4/50"
                  >
                    <Avatar name={student.name} hue={student.hue} size={34} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-foreground">
                        {student.name}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {student.groupName} ·{" "}
                        {to.silent(student.lastDay ? formatDay(student.lastDay, locale) : null)}
                      </span>
                    </span>
                    {student.misses > 0 && (
                      <span className="text-xs font-semibold text-destructive">
                        {to.misses(student.misses)}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}
