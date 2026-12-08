import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  EyeOff,
  Link2,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { AiLevelBadge } from "@/components/lms/campus-ui";
import {
  GradebookTab,
  PeopleTab,
  SessionsTab,
  SettingsTab,
  StatsTab,
  SyllabusTab,
  WorksTab,
} from "@/components/lms/course-admin";
import { ItemEditor, type EditableItem } from "@/components/lms/item-editor";
import { Empty } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAction } from "@/lms/client";
import { formatDateTime } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";

const tabs = [
  "content",
  "gradebook",
  "works",
  "people",
  "sessions",
  "syllabus",
  "stats",
  "settings",
] as const;
type Tab = (typeof tabs)[number];

export const Route = createFileRoute("/teach/courses/$courseId")({
  validateSearch: z.object({ tab: z.enum(tabs).optional() }),
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href, ["faculty", "admin"]);
  },
  loaderDeps: ({ search }) => ({ tab: search.tab ?? "content" }),
  loader: async ({ params, deps }) => {
    const courseId = params.courseId;
    const course = await rpc("campus.course", { id: courseId });
    const tab: Tab = deps.tab;
    const [gradebook, works, groups, roster, sessions, documents, stats, units] = await Promise.all(
      [
        tab === "gradebook" ? rpc("gradebook.get", { courseId }) : null,
        tab === "works" ? rpc("work.queue", { courseId, status: "all" }) : null,
        tab === "people" || tab === "sessions" ? rpc("campus.groups", { courseId }) : null,
        tab === "people" ? rpc("campus.roster", { courseId }) : null,
        tab === "sessions" ? rpc("campus.sessions", { courseId }) : null,
        tab === "syllabus" ? rpc("library.documents") : null,
        tab === "stats" ? rpc("campus.stats", { courseId }) : null,
        tab === "settings" ? rpc("campus.units") : null,
      ],
    );
    return { ...course, gradebook, works, groups, roster, sessions, documents, stats, units };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.course.code ?? ""} ${loaderData?.course.title ?? ""} | Proto AI` },
    ],
  }),
  component: ManageCoursePage,
});

export type ManageData = ReturnType<typeof Route.useLoaderData>;

const kindIcon = {
  lesson: BookOpen,
  assignment: ClipboardCheck,
  quiz: CheckCircle2,
  link: Link2,
} as const;

function ManageCoursePage() {
  const { lms } = useI18n();
  const c = lms.campus;
  const t = c.teachCourse;
  const data = Route.useLoaderData();
  const tab = Route.useSearch({ select: (search) => search.tab ?? "content" });
  const navigate = useNavigate();
  const { course } = data;

  return (
    <div className="space-y-6">
      <Link
        to="/teach/courses"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="size-4" />
        {c.nav.teachCourses}
      </Link>
      <section className="py-2 text-foreground">
        <div className="flex flex-wrap items-end gap-4">
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted-foreground">
              <span className="rounded-md bg-secondary px-1.5 py-0.5 text-secondary-foreground font-mono">
                {course.code}
              </span>
              <span className="rounded-md bg-secondary px-1.5 py-0.5 text-secondary-foreground">
                {t.statuses[course.status]}
              </span>
              {course.unitName && <span>{course.unitName}</span>}
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight">
              {course.title}
            </h1>
          </div>
          <Button asChild variant="secondary">
            <Link to="/c/$courseId" params={{ courseId: course.id }}>
              <Eye />
              {c.courses.open}
            </Link>
          </Button>
        </div>
      </section>

      <div className="flex gap-1 overflow-x-auto rounded-2xl border border-border bg-card p-1">
        {tabs.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() =>
              void navigate({
                to: "/teach/courses/$courseId",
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
            {t.tabs[item]}
          </button>
        ))}
      </div>

      {tab === "content" && <ContentTab />}
      {tab === "gradebook" && data.gradebook && (
        <GradebookTab courseId={course.id} courseCode={course.code} book={data.gradebook} />
      )}
      {tab === "works" && data.works && <WorksTab works={data.works} />}
      {tab === "people" && data.groups && data.roster && (
        <PeopleTab
          courseId={course.id}
          joinCode={course.joinCode ?? ""}
          groups={data.groups}
          roster={data.roster}
        />
      )}
      {tab === "sessions" && data.sessions && data.groups && (
        <SessionsTab courseId={course.id} sessions={data.sessions} groups={data.groups} />
      )}
      {tab === "syllabus" && data.documents && (
        <SyllabusTab courseId={course.id} documents={data.documents} />
      )}
      {tab === "stats" && data.stats && <StatsTab stats={data.stats} />}
      {tab === "settings" && data.units && <SettingsTab course={course} units={data.units} />}
    </div>
  );
}

function ContentTab() {
  const { lms, locale } = useI18n();
  const c = lms.campus;
  const t = c.teachCourse;
  const data = Route.useLoaderData();
  const router = useRouter();
  const run = useAction();
  const courseId = data.course.id;
  const [editing, setEditing] = useState<EditableItem | null>(null);
  const [moduleForm, setModuleForm] = useState<{
    id?: string;
    title: string;
    summary: string;
    weekFrom: string;
    weekTo: string;
  } | null>(null);
  const refresh = () => router.invalidate();

  async function openItem(itemId: string) {
    const loaded = await run(() => rpc("campus.item", { id: itemId }));
    if (!loaded) return;
    setEditing({
      id: loaded.item.id,
      moduleId: loaded.item.moduleId,
      kind: loaded.item.kind,
      title: loaded.item.title,
      body: loaded.item.body,
      published: loaded.item.published,
      url: loaded.item.url ?? "",
      assignment: loaded.item.data,
    });
  }

  async function move(kind: "module" | "item", id: string, direction: "up" | "down") {
    if (await run(() => rpc("campus.move", { courseId, kind, id, direction }))) await refresh();
  }

  return (
    <div className="space-y-4">
      {data.modules.length === 0 && <Empty icon="🗂️">{c.course.empty}</Empty>}
      {data.modules.map((module, index) => (
        <section
          key={module.id}
          className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
        >
          <header className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/40 px-4 py-3">
            <span className="font-mono text-xs font-semibold text-primary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2 className="min-w-40 flex-1 font-display font-semibold text-foreground">
              {module.title}
              <span className="ml-2 text-xs font-normal text-muted-foreground">
                {c.course.weeks(module.weekFrom, module.weekTo)}
              </span>
            </h2>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t.moveUp}
              onClick={() => void move("module", module.id, "up")}
            >
              <ArrowUp />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t.moveDown}
              onClick={() => void move("module", module.id, "down")}
            >
              <ArrowDown />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t.editItem}
              onClick={() =>
                setModuleForm({
                  id: module.id,
                  title: module.title,
                  summary: module.summary,
                  weekFrom: module.weekFrom ? String(module.weekFrom) : "",
                  weekTo: module.weekTo ? String(module.weekTo) : "",
                })
              }
            >
              <Pencil />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t.remove}
              onClick={async () => {
                if (!window.confirm(t.removeConfirm)) return;
                if (await run(() => rpc("campus.removeModule", { id: module.id, courseId })))
                  await refresh();
              }}
            >
              <Trash2 />
            </Button>
          </header>
          <ul className="divide-y divide-border">
            {module.items.map((item) => {
              const Icon = kindIcon[item.kind] ?? BookOpen;
              return (
                <li key={item.id} className="flex flex-wrap items-center gap-2 px-4 py-2.5">
                  <span
                    className={cn(
                      "flex size-8 items-center justify-center rounded-lg",
                      item.kind === "assignment"
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <button
                    type="button"
                    onClick={() => void openItem(item.id)}
                    className="min-w-40 flex-1 text-left"
                  >
                    <span className="block text-sm font-medium text-foreground hover:text-primary">
                      {item.title}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {c.course.kinds[item.kind]}
                      {item.points !== null && ` · ${c.course.points(item.points)}`}
                      {item.dueAt && ` · ${c.course.due(formatDateTime(item.dueAt, locale))}`}
                    </span>
                  </button>
                  {item.aiLevel !== null && <AiLevelBadge level={item.aiLevel} />}
                  <span
                    title={item.published ? t.published : c.course.hidden}
                    className="text-muted-foreground"
                  >
                    {item.published ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={t.moveUp}
                    onClick={() => void move("item", item.id, "up")}
                  >
                    <ArrowUp />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={t.moveDown}
                    onClick={() => void move("item", item.id, "down")}
                  >
                    <ArrowDown />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={t.remove}
                    onClick={async () => {
                      if (!window.confirm(t.removeConfirm)) return;
                      if (await run(() => rpc("campus.removeItem", { id: item.id, courseId })))
                        await refresh();
                    }}
                  >
                    <Trash2 />
                  </Button>
                </li>
              );
            })}
          </ul>
          <div className="px-4 py-2.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setEditing({
                  moduleId: module.id,
                  kind: "lesson",
                  title: "",
                  body: "",
                  published: true,
                  url: "",
                  assignment: null,
                })
              }
            >
              <Plus />
              {t.addItem}
            </Button>
          </div>
        </section>
      ))}

      {moduleForm ? (
        <form
          className="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm md:grid-cols-[1fr_6rem_6rem]"
          onSubmit={async (event) => {
            event.preventDefault();
            const saved = await run(() =>
              rpc("campus.saveModule", {
                ...(moduleForm.id ? { id: moduleForm.id } : {}),
                courseId,
                title: moduleForm.title,
                summary: moduleForm.summary,
                weekFrom: moduleForm.weekFrom ? Number(moduleForm.weekFrom) : null,
                weekTo: moduleForm.weekTo ? Number(moduleForm.weekTo) : null,
              }),
            );
            if (saved) {
              setModuleForm(null);
              await refresh();
            }
          }}
        >
          <input
            required
            value={moduleForm.title}
            onChange={(event) => setModuleForm({ ...moduleForm, title: event.target.value })}
            placeholder={t.moduleTitle}
            className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
          />
          <input
            type="number"
            min={1}
            max={30}
            value={moduleForm.weekFrom}
            onChange={(event) => setModuleForm({ ...moduleForm, weekFrom: event.target.value })}
            placeholder={t.weekFrom}
            className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
          />
          <input
            type="number"
            min={1}
            max={30}
            value={moduleForm.weekTo}
            onChange={(event) => setModuleForm({ ...moduleForm, weekTo: event.target.value })}
            placeholder={t.weekTo}
            className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
          />
          <textarea
            value={moduleForm.summary}
            onChange={(event) => setModuleForm({ ...moduleForm, summary: event.target.value })}
            placeholder={t.summary}
            rows={2}
            className="rounded-xl border border-input bg-background p-3 text-sm md:col-span-3"
          />
          <div className="flex gap-2 md:col-span-3">
            <Button type="submit">{t.save}</Button>
            <Button type="button" variant="ghost" onClick={() => setModuleForm(null)}>
              {lms.actions.cancel}
            </Button>
          </div>
        </form>
      ) : (
        <Button
          variant="outline"
          onClick={() => setModuleForm({ title: "", summary: "", weekFrom: "", weekTo: "" })}
        >
          <Plus />
          {t.addModule}
        </Button>
      )}

      {editing && (
        <ItemEditor
          courseId={courseId}
          modules={data.modules.map((module) => ({ id: module.id, title: module.title }))}
          item={editing}
          onClose={() => setEditing(null)}
          onSaved={async () => {
            setEditing(null);
            await refresh();
          }}
        />
      )}
    </div>
  );
}
