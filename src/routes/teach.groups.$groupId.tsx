import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  CalendarPlus,
  Copy,
  MonitorPlay,
  Play,
  RefreshCw,
  Square,
  Trash2,
  UserMinus,
  UserPlus,
} from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import {
  AnalyticsPanel,
  AttendancePanel,
  GradesPanel,
  SettingsPanel,
} from "@/components/lms/group-panels";
import { ProjectsPanel } from "@/components/lms/group-projects";
import { Avatar, Empty, PageHeader, Panel, RoleBadge, StatusBadge } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAction } from "@/lms/client";
import { formatDateTime } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";

const tabs = [
  "members",
  "projects",
  "schedule",
  "attendance",
  "grades",
  "analytics",
  "settings",
] as const;

export const Route = createFileRoute("/teach/groups/$groupId")({
  validateSearch: z.object({ tab: z.enum(tabs).optional() }),
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href, ["faculty", "admin"]);
  },
  loader: async ({ params }) => {
    const id = params.groupId;
    const [group, sessions, journal, book, analytics, projects] = await Promise.all([
      rpc("groups.get", { id }),
      rpc("classes.list", { groupId: id }),
      rpc("classes.journal", { groupId: id }),
      rpc("teach.gradebook", { groupId: id }),
      rpc("teach.analytics", { groupId: id }),
      rpc("groups.projects", { id }),
    ]);
    return { group, sessions, journal, book, analytics, projects };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.group.group?.name ?? "—"} | Proto AI` }],
  }),
  component: GroupPage,
});

const weekdayOrder = [1, 2, 3, 4, 5, 6, 0];

function GroupPage() {
  const { group: data, sessions, journal, book, analytics, projects } = Route.useLoaderData();
  const tab = Route.useSearch({ select: (search) => search.tab ?? "members" });
  const { lms, content, t, locale } = useI18n();
  const router = useRouter();
  const navigate = useNavigate();
  const run = useAction();
  const tg = lms.teach.group;
  const group = data.group;
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState({
    startDate: new Date().toISOString().slice(0, 10),
    time: "10:00",
    weekdays: [2, 4],
    dueDays: 7,
    replace: false,
  });

  if (!group) return null;
  const invite =
    typeof window !== "undefined" ? `${window.location.origin}/register?code=${group.code}` : "";
  const lessonTitle = (id: string) => {
    const lesson = content.allLessons.find((item) => item.id === id);
    return lesson ? t.lesson.numbered(lesson.num, lesson.title) : id;
  };
  const refresh = () => router.invalidate();

  return (
    <div className="space-y-6">
      <Link
        to="/teach"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="size-4" />
        {lms.teach.overview.title}
      </Link>
      <PageHeader
        title={group.name}
        subtitle={`${content.tracks.find((track) => track.id === group.trackId)?.title ?? ""} · ${lms.teach.overview.members(data.members.length)}`}
        actions={
          <button
            type="button"
            onClick={() => void navigator.clipboard.writeText(group.code)}
            className="flex items-center gap-2 rounded-xl border border-primary/30 bg-secondary/60 px-4 py-2 font-mono text-lg font-bold tracking-[0.25em] text-primary"
            title={lms.actions.copy}
          >
            {group.code}
            <Copy className="size-4" />
          </button>
        }
      />

      <div className="flex gap-1 overflow-x-auto rounded-2xl border border-border bg-card p-1">
        {tabs.map((item) => (
          <Link
            key={item}
            to="/teach/groups/$groupId"
            params={{ groupId: group.id }}
            search={{ tab: item }}
            className={cn(
              "whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition-colors",
              tab === item
                ? "bg-primary text-primary-foreground shadow"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            {tg.tabs[item]}
          </Link>
        ))}
      </div>

      {tab === "members" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_20rem]">
          <Panel>
            {data.members.length === 0 ? (
              <Empty icon="👥">{tg.noMembers}</Empty>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-xs text-muted-foreground">
                      <th className="py-2 text-left font-medium">{tg.student}</th>
                      <th className="px-2 py-2 text-center font-medium">{tg.lessons}</th>
                      <th className="px-2 py-2 text-center font-medium">{tg.attended}</th>
                      <th className="px-2 py-2 text-center font-medium">{tg.submitted}</th>
                      <th className="px-2 py-2 text-center font-medium">{tg.xp}</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {data.members.map((member) => (
                      <tr key={member.id} className="border-b border-border/60 last:border-0">
                        <td className="py-2.5">
                          <span className="flex items-center gap-2.5">
                            <Avatar name={member.name} hue={member.hue} size={32} />
                            <span className="min-w-0">
                              <span className="block truncate font-medium text-foreground">
                                {member.name}
                              </span>
                              <span className="block truncate text-xs text-muted-foreground">
                                {member.email}
                              </span>
                            </span>
                            {member.role !== "student" && <RoleBadge role={member.role} />}
                          </span>
                        </td>
                        <td className="px-2 text-center">{member.lessons}</td>
                        <td className="px-2 text-center">
                          {member.attended}/{data.closedSessions}
                        </td>
                        <td className="px-2 text-center">{member.submitted}</td>
                        <td className="px-2 text-center font-mono text-xs">{member.xp}</td>
                        <td className="text-right">
                          <button
                            type="button"
                            title={tg.remove}
                            onClick={async () => {
                              if (
                                await run(() =>
                                  rpc("groups.removeMember", { id: group.id, userId: member.id }),
                                )
                              )
                                await refresh();
                            }}
                            className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                          >
                            <UserMinus className="size-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Panel>
          <div className="space-y-6">
            <Panel title={tg.code}>
              <p className="text-xs text-muted-foreground">{tg.codeHint}</p>
              <p className="mt-3 text-xs font-medium text-foreground">{tg.inviteLink}</p>
              <div className="mt-1 flex gap-2">
                <input
                  readOnly
                  value={invite}
                  className="h-9 min-w-0 flex-1 rounded-lg border border-input bg-muted/40 px-2 text-xs"
                />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => void navigator.clipboard.writeText(invite)}
                >
                  <Copy />
                </Button>
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="mt-2"
                onClick={async () => {
                  if (await run(() => rpc("groups.newCode", { id: group.id }))) await refresh();
                }}
              >
                <RefreshCw />
                {tg.newCode}
              </Button>
            </Panel>
            <Panel title={tg.addByEmail}>
              <form
                className="flex gap-2"
                onSubmit={async (event) => {
                  event.preventDefault();
                  if (await run(() => rpc("groups.addMember", { id: group.id, email }))) {
                    setEmail("");
                    await refresh();
                  }
                }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-9 min-w-0 flex-1 rounded-lg border border-input bg-background px-2 text-sm"
                />
                <Button size="sm" type="submit">
                  <UserPlus />
                  {tg.add}
                </Button>
              </form>
            </Panel>
          </div>
        </div>
      )}

      {tab === "schedule" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_20rem]">
          <Panel>
            {sessions.length === 0 ? (
              <Empty icon="🗓️">{tg.noSessionsYet}</Empty>
            ) : (
              <ul className="divide-y divide-border">
                {sessions.map((session) => (
                  <li key={session.id} className="flex flex-wrap items-center gap-3 py-3">
                    <span className="w-28 shrink-0 text-sm font-semibold">
                      {formatDateTime(session.startsAt, locale)}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm">
                      {session.topic || lessonTitle(session.lessonId)}
                    </span>
                    {session.status !== "planned" && (
                      <span className="text-xs text-muted-foreground">
                        {tg.present}: {session.present}/{session.total}
                      </span>
                    )}
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-xs",
                        session.status === "open"
                          ? "bg-success/15 text-success"
                          : "bg-muted text-muted-foreground",
                      )}
                    >
                      {lms.status[session.status]}
                    </span>
                    {session.status === "open" ? (
                      <>
                        <Button
                          size="sm"
                          className="bg-success hover:bg-success/90"
                          onClick={() =>
                            void navigate({
                              to: "/teach/live/$sessionId",
                              params: { sessionId: session.id },
                            })
                          }
                        >
                          <MonitorPlay />
                          {tg.live}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={async () => {
                            if (await run(() => rpc("classes.close", { id: session.id })))
                              await refresh();
                          }}
                        >
                          <Square />
                          {tg.close}
                        </Button>
                      </>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={async () => {
                          if (await run(() => rpc("classes.open", { id: session.id }))) {
                            await navigate({
                              to: "/teach/live/$sessionId",
                              params: { sessionId: session.id },
                            });
                          }
                        }}
                      >
                        <Play />
                        {tg.open}
                      </Button>
                    )}
                    {session.status === "planned" && (
                      <button
                        type="button"
                        title={tg.deleteSession}
                        onClick={async () => {
                          if (await run(() => rpc("classes.remove", { id: session.id })))
                            await refresh();
                        }}
                        className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </Panel>
          <Panel title={tg.planTitle}>
            <p className="-mt-2 mb-4 text-xs text-muted-foreground">{tg.planText}</p>
            <form
              className="space-y-3"
              onSubmit={async (event) => {
                event.preventDefault();
                const done = await run(() => rpc("classes.plan", { groupId: group.id, ...plan }));
                if (done) await refresh();
              }}
            >
              <div className="grid grid-cols-2 gap-2">
                <label className="text-sm">
                  {tg.startDate}
                  <input
                    type="date"
                    value={plan.startDate}
                    onChange={(event) =>
                      setPlan((prev) => ({ ...prev, startDate: event.target.value }))
                    }
                    className="mt-1 h-9 w-full rounded-lg border border-input bg-background px-2"
                  />
                </label>
                <label className="text-sm">
                  {tg.time}
                  <input
                    type="time"
                    value={plan.time}
                    onChange={(event) => setPlan((prev) => ({ ...prev, time: event.target.value }))}
                    className="mt-1 h-9 w-full rounded-lg border border-input bg-background px-2"
                  />
                </label>
              </div>
              <div>
                <p className="text-sm">{tg.weekdays}</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {weekdayOrder.map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() =>
                        setPlan((prev) => ({
                          ...prev,
                          weekdays: prev.weekdays.includes(day)
                            ? prev.weekdays.filter((item) => item !== day)
                            : [...prev.weekdays, day],
                        }))
                      }
                      className={cn(
                        "size-9 rounded-lg border text-xs font-semibold",
                        plan.weekdays.includes(day)
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground",
                      )}
                    >
                      {lms.time.weekdays[day]}
                    </button>
                  ))}
                </div>
              </div>
              <label className="block text-sm">
                {tg.dueDays}
                <input
                  type="number"
                  min={0}
                  max={30}
                  value={plan.dueDays}
                  onChange={(event) =>
                    setPlan((prev) => ({ ...prev, dueDays: Number(event.target.value) }))
                  }
                  className="mt-1 h-9 w-24 rounded-lg border border-input bg-background px-2"
                />
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={plan.replace}
                  onChange={(event) =>
                    setPlan((prev) => ({ ...prev, replace: event.target.checked }))
                  }
                />
                {tg.replace}
              </label>
              <Button type="submit" className="w-full" disabled={plan.weekdays.length === 0}>
                <CalendarPlus />
                {tg.plan}
              </Button>
            </form>
          </Panel>
        </div>
      )}

      {tab === "projects" && <ProjectsPanel rows={projects} trackId={group.trackId} />}
      {tab === "attendance" && <AttendancePanel journal={journal} />}
      {tab === "grades" && <GradesPanel book={book} />}
      {tab === "analytics" && <AnalyticsPanel data={analytics} />}
      {tab === "settings" && (
        <SettingsPanel group={{ id: group.id, name: group.name, trackId: group.trackId }} />
      )}
    </div>
  );
}
