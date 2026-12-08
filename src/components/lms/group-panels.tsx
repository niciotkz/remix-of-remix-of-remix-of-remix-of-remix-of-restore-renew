import { useRouter } from "@tanstack/react-router";
import { Download, Megaphone } from "lucide-react";
import { useState } from "react";

import { Avatar, Bars, Columns, Empty, Panel } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAction } from "@/lms/client";
import { trackIds } from "@/lms/course";
import { downloadCsv, formatDay } from "@/lms/format";
import { rpc, type RpcOutput } from "@/lms/rpc";
import type { AttendanceStatus } from "@/lms/types";

const cycle: AttendanceStatus[] = ["present", "late", "excused", "absent"];
const cellTone: Record<AttendanceStatus, string> = {
  present: "bg-success text-white",
  late: "bg-chart-4 text-white",
  excused: "bg-primary/70 text-white",
  absent: "bg-destructive/80 text-white",
};
const cellMark: Record<AttendanceStatus, string> = {
  present: "✓",
  late: "≈",
  excused: "У",
  absent: "✕",
};

export function AttendancePanel({ journal }: { journal: RpcOutput<"classes.journal"> }) {
  const { lms, content, locale } = useI18n();
  const router = useRouter();
  const run = useAction();
  const sessions = journal.sessions.filter((session) => session.status !== "planned");
  const lessonNum = (id: string) =>
    content.allLessons.find((lesson) => lesson.id === id)?.num ?? "";

  if (sessions.length === 0) return <Empty icon="🗓️">{lms.teach.group.noSessionsYet}</Empty>;

  return (
    <Panel
      action={
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            downloadCsv("attendance.csv", [
              [
                lms.teach.group.student,
                ...sessions.map(
                  (session) =>
                    `${session.topic || lessonNum(session.lessonId)} · ${formatDay(session.startsAt, locale)}`,
                ),
              ],
              ...journal.students.map((student) => [
                student.name,
                ...sessions.map((session) => {
                  const status = journal.marks[`${session.id}:${student.id}`] as
                    AttendanceStatus | undefined;
                  return status ? lms.status[status] : "";
                }),
              ]),
            ])
          }
        >
          <Download />
          {lms.actions.exportCsv}
        </Button>
      }
    >
      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-1 text-sm">
          <thead>
            <tr>
              <th className="sticky left-0 bg-card text-left text-xs font-medium text-muted-foreground">
                {lms.teach.group.student}
              </th>
              {sessions.map((session) => (
                <th
                  key={session.id}
                  className="min-w-10 text-center text-[11px] font-medium text-muted-foreground"
                >
                  <span
                    className="block max-w-16 truncate font-semibold text-foreground"
                    title={session.topic || undefined}
                  >
                    {session.topic || lessonNum(session.lessonId)}
                  </span>
                  {formatDay(session.startsAt, locale)}
                </th>
              ))}
              <th className="text-right text-xs font-medium text-muted-foreground">%</th>
            </tr>
          </thead>
          <tbody>
            {journal.students.map((student) => {
              const marks = sessions.map(
                (session) =>
                  journal.marks[`${session.id}:${student.id}`] as AttendanceStatus | undefined,
              );
              const counted = marks.filter((mark) => mark && mark !== "excused");
              const attended = counted.filter(
                (mark) => mark === "present" || mark === "late",
              ).length;
              return (
                <tr key={student.id}>
                  <td className="sticky left-0 bg-card pr-3">
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <Avatar name={student.name} hue={student.hue} size={26} />
                      {student.name}
                    </span>
                  </td>
                  {sessions.map((session, i) => {
                    const mark = marks[i];
                    return (
                      <td key={session.id} className="text-center">
                        <button
                          type="button"
                          title={mark ? lms.status[mark] : lms.teach.group.markAs}
                          onClick={async () => {
                            const next =
                              cycle[(cycle.indexOf(mark ?? "absent") + 1) % cycle.length] ??
                              "present";
                            const done = await run(() =>
                              rpc("classes.mark", {
                                sessionId: session.id,
                                userId: student.id,
                                status: next,
                              }),
                            );
                            if (done) await router.invalidate();
                          }}
                          className={cn(
                            "size-8 rounded-lg text-xs font-bold transition-transform hover:scale-110",
                            mark
                              ? cellTone[mark]
                              : "border border-dashed border-border text-muted-foreground",
                          )}
                        >
                          {mark ? cellMark[mark] : "·"}
                        </button>
                      </td>
                    );
                  })}
                  <td className="text-right font-mono text-xs font-semibold">
                    {counted.length ? Math.round((attended / counted.length) * 100) : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
        {cycle.map((status) => (
          <span key={status} className="flex items-center gap-1.5">
            <span
              className={cn(
                "flex size-5 items-center justify-center rounded text-[10px] font-bold",
                cellTone[status],
              )}
            >
              {cellMark[status]}
            </span>
            {lms.status[status]}
          </span>
        ))}
      </p>
    </Panel>
  );
}

export function GradesPanel({ book }: { book: RpcOutput<"teach.gradebook"> }) {
  const { lms, content } = useI18n();
  const lessonNum = (id: string) =>
    content.allLessons.find((lesson) => lesson.id === id)?.num ?? "";
  const total = (marks: Record<string, { status: string; score: number | null }>) =>
    Object.values(marks).reduce(
      (sum, mark) => sum + (mark.status === "accepted" ? (mark.score ?? 0) : 0),
      0,
    );

  if (book.students.length === 0) return <Empty>{lms.teach.group.noMembers}</Empty>;

  return (
    <Panel
      action={
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            downloadCsv("grades.csv", [
              [
                lms.teach.group.student,
                ...book.columns.map((column) => `${lessonNum(column.lessonId)} (${column.points})`),
                lms.teach.group.total,
                lms.teach.group.quiz,
                lms.teach.overview.attendance,
              ],
              ...book.students.map((student) => [
                student.name,
                ...book.columns.map((column) => student.marks[column.lessonId]?.score ?? ""),
                total(student.marks),
                student.quiz,
                student.attendance ?? "",
              ]),
            ])
          }
        >
          <Download />
          {lms.actions.exportCsv}
        </Button>
      }
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-xs text-muted-foreground">
              <th className="py-2 pr-3 text-left font-medium">{lms.teach.group.student}</th>
              {book.columns.map((column) => (
                <th key={column.lessonId} className="px-2 py-2 text-center font-medium">
                  <span className="block text-foreground">{lessonNum(column.lessonId)}</span>/
                  {column.points}
                </th>
              ))}
              <th className="px-2 py-2 text-center font-medium text-foreground">
                {lms.teach.group.total}
              </th>
              <th className="px-2 py-2 text-center font-medium">{lms.teach.group.quiz}</th>
              <th className="px-2 py-2 text-center font-medium">{lms.teach.overview.attendance}</th>
            </tr>
          </thead>
          <tbody>
            {book.students.map((student) => {
              const sum = total(student.marks);
              return (
                <tr key={student.id} className="border-b border-border/60 last:border-0">
                  <td className="py-2 pr-3">
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <Avatar name={student.name} hue={student.hue} size={26} />
                      {student.name}
                    </span>
                  </td>
                  {book.columns.map((column) => {
                    const mark = student.marks[column.lessonId];
                    return (
                      <td key={column.lessonId} className="px-2 py-2 text-center">
                        {mark ? (
                          <span
                            className={cn(
                              "inline-flex min-w-9 justify-center rounded-md px-1.5 py-0.5 font-mono text-xs font-semibold",
                              mark.status === "accepted"
                                ? "bg-success/15 text-success"
                                : mark.status === "returned"
                                  ? "bg-destructive/10 text-destructive"
                                  : "bg-chart-4/20",
                            )}
                          >
                            {mark.status === "accepted"
                              ? mark.score
                              : mark.status === "submitted"
                                ? "…"
                                : "↺"}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                    );
                  })}
                  <td className="px-2 py-2 text-center font-display font-bold">
                    {sum}
                    <span className="text-xs text-muted-foreground">/{book.maxScore}</span>
                  </td>
                  <td className="px-2 py-2 text-center font-mono text-xs">{student.quiz}%</td>
                  <td className="px-2 py-2 text-center font-mono text-xs">
                    {student.attendance === null ? "—" : `${student.attendance}%`}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

export function AnalyticsPanel({ data }: { data: RpcOutput<"teach.analytics"> }) {
  const { lms, content, locale } = useI18n();
  const tg = lms.teach.group;
  const lessonNum = (id: string) =>
    content.allLessons.find((lesson) => lesson.id === id)?.num ?? "";
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Panel title={tg.funnel}>
        <Bars
          rows={data.funnel.map((row) => ({
            label: `${lessonNum(row.lessonId)}. ${content.allLessons.find((lesson) => lesson.id === row.lessonId)?.title ?? ""}`,
            value: data.size ? (row.done / data.size) * 100 : 0,
            hint: `${row.done}/${data.size}`,
          }))}
        />
      </Panel>
      <Panel title={tg.quizAvg}>
        <Bars
          rows={data.funnel
            .filter((row) => row.quiz > 0)
            .map((row) => ({ label: `${lessonNum(row.lessonId)}`, value: row.quiz }))}
        />
      </Panel>
      <Panel title={tg.activity}>
        <Columns
          values={data.activity.map((row) => row.xp)}
          labels={data.activity.map(
            (row) => `${formatDay(`${row.day}T12:00:00Z`, locale)} · ${tg.people(row.people)}`,
          )}
        />
      </Panel>
      <Panel title={tg.attendanceBySession}>
        {data.attendance.length === 0 ? (
          <Empty>{tg.noSessionsYet}</Empty>
        ) : (
          <Columns
            values={data.attendance.map((row) => row.percent)}
            labels={data.attendance.map(
              (row) =>
                `${lessonNum(row.lessonId)} · ${formatDay(row.startsAt, locale)} · ${row.percent}%`,
            )}
          />
        )}
      </Panel>
    </div>
  );
}

export function SettingsPanel({ group }: { group: { id: string; name: string; trackId: string } }) {
  const { lms, content } = useI18n();
  const router = useRouter();
  const run = useAction();
  const tg = lms.teach.group;
  const [name, setName] = useState(group.name);
  const [trackId, setTrackId] = useState(group.trackId);
  const [archived, setArchived] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Panel title={lms.teach.group.tabs.settings}>
        <form
          className="space-y-4"
          onSubmit={async (event) => {
            event.preventDefault();
            const done = await run(
              () => rpc("groups.update", { id: group.id, name, trackId, archived }),
              lms.actions.saved,
            );
            if (done) await router.invalidate();
          }}
        >
          <label className="block">
            <span className="text-sm font-medium">{tg.settingsName}</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-input bg-background px-3"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">{lms.teach.overview.track}</span>
            <select
              value={trackId}
              onChange={(event) => setTrackId(event.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-input bg-background px-3"
            >
              {trackIds.map((id) => (
                <option key={id} value={id}>
                  {content.tracks.find((track) => track.id === id)?.title}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={archived}
              onChange={(event) => setArchived(event.target.checked)}
            />
            {tg.archive}
          </label>
          <Button type="submit">{tg.saveSettings}</Button>
        </form>
      </Panel>
      <Panel title={tg.announce}>
        <form
          className="space-y-3"
          onSubmit={async (event) => {
            event.preventDefault();
            const done = await run(
              () => rpc("social.announce", { groupId: group.id, title, body }),
              tg.published,
            );
            if (done) {
              setTitle("");
              setBody("");
            }
          }}
        >
          <input
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder={tg.announceTitle}
            className="h-10 w-full rounded-xl border border-input bg-background px-3"
          />
          <textarea
            required
            value={body}
            onChange={(event) => setBody(event.target.value)}
            rows={4}
            placeholder={tg.announceBody}
            className="w-full rounded-xl border border-input bg-background p-3 text-sm"
          />
          <Button type="submit">
            <Megaphone />
            {tg.publish}
          </Button>
        </form>
      </Panel>
    </div>
  );
}
