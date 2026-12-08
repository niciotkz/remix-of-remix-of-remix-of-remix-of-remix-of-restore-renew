import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { BookMarked, FileText, Lightbulb, Loader2, NotebookPen, Rocket } from "lucide-react";
import { useState } from "react";

import { AssistantChat } from "@/components/lms/assistant";
import { PageHeader, Panel } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { useAction } from "@/lms/client";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/assistant")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: () => rpc("campus.mine"),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "assistant")} | Proto AI` }],
  }),
  component: AssistantPage,
});

const field = "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm";

function AssistantPage() {
  const { lms, locale } = useI18n();
  const c = lms.campus;
  const a = c.assistant;
  const mine = Route.useLoaderData();
  const user = Route.useRouteContext({ select: (context) => context.lms.user });
  const navigate = useNavigate();
  const run = useAction();
  const courses = [...mine.learning, ...mine.teaching].filter(
    (course, index, list) =>
      course.kind === "native" && list.findIndex((other) => other.id === course.id) === index,
  );
  const [courseId, setCourseId] = useState<string>("");
  const [article, setArticle] = useState({
    topic: "",
    field: "",
    findings: "",
    journal: "",
    style: "gost" as "gost" | "apa",
  });
  const [busy, setBusy] = useState(false);
  const teacher = user?.role !== "student";

  const tools = [
    {
      to: "/opportunities" as const,
      icon: Rocket,
      title: a.toolApplication,
      text: c.opportunities.subtitle,
    },
    { to: "/projects" as const, icon: Lightbulb, title: a.toolProjects, text: c.projects.subtitle },
    ...(teacher
      ? [
          {
            to: "/teach/courses" as const,
            icon: BookMarked,
            title: a.toolSyllabus,
            text: c.teachCourse.syllabusText,
          },
        ]
      : []),
    {
      to: "/documents" as const,
      icon: FileText,
      title: c.nav.documents,
      text: c.documents.subtitle,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={c.nav.tools} title={a.title} subtitle={a.subtitle} />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="flex h-[38rem] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="flex flex-wrap items-center gap-2 border-b border-border px-4 py-2.5">
            <span className="text-sm text-muted-foreground">{a.context}</span>
            <select
              value={courseId}
              onChange={(event) => setCourseId(event.target.value)}
              className="h-9 min-w-0 flex-1 rounded-lg border border-input bg-background px-2 text-sm"
            >
              <option value="">{a.general}</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.code} · {course.title}
                </option>
              ))}
            </select>
          </div>
          <AssistantChat courseId={courseId || null} itemId={null} className="flex-1" />
        </div>
        <div className="space-y-3">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.to}
                to={tool.to}
                className="flex gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition-colors hover:border-primary/40"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-chart-5 text-white">
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-medium text-foreground">{tool.title}</span>
                  <span className="line-clamp-2 text-xs text-muted-foreground">{tool.text}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      <Panel title={c.article.title}>
        <p className="text-sm text-muted-foreground">{c.article.subtitle}</p>
        <form
          className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2"
          onSubmit={async (event) => {
            event.preventDefault();
            setBusy(true);
            const made = await run(() => rpc("assistant.article", { ...article, locale }));
            setBusy(false);
            if (made) await navigate({ to: "/documents/$docId", params: { docId: made.id } });
          }}
        >
          <label className="text-sm">
            {c.article.topic}
            <input
              required
              minLength={3}
              value={article.topic}
              onChange={(event) => setArticle({ ...article, topic: event.target.value })}
              className={`mt-1 ${field}`}
            />
          </label>
          <label className="text-sm">
            {c.article.field}
            <input
              value={article.field}
              onChange={(event) => setArticle({ ...article, field: event.target.value })}
              className={`mt-1 ${field}`}
            />
          </label>
          <label className="text-sm md:col-span-2">
            {c.article.findings}
            <textarea
              value={article.findings}
              onChange={(event) => setArticle({ ...article, findings: event.target.value })}
              rows={5}
              className="mt-1 w-full rounded-xl border border-input bg-background p-3 text-sm"
            />
          </label>
          <label className="text-sm">
            {c.article.journal}
            <input
              value={article.journal}
              onChange={(event) => setArticle({ ...article, journal: event.target.value })}
              className={`mt-1 ${field}`}
            />
          </label>
          <label className="text-sm">
            {c.article.style}
            <select
              value={article.style}
              onChange={(event) =>
                setArticle({ ...article, style: event.target.value as "gost" | "apa" })
              }
              className={`mt-1 ${field}`}
            >
              <option value="gost">{c.article.styles["gost"]}</option>
              <option value="apa">{c.article.styles["apa"]}</option>
            </select>
          </label>
          <div className="md:col-span-2">
            <Button type="submit" disabled={busy}>
              {busy ? <Loader2 className="animate-spin" /> : <NotebookPen />}
              {c.article.generate}
            </Button>
          </div>
        </form>
      </Panel>
    </div>
  );
}
