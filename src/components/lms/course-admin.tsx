// The teacher's tabs of a course: gradebook, work, people, classes, syllabus, analytics, settings.
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import {
  AlertTriangle,
  CalendarPlus,
  ClipboardList,
  Copy,
  Download,
  FileText,
  Loader2,
  MonitorPlay,
  Play,
  Plus,
  RefreshCw,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import { useState } from "react";

import {
  AiLevelBadge,
  courseGradient,
  LetterBadge,
  ModeBadge,
  WorkStatusBadge,
} from "@/components/lms/campus-ui";
import { similarityTone } from "@/components/lms/integrity-views";
import { Avatar, Bars, Empty, Panel, Stat } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  aiLevels,
  courseLevels,
  letterScale,
  periods,
  type AiLevel,
  type CourseLevel,
} from "@/lms/campus";
import { useAction } from "@/lms/client";
import { downloadCsv, formatDateTime, fromLocalParts } from "@/lms/format";
import { rpc, type RpcOutput } from "@/lms/rpc";
import { localeTitles, locales, parseLocale, type Locale } from "@/lib/locale";

const field = "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm";

function GradeCell({
  columnId,
  userId,
  value,
  max,
}: {
  columnId: string;
  userId: string;
  value: number | null;
  max: number;
}) {
  const router = useRouter();
  const run = useAction();
  const [text, setText] = useState(value === null ? "" : String(value));
  async function commit() {
    const next =
      text.trim() === "" ? null : Math.min(max, Math.max(0, Number(text.replace(",", "."))));
    if (next === value || (next !== null && Number.isNaN(next))) return;
    if (await run(() => rpc("gradebook.setCell", { columnId, userId, value: next })))
      await router.invalidate();
  }
  return (
    <input
      value={text}
      inputMode="decimal"
      onChange={(event) => setText(event.target.value)}
      onBlur={() => void commit()}
      onKeyDown={(event) => {
        if (event.key === "Enter") (event.target as HTMLInputElement).blur();
      }}
      className="h-8 w-14 rounded-md border border-transparent bg-transparent text-center font-mono text-sm hover:border-border focus:border-primary focus:bg-background focus:outline-none"
    />
  );
}

