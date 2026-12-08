import { createFileRoute, useRouter } from "@tanstack/react-router";
import { FolderGit2, Gauge, Lightbulb, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

import { ModeBadge } from "@/components/lms/campus-ui";
import { Avatar, Empty, PageHeader, Panel } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAction } from "@/lms/client";
import { requireUser } from "@/lms/guards";
import { rpc, type RpcOutput } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/projects")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: () => rpc("library.projects"),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "projects")} | Proto AI` }],
  }),
  component: ProjectsPage,
});

type Project = RpcOutput<"library.projects">[number];
type NoveltyReport = RpcOutput<"assistant.novelty">;
type Stage = "idea" | "prototype" | "pilot" | "launched";

const field = "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm";

function noveltyTone(score: number | null) {
  if (score === null) return "text-muted-foreground";
  if (score >= 70) return "text-success";
  if (score >= 40) return "text-chart-4";
  return "text-destructive";
}

function ProjectsPage() {
  const { lms } = useI18n();
  const p = lms.campus.projects;
  const projects = Route.useLoaderData();
  const [editing, setEditing] = useState<Partial<Project> | null>(null);
  const mine = projects.filter((project) => project.mine);
  const others = projects.filter((project) => !project.mine);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={lms.campus.nav.tools}
        title={p.title}
        subtitle={p.subtitle}
        actions={
          <Button onClick={() => setEditing({ stage: "idea" })}>
            <Plus />
            {p.add}
          </Button>
        }
      />
      {editing && (
        <ProjectForm key={editing.id ?? "new"} project={editing} onDone={() => setEditing(null)} />
      )}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold text-foreground">{p.mine}</h2>
        {mine.length === 0 ? (
          <Empty icon="💡">{p.empty}</Empty>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {mine.map((project) => (
              <ProjectCard key={project.id} project={project} onEdit={() => setEditing(project)} />
            ))}
          </div>
        )}
      </section>
      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold text-foreground">{p.all}</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {others.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ project, onEdit }: { project: Project; onEdit?: () => void }) {
  const { lms, locale } = useI18n();
  const p = lms.campus.projects;
  const router = useRouter();
  const run = useAction();
  const [busy, setBusy] = useState(false);
  const report = project.report as NoveltyReport | null;
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-chart-4/15 text-chart-4">
          <Lightbulb className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display font-semibold leading-snug text-foreground">{project.title}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Avatar name={project.ownerName} hue={project.ownerHue} size={18} />
            {project.ownerName} · {p.stages[project.stage] ?? project.stage}
          </p>
        </div>
        <div className="text-right">
          <p className={cn("font-display text-2xl font-bold", noveltyTone(project.novelty))}>
            {project.novelty ?? "—"}
          </p>
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{p.novelty}</p>
        </div>
      </div>
      <p className="text-sm text-foreground/90">{project.problem}</p>
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="flex w-fit items-center gap-1.5 text-xs font-medium text-primary hover:underline"
          title={p.repoOpen}
        >
          <FolderGit2 className="size-4" />
          {project.repoUrl.replace("https://github.com/", "")}
        </a>
      )}
      {project.solution && <p className="text-sm text-muted-foreground">{project.solution}</p>}
      {report && (
        <div className="space-y-2 rounded-xl bg-muted/50 p-3 text-sm">
          <ModeBadge mode={report.mode} />
          <p className="text-foreground">{report.verdict}</p>
          {report.matches.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground">{p.similar}</p>
              <ul className="mt-1 space-y-0.5 text-xs">
                {report.matches.map((match) => (
                  <li key={match.source} className="flex justify-between gap-2">
                    <span className="truncate">
                      {match.title}
                      {match.owner && ` · ${match.owner}`}
                    </span>
                    <span className="font-mono">{Math.round(match.share * 100)}%</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {report.suggestions.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground">{p.suggestions}</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-foreground/90">
                {report.suggestions.map((suggestion) => (
                  <li key={suggestion}>{suggestion}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
      {project.mine && (
        <div className="mt-auto flex flex-wrap gap-2">
          <Button
            size="sm"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              if (await run(() => rpc("assistant.novelty", { projectId: project.id, locale })))
                await router.invalidate();
              setBusy(false);
            }}
          >
            {busy ? <Loader2 className="animate-spin" /> : <Gauge />}
            {p.check}
          </Button>
          {onEdit && (
            <Button size="sm" variant="outline" onClick={onEdit}>
              <Pencil />
              {p.edit}
            </Button>
          )}
          <Button
            size="sm"
            variant="ghost"
            onClick={async () => {
              if (!window.confirm(lms.campus.teachCourse.removeConfirm)) return;
              if (await run(() => rpc("library.removeProject", { id: project.id })))
                await router.invalidate();
            }}
          >
            <Trash2 />
            {p.remove}
          </Button>
        </div>
      )}
    </article>
  );
}

function ProjectForm({ project, onDone }: { project: Partial<Project>; onDone: () => void }) {
  const { lms } = useI18n();
  const p = lms.campus.projects;
  const router = useRouter();
  const run = useAction();
  const [form, setForm] = useState({
    title: project.title ?? "",
    problem: project.problem ?? "",
    solution: project.solution ?? "",
    audience: project.audience ?? "",
    stage: (project.stage ?? "idea") as Stage,
    repoUrl: project.repoUrl ?? "",
  });
  return (
    <Panel title={project.id ? p.edit : p.add}>
      <form
        className="grid grid-cols-1 gap-3 md:grid-cols-2"
        onSubmit={async (event) => {
          event.preventDefault();
          if (
            await run(() =>
              rpc("library.saveProject", { ...(project.id ? { id: project.id } : {}), ...form }),
            )
          ) {
            onDone();
            await router.invalidate();
          }
        }}
      >
        <label className="text-sm">
          {p.fields.title}
          <input
            required
            minLength={3}
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            className={`mt-1 ${field}`}
          />
        </label>
        <label className="text-sm">
          {p.fields.stage}
          <select
            value={form.stage}
            onChange={(event) => setForm({ ...form, stage: event.target.value as Stage })}
            className={`mt-1 ${field}`}
          >
            {(["idea", "prototype", "pilot", "launched"] as const).map((stage) => (
              <option key={stage} value={stage}>
                {p.stages[stage]}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm md:col-span-2">
          {p.fields.problem}
          <textarea
            required
            minLength={10}
            value={form.problem}
            onChange={(event) => setForm({ ...form, problem: event.target.value })}
            rows={3}
            className="mt-1 w-full rounded-xl border border-input bg-background p-3 text-sm"
          />
        </label>
        <label className="text-sm md:col-span-2">
          {p.fields.solution}
          <textarea
            value={form.solution}
            onChange={(event) => setForm({ ...form, solution: event.target.value })}
            rows={3}
            className="mt-1 w-full rounded-xl border border-input bg-background p-3 text-sm"
          />
        </label>
        <label className="text-sm md:col-span-2">
          {p.fields.audience}
          <input
            value={form.audience}
            onChange={(event) => setForm({ ...form, audience: event.target.value })}
            className={`mt-1 ${field}`}
          />
        </label>
        <label className="text-sm md:col-span-2">
          {p.fields.repo}
          <input
            type="url"
            pattern="https://github\.com/[\w.\-]+/[\w.\-]+/?"
            placeholder="https://github.com/…"
            value={form.repoUrl}
            onChange={(event) => setForm({ ...form, repoUrl: event.target.value })}
            className={`mt-1 ${field}`}
          />
          <span className="mt-1 block text-xs text-muted-foreground">{p.repoHint}</span>
        </label>
        <div className="flex gap-2 md:col-span-2">
          <Button type="submit">{p.save}</Button>
          <Button type="button" variant="ghost" onClick={onDone}>
            {lms.actions.cancel}
          </Button>
        </div>
      </form>
    </Panel>
  );
}