export function GradebookTab({
  courseId,
  courseCode,
  book,
}: {
  courseId: string;
  courseCode: string;
  book: RpcOutput<"gradebook.get">;
}) {
  const { lms } = useI18n();
  const c = lms.campus;
  const t = c.teachCourse;
  const router = useRouter();
  const run = useAction();
  const [column, setColumn] = useState({
    title: "",
    period: "rk1" as (typeof periods)[number],
    weight: 1,
    max: 100,
  });
  const college = book.institution.type === "college";
  const ordered = periods.flatMap((period) =>
    book.columns.filter((item) => item.period === period),
  );

  function exportCsv() {
    const header = [
      lms.campus.review.student,
      ...ordered.map((item) => `${c.periods[item.period]}: ${item.title}`),
      c.periods.rk1,
      c.periods.rk2,
      t.admission,
      c.periods.exam,
      t.final,
      t.letter,
      college ? t.mark : t.gpa,
    ];
    const rows = book.students.map((student) => [
      student.name,
      ...ordered.map((item) => student.cells[item.id] ?? null),
      student.scores.rk1,
      student.scores.rk2,
      student.final.admission,
      student.scores.exam,
      student.final.final,
      student.final.letter,
      college ? student.final.mark : student.final.gpa,
    ]);
    downloadCsv(`${courseCode}-gradebook.csv`, [header, ...rows]);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <p className="min-w-60 flex-1 text-sm text-muted-foreground">
          {t.gradebookHint} {Math.round(book.institution.admissionWeight * 100)}/
          {Math.round((1 - book.institution.admissionWeight) * 100)}.
        </p>
        <Button variant="outline" onClick={exportCsv}>
          <Download />
          {t.exportCsv}
        </Button>
      </div>
      {book.students.length === 0 ? (
        <Empty>{t.noRoster}</Empty>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs text-muted-foreground">
              <tr>
                <th className="sticky left-0 z-10 bg-muted/90 px-3 py-2 text-left font-medium backdrop-blur">
                  {lms.campus.review.student}
                </th>
                {ordered.map((item) => (
                  <th key={item.id} className="min-w-20 px-2 py-2 text-center font-medium">
                    <span className="block text-[10px] uppercase text-primary">
                      {c.periods[item.period]}
                    </span>
                    <span className="block max-w-28 truncate" title={item.title}>
                      {item.title}
                    </span>
                    <span className="block text-[10px]">
                      /{item.max} ×{item.weight}
                      {item.itemId ? ` · ${t.auto}` : ""}
                    </span>
                    {!item.itemId && (
                      <button
                        type="button"
                        aria-label={t.remove}
                        onClick={async () => {
                          if (
                            window.confirm(t.removeConfirm) &&
                            (await run(() => rpc("gradebook.removeColumn", { id: item.id })))
                          )
                            await router.invalidate();
                        }}
                        className="mt-0.5 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="mx-auto size-3" />
                      </button>
                    )}
                  </th>
                ))}
                <th className="px-2 py-2 text-center font-medium">{c.periods.rk1}</th>
                <th className="px-2 py-2 text-center font-medium">{c.periods.rk2}</th>
                <th className="px-2 py-2 text-center font-medium">{t.admission}</th>
                <th className="px-2 py-2 text-center font-medium">{t.final}</th>
                <th className="px-2 py-2 text-center font-medium">{t.letter}</th>
                <th className="px-2 py-2 text-center font-medium">{college ? t.mark : t.gpa}</th>
              </tr>
            </thead>
            <tbody>
              {book.students.map((student) => (
                <tr key={student.id} className="border-t border-border/70">
                  <td className="sticky left-0 z-10 bg-card px-3 py-1.5">
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <Avatar name={student.name} hue={student.hue} size={24} />
                      {student.name}
                    </span>
                  </td>
                  {ordered.map((item) => (
                    <td key={item.id} className="px-1 text-center">
                      <GradeCell
                        columnId={item.id}
                        userId={student.id}
                        value={student.cells[item.id] ?? null}
                        max={item.max}
                      />
                    </td>
                  ))}
                  <td className="px-2 text-center font-mono">{student.scores.rk1 ?? "—"}</td>
                  <td className="px-2 text-center font-mono">{student.scores.rk2 ?? "—"}</td>
                  <td
                    title={student.final.provisional ? t.provisional : undefined}
                    className={cn(
                      "px-2 text-center font-mono font-semibold",
                      student.final.admission !== null &&
                        student.final.admission < book.institution.admissionMin &&
                        "text-destructive",
                    )}
                  >
                    {student.final.admission ?? "—"}
                    {student.final.provisional && student.final.admission !== null && "*"}
                  </td>
                  <td className="px-2 text-center font-mono font-semibold">
                    {student.final.final ?? "—"}
                  </td>
                  <td className="px-2 text-center">
                    <LetterBadge letter={student.final.letter} />
                  </td>
                  <td className="px-2 text-center font-mono">
                    {(college ? student.final.mark : student.final.gpa) ?? "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <form
        className="flex flex-wrap items-end gap-2 rounded-2xl border border-border bg-card p-3"
        onSubmit={async (event) => {
          event.preventDefault();
          if (await run(() => rpc("gradebook.saveColumn", { courseId, ...column }))) {
            setColumn({ ...column, title: "" });
            await router.invalidate();
          }
        }}
      >
        <label className="min-w-48 flex-1 text-xs text-muted-foreground">
          {t.columnTitle}
          <input
            required
            value={column.title}
            onChange={(event) => setColumn({ ...column, title: event.target.value })}
            className={`mt-1 ${field}`}
          />
        </label>
        <label className="text-xs text-muted-foreground">
          {t.period}
          <select
            value={column.period}
            onChange={(event) =>
              setColumn({ ...column, period: event.target.value as (typeof periods)[number] })
            }
            className={`mt-1 ${field} w-32`}
          >
            {periods.map((period) => (
              <option key={period} value={period}>
                {c.periods[period]}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs text-muted-foreground">
          {t.weight}
          <input
            type="number"
            min={0}
            step={0.5}
            value={column.weight}
            onChange={(event) => setColumn({ ...column, weight: Number(event.target.value) })}
            className={`mt-1 ${field} w-24`}
          />
        </label>
        <label className="text-xs text-muted-foreground">
          {t.max}
          <input
            type="number"
            min={1}
            value={column.max}
            onChange={(event) => setColumn({ ...column, max: Number(event.target.value) })}
            className={`mt-1 ${field} w-24`}
          />
        </label>
        <Button type="submit">
          <Plus />
          {t.addColumn}
        </Button>
      </form>
    </div>
  );
}

export function WorksTab({ works }: { works: RpcOutput<"work.queue"> }) {
  const { lms, locale } = useI18n();
  const c = lms.campus;
  if (works.length === 0) return <Empty icon="📭">{c.review.empty}</Empty>;
  return <WorkList works={works} locale={locale} />;
}

export function WorkList({ works, locale }: { works: RpcOutput<"work.queue">; locale: Locale }) {
  const { lms } = useI18n();
  const c = lms.campus;
  return (
    <ul className="space-y-2">
      {works.map((work) => (
        <li key={work.id}>
          <Link
            to="/teach/work/$workId"
            params={{ workId: work.id }}
            className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm transition-colors hover:border-primary/40"
          >
            <Avatar name={work.userName} hue={work.userHue} size={36} />
            <span className="min-w-48 flex-1">
              <span className="block font-medium text-foreground">{work.userName}</span>
              <span className="block text-xs text-muted-foreground">
                <span className="font-mono">{work.courseCode}</span> · {work.itemTitle}
                {work.submittedAt && ` · ${formatDateTime(work.submittedAt, locale)}`}
              </span>
            </span>
            {work.signals.length > 0 && (
              <span
                className="flex items-center gap-1 rounded-full bg-chart-4/15 px-2 py-0.5 text-[11px] font-medium text-foreground"
                title={work.signals.map((signal) => c.integrity.signals[signal]).join("\n")}
              >
                <AlertTriangle className="size-3 text-chart-4" />
                {work.signals.length}
              </span>
            )}
            {work.overPolicy && (
              <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-[11px] font-medium text-destructive">
                {c.review.overPolicyShort}
              </span>
            )}
            <span
              className={cn(
                "w-12 text-right font-mono text-sm font-bold",
                similarityTone(work.similarity),
              )}
              title={c.integrity.similarity}
            >
              {work.similarity === null ? "—" : `${Math.round(work.similarity * 100)}%`}
            </span>
            <WorkStatusBadge status={work.status} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function PeopleTab({
  courseId,
  joinCode,
  groups,
  roster,
}: {
  courseId: string;
  joinCode: string;
  groups: RpcOutput<"campus.groups">;
  roster: RpcOutput<"campus.roster">;
}) {
  const { lms } = useI18n();
  const t = lms.campus.teachCourse;
  const router = useRouter();
  const run = useAction();
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_22rem]">
      <Panel title={`${t.roster} · ${roster.length}`}>
        {roster.length === 0 ? (
          <Empty>{t.noRoster}</Empty>
        ) : (
          <ul className="divide-y divide-border">
            {roster.map((person) => (
              <li key={person.id} className="flex items-center gap-3 py-2 text-sm">
                <Avatar name={person.name} hue={person.hue} size={30} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium text-foreground">{person.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {person.email}
                  </span>
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  {person.done}/{person.total}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Panel>
      <div className="space-y-4">
        <Panel title={t.joinCode}>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void navigator.clipboard.writeText(joinCode)}
              className="flex flex-1 items-center justify-between rounded-xl border border-primary/30 bg-secondary/60 px-4 py-2 font-mono text-xl font-bold tracking-[0.25em] text-primary"
            >
              {joinCode}
              <Copy className="size-4" />
            </button>
            <Button
              variant="outline"
              size="icon"
              aria-label={t.newCode}
              onClick={async () => {
                if (await run(() => rpc("campus.newJoinCode", { id: courseId })))
                  await router.invalidate();
              }}
            >
              <RefreshCw />
            </Button>
          </div>
        </Panel>
        <Panel title={t.groups}>
          <p className="mb-3 text-xs text-muted-foreground">{t.groupsHint}</p>
          <ul className="space-y-1.5">
            {groups.map((group) => (
              <li key={group.id}>
                <label className="flex items-center gap-3 rounded-xl border border-border px-3 py-2 text-sm">
                  <input
                    type="checkbox"
                    checked={group.linked}
                    onChange={async (event) => {
                      if (
                        await run(() =>
                          rpc("campus.linkGroup", {
                            courseId,
                            groupId: group.id,
                            linked: event.target.checked,
                          }),
                        )
                      )
                        await router.invalidate();
                    }}
                    className="size-4 accent-[var(--primary)]"
                  />
                  <span className="min-w-0 flex-1 truncate">{group.name}</span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="size-3" />
                    {group.members}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

export function SessionsTab({
  courseId,
  sessions,
  groups,
}: {
  courseId: string;
  sessions: RpcOutput<"campus.sessions">;
  groups: RpcOutput<"campus.groups">;
}) {
  const { lms, locale } = useI18n();
  const t = lms.campus.teachCourse;
  const router = useRouter();
  const navigate = useNavigate();
  const run = useAction();
  const linked = groups.filter((group) => group.linked);
  const today = new Date().toISOString().slice(0, 10);
  const [form, setForm] = useState({
    groupId: linked[0]?.id ?? "",
    topic: "",
    day: today,
    time: "09:00",
  });

  async function start(id: string, open: boolean) {
    if (!open && !(await run(() => rpc("classes.open", { id })))) return;
    await navigate({ to: "/teach/live/$sessionId", params: { sessionId: id } });
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_22rem]">
      <Panel title={lms.campus.course.sessions}>
        {sessions.length === 0 ? (
          <Empty>{lms.campus.course.noSessions}</Empty>
        ) : (
          <ul className="divide-y divide-border">
            {sessions.map((session) => (
              <li key={session.id} className="flex flex-wrap items-center gap-3 py-3 text-sm">
                <span className="w-32 font-medium text-foreground">
                  {formatDateTime(session.startsAt, locale)}
                </span>
                <span className="min-w-40 flex-1">
                  <span className="block text-foreground">{session.topic}</span>
                  <span className="block text-xs text-muted-foreground">{session.groupName}</span>
                </span>
                <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                  {lms.status[session.status]}
                </span>
                {session.status !== "closed" && (
                  <Button
                    size="sm"
                    variant={session.status === "open" ? "default" : "outline"}
                    onClick={() => void start(session.id, session.status === "open")}
                  >
                    {session.status === "open" ? <MonitorPlay /> : <Play />}
                    {session.status === "open" ? t.openLive : t.startLive}
                  </Button>
                )}
              </li>
            ))}
          </ul>
        )}
      </Panel>
      <Panel title={t.addSession}>
        {linked.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t.groupsHint}</p>
        ) : (
          <form
            className="space-y-3"
            onSubmit={async (event) => {
              event.preventDefault();
              const created = await run(() =>
                rpc("campus.addSession", {
                  courseId,
                  groupId: form.groupId,
                  topic: form.topic,
                  startsAt: fromLocalParts(form.day, form.time),
                }),
              );
              if (created) {
                setForm({ ...form, topic: "" });
                await router.invalidate();
              }
            }}
          >
            <label className="block text-sm">
              {t.group}
              <select
                value={form.groupId}
                onChange={(event) => setForm({ ...form, groupId: event.target.value })}
                className={`mt-1 ${field}`}
              >
                {linked.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm">
              {t.topic}
              <input
                required
                value={form.topic}
                onChange={(event) => setForm({ ...form, topic: event.target.value })}
                className={`mt-1 ${field}`}
              />
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="text-sm">
                {t.startsAt}
                <input
                  type="date"
                  value={form.day}
                  onChange={(event) => setForm({ ...form, day: event.target.value })}
                  className={`mt-1 ${field}`}
                />
              </label>
              <label className="text-sm">
                &nbsp;
                <input
                  type="time"
                  value={form.time}
                  onChange={(event) => setForm({ ...form, time: event.target.value })}
                  className={`mt-1 ${field}`}
                />
              </label>
            </div>
            <Button type="submit">
              <CalendarPlus />
              {t.addSession}
            </Button>
          </form>
        )}
      </Panel>
    </div>
  );
}

export function SyllabusTab({
  courseId,
  documents,
}: {
  courseId: string;
  documents: RpcOutput<"library.documents">;
}) {
  const { lms, locale } = useI18n();
  const t = lms.campus.teachCourse;
  const navigate = useNavigate();
  const run = useAction();
  const [busy, setBusy] = useState(false);
  const mine = documents.filter((doc) => doc.kind === "syllabus" && doc.courseId === courseId);
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_22rem]">
      <Panel title={t.syllabusTitle}>
        <p className="text-sm text-muted-foreground">{t.syllabusText}</p>
        <Button
          className="mt-4"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            const made = await run(() => rpc("assistant.syllabus", { courseId, locale }));
            setBusy(false);
            if (made) await navigate({ to: "/documents/$docId", params: { docId: made.id } });
          }}
        >
          {busy ? <Loader2 className="animate-spin" /> : <Sparkles />}
          {t.generate}
        </Button>
      </Panel>
      <Panel title={lms.campus.documents.versions}>
        {mine.length === 0 ? (
          <Empty>{lms.campus.documents.empty}</Empty>
        ) : (
          <ul className="space-y-1.5">
            {mine.map((doc) => (
              <li key={doc.id}>
                <Link
                  to="/documents/$docId"
                  params={{ docId: doc.id }}
                  className="flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-sm hover:border-primary/40"
                >
                  <FileText className="size-4 text-primary" />
                  <span className="min-w-0 flex-1 truncate">
                    {lms.campus.documents.version(doc.version)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {formatDateTime(doc.updatedAt, locale)}
                  </span>
                  {typeof doc.meta["mode"] === "string" && (
                    <ModeBadge mode={doc.meta["mode"] === "ai" ? "ai" : "offline"} />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}

export function StatsTab({ stats }: { stats: RpcOutput<"campus.stats"> }) {
  const { lms } = useI18n();
  const t = lms.campus.teachCourse;
  const letters = letterScale.map((step) => step.letter).filter((letter) => stats.letters[letter]);
  const totalLetters = letters.reduce((sum, letter) => sum + (stats.letters[letter] ?? 0), 0);
  const totalAi = stats.aiUse.reduce((sum, row) => sum + row.n, 0);
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label={t.statsStudents} value={stats.students} icon={<Users className="size-4" />} />
        <Stat
          label={t.statsPending}
          value={stats.pending}
          icon={<ClipboardList className="size-4" />}
        />
        <Stat
          label={t.statsFlagged}
          value={stats.flagged}
          icon={<AlertTriangle className="size-4" />}
        />
        <Stat label={t.statsAdmission} value={stats.averageAdmission ?? "—"} />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Panel title={t.letters}>
          {totalLetters === 0 ? (
            <Empty>{t.noData}</Empty>
          ) : (
            <Bars
              rows={letters.map((letter) => ({
                label: letter,
                value: ((stats.letters[letter] ?? 0) / totalLetters) * 100,
                hint: String(stats.letters[letter] ?? 0),
              }))}
            />
          )}
        </Panel>
        <Panel title={t.atRisk}>
          {stats.atRisk.length === 0 ? (
            <Empty>{t.noData}</Empty>
          ) : (
            <ul className="space-y-2">
              {stats.atRisk.map((student) => (
                <li key={student.id} className="flex items-center gap-2 text-sm">
                  <Avatar name={student.name} hue={student.hue} size={26} />
                  <span className="min-w-0 flex-1 truncate">{student.name}</span>
                  <span className="font-mono text-destructive">{student.admission}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel title={t.aiUse}>
          {totalAi === 0 ? (
            <Empty>{t.noData}</Empty>
          ) : (
            <Bars
              rows={stats.aiUse.map((row) => ({
                label: row.tool,
                value: (row.n / totalAi) * 100,
                hint: String(row.n),
              }))}
            />
          )}
        </Panel>
      </div>
    </div>
  );
}

export function SettingsTab({
  course,
  units,
}: {
  course: RpcOutput<"campus.course">["course"];
  units: RpcOutput<"campus.units">;
}) {
  const { lms } = useI18n();
  const c = lms.campus;
  const t = c.teachCourse;
  const router = useRouter();
  const run = useAction();
  const [form, setForm] = useState({
    code: course.code,
    title: course.title,
    summary: course.summary,
    unitId: course.unitId ?? "",
    credits: course.credits,
    term: course.term,
    language: parseLocale(course.language),
    level: course.level as CourseLevel,
    status: course.status,
    aiLevel: course.aiLevel as AiLevel,
    outcomes: course.outcomes.join("\n"),
    hue: course.hue,
  });
  return (
    <form
      className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_20rem]"
      onSubmit={async (event) => {
        event.preventDefault();
        const saved = await run(
          () =>
            rpc("campus.update", {
              id: course.id,
              ...form,
              unitId: form.unitId || null,
              credits: Number(form.credits),
              outcomes: form.outcomes
                .split("\n")
                .map((line) => line.trim())
                .filter(Boolean),
            }),
          t.saved,
        );
        if (saved) await router.invalidate();
      }}
    >
      <Panel title={t.tabs["settings"]}>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="text-sm">
            {t.code}
            <input
              required
              value={form.code}
              onChange={(event) => setForm({ ...form, code: event.target.value })}
              className={`mt-1 ${field} font-mono`}
            />
          </label>
          <label className="text-sm">
            {t.titleField}
            <input
              required
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              className={`mt-1 ${field}`}
            />
          </label>
          <label className="text-sm md:col-span-2">
            {t.summary}
            <textarea
              value={form.summary}
              onChange={(event) => setForm({ ...form, summary: event.target.value })}
              rows={3}
              className="mt-1 w-full rounded-xl border border-input bg-background p-3 text-sm"
            />
          </label>
          <label className="text-sm">
            {t.unit}
            <select
              value={form.unitId}
              onChange={(event) => setForm({ ...form, unitId: event.target.value })}
              className={`mt-1 ${field}`}
            >
              <option value="">{t.noUnit}</option>
              {units
                .filter((unit) => unit.kind === "department")
                .map((unit) => (
                  <option key={unit.id} value={unit.id}>
                    {unit.name}
                  </option>
                ))}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm">
              {t.credits}
              <input
                type="number"
                min={1}
                max={30}
                value={form.credits}
                onChange={(event) => setForm({ ...form, credits: Number(event.target.value) })}
                className={`mt-1 ${field}`}
              />
            </label>
            <label className="text-sm">
              {t.term}
              <input
                value={form.term}
                onChange={(event) => setForm({ ...form, term: event.target.value })}
                className={`mt-1 ${field}`}
              />
            </label>
          </div>
          <label className="text-sm">
            {t.language}
            <select
              value={form.language}
              onChange={(event) => setForm({ ...form, language: parseLocale(event.target.value) })}
              className={`mt-1 ${field}`}
            >
              {locales.map((value) => (
                <option key={value} value={value}>
                  {localeTitles[value]}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            {t.level}
            <select
              value={form.level}
              onChange={(event) => setForm({ ...form, level: event.target.value as CourseLevel })}
              className={`mt-1 ${field}`}
            >
              {courseLevels.map((value) => (
                <option key={value} value={value}>
                  {c.levels[value]}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm md:col-span-2">
            {t.outcomes}
            <textarea
              value={form.outcomes}
              onChange={(event) => setForm({ ...form, outcomes: event.target.value })}
              rows={5}
              className="mt-1 w-full rounded-xl border border-input bg-background p-3 text-sm"
            />
          </label>
        </div>
      </Panel>
      <div className="space-y-4">
        <Panel title={t.status}>
          <div className="space-y-1.5">
            {(["draft", "published", "archived"] as const).map((status) => (
              <label
                key={status}
                className="flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-sm"
              >
                <input
                  type="radio"
                  name="status"
                  checked={form.status === status}
                  onChange={() => setForm({ ...form, status })}
                  className="accent-[var(--primary)]"
                />
                {t.statuses[status]}
              </label>
            ))}
          </div>
        </Panel>
        <Panel title={t.aiLevel}>
          <select
            value={form.aiLevel}
            onChange={(event) =>
              setForm({ ...form, aiLevel: Number(event.target.value) as AiLevel })
            }
            className={field}
          >
            {aiLevels.map((value) => (
              <option key={value} value={value}>
                {value} · {c.ai.levels[value]?.short}
              </option>
            ))}
          </select>
          <div className="mt-2">
            <AiLevelBadge level={form.aiLevel} />
          </div>
        </Panel>
        <Panel title={t.color}>
          <input
            type="range"
            min={0}
            max={359}
            value={form.hue}
            onChange={(event) => setForm({ ...form, hue: Number(event.target.value) })}
            className="w-full accent-[var(--primary)]"
          />
          <div className="mt-2 h-12 rounded-xl" style={{ background: courseGradient(form.hue) }} />
        </Panel>
        <Button type="submit" className="w-full">
          {t.save}
        </Button>
      </div>
    </form>
  );
}
