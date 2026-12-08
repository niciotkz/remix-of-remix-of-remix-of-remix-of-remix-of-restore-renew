import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  ExternalLink,
  Loader2,
  Paperclip,
  Plus,
  Save,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { AssistantChat } from "@/components/lms/assistant";
import { AiLevelBadge, WorkStatusBadge } from "@/components/lms/campus-ui";
import { DisclosurePanel, ProcessPanel, SimilarityPanel } from "@/components/lms/integrity-views";
import { Markdown } from "@/components/lms/markdown";
import { Panel } from "@/components/lms/ui";
import { WritingEditor } from "@/components/lms/writing-editor";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { aiLevels, emptyProcess, type AiLevel, type WritingProcess } from "@/lms/campus";
import { useAction } from "@/lms/client";
import { readFileBase64 } from "@/lms/files";
import { formatDateTime } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";

export const Route = createFileRoute("/c/$courseId/i/$itemId")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: async ({ params }) => {
    const data = await rpc("campus.item", { id: params.itemId });
    const review =
      data.work && data.work.status !== "draft"
        ? await rpc("work.review", { id: data.work.id })
        : null;
    return { ...data, review };
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.item.title ?? ""} | Proto AI` }] }),
  component: ItemPage,
});

function ItemPage() {
  const { lms, locale } = useI18n();
  const c = lms.campus;
  const data = Route.useLoaderData();
  const router = useRouter();
  const run = useAction();
  const { item, course } = data;

  return (
    <div className="space-y-6">
      <nav className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <Link
          to="/c/$courseId"
          params={{ courseId: course.id }}
          className="flex items-center gap-1.5 hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          <span className="font-mono text-xs">{course.code}</span> {course.title}
        </Link>
        <span>/</span>
        <span>{data.moduleTitle}</span>
      </nav>
      <header className="flex flex-wrap items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {c.course.kinds[item.kind]}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-foreground">
            {item.title}
          </h1>
          {item.data && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <AiLevelBadge level={item.data.aiLevel} />
              <span>{c.course.points(item.data.points)}</span>
              <span>· {c.periods[item.data.period]}</span>
              {item.data.dueAt && (
                <span>· {c.course.due(formatDateTime(item.data.dueAt, locale))}</span>
              )}
            </div>
          )}
        </div>
        {item.kind !== "assignment" && data.role === "student" && (
          <Button
            variant={data.done ? "secondary" : "default"}
            onClick={async () => {
              if (await run(() => rpc("campus.complete", { itemId: item.id, done: !data.done })))
                await router.invalidate();
            }}
          >
            <Check />
            {data.done ? c.item.done : c.item.markDone}
          </Button>
        )}
      </header>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="min-w-0 space-y-6">
          {item.body && (
            <article className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <Markdown text={item.body} />
              {item.url && (
                <Button asChild className="mt-4">
                  <a href={item.url} target="_blank" rel="noreferrer">
                    <ExternalLink />
                    {c.item.openLink}
                  </a>
                </Button>
              )}
            </article>
          )}
          {item.kind === "assignment" && item.data && <AssignmentWork />}
          <div className="flex items-center justify-between gap-3">
            {data.prevId ? (
              <Button asChild variant="outline">
                <Link
                  to="/c/$courseId/i/$itemId"
                  params={{ courseId: course.id, itemId: data.prevId }}
                >
                  <ArrowLeft />
                  {c.item.prev}
                </Link>
              </Button>
            ) : (
              <span />
            )}
            {data.nextId && (
              <Button asChild variant="outline">
                <Link
                  to="/c/$courseId/i/$itemId"
                  params={{ courseId: course.id, itemId: data.nextId }}
                >
                  {c.item.next}
                  <ArrowRight />
                </Link>
              </Button>
            )}
          </div>
        </div>
        <aside className="space-y-4">
          {item.data && (
            <Panel title={c.item.rubric}>
              {item.data.deliverable && (
                <p className="mb-3 text-sm text-foreground">
                  <span className="font-medium">{c.item.deliverable}:</span> {item.data.deliverable}
                </p>
              )}
              <ul className="divide-y divide-border text-sm">
                {item.data.rubric.map((row) => (
                  <li key={row.criterion} className="flex items-start justify-between gap-3 py-2">
                    <span className="text-foreground/90">{row.criterion}</span>
                    <span className="font-mono text-xs font-semibold text-foreground">
                      {row.points}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 rounded-xl bg-secondary/60 p-3">
                <p className="text-xs font-medium text-foreground">{c.item.policy}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {c.ai.levels[item.data.aiLevel]?.text}
                </p>
              </div>
            </Panel>
          )}
          <div className="flex h-[32rem] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <p className="border-b border-border px-4 py-2.5 font-display text-sm font-semibold text-foreground">
              {c.item.askAssistant}
            </p>
            <AssistantChat courseId={course.id} itemId={item.id} className="flex-1" />
          </div>
        </aside>
      </div>
    </div>
  );
}

function AssignmentWork() {
  const { lms } = useI18n();
  const c = lms.campus;
  const w = c.work;
  const data = Route.useLoaderData();
  const router = useRouter();
  const run = useAction();
  const work = data.work;
  const assignment = data.item.data;
  const locked = work?.status === "submitted" || work?.status === "graded";
  const [body, setBody] = useState(work?.body ?? "");
  const [links, setLinks] = useState<string[]>(work?.links ?? []);
  const [file, setFile] = useState<{ name: string; type: string; data: string } | null>(null);
  const [removeFile, setRemoveFile] = useState(false);
  const [process, setProcess] = useState<WritingProcess>(work?.process ?? emptyProcess);
  const [level, setLevel] = useState<AiLevel>(work?.disclosure?.level ?? 1);
  const [tools, setTools] = useState(work?.disclosure?.tools ?? "");
  const [how, setHow] = useState(work?.disclosure?.how ?? "");
  const [pledge, setPledge] = useState(false);
  const [busy, setBusy] = useState<"draft" | "submit" | "auto" | null>(null);
  const dirty = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  async function save(submit: boolean, quiet = false) {
    setBusy(submit ? "submit" : quiet ? "auto" : "draft");
    const result = await run(
      () =>
        rpc("work.save", {
          itemId: data.item.id,
          body,
          links: links.filter((link) => link.trim()),
          process,
          submit,
          ...(file ? { file } : {}),
          ...(removeFile ? { removeFile: true } : {}),
          ...(submit ? { pledge, disclosure: { level, tools, how } } : {}),
        }),
      quiet ? undefined : submit ? w.submittedToast : w.saved,
    );
    setBusy(null);
    dirty.current = false;
    if (result && !quiet) {
      setFile(null);
      setRemoveFile(false);
      await router.invalidate();
    }
  }

  // Drafts save themselves a few seconds after typing stops, together with the writing record.
  useEffect(() => {
    if (locked || !dirty.current) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => void save(false, true), 5000);
    return () => window.clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [body, process]);

  if (!assignment) return null;
  const review = data.review;

  return (
    <div className="space-y-6">
      {work && work.status !== "draft" && (
        <Panel title={w.title}>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <WorkStatusBadge status={work.status} />
            <span className="text-muted-foreground">{w.attempt(work.attempt)}</span>
            {work.score !== null && (
              <span className="ml-auto font-display text-2xl font-bold text-foreground">
                {work.score}
                <span className="text-base text-muted-foreground">/{work.maxScore}</span>
              </span>
            )}
          </div>
          {work.feedback && (
            <div className="mt-3 rounded-xl bg-secondary/60 p-3 text-sm">
              <p className="text-xs font-medium text-muted-foreground">{w.feedback}</p>
              <p className="mt-1 whitespace-pre-wrap text-foreground">{work.feedback}</p>
            </div>
          )}
          {work.criteria.length > 0 && (
            <ul className="mt-3 divide-y divide-border text-sm">
              {assignment.rubric.map((row, index) => (
                <li key={row.criterion} className="flex justify-between py-1.5">
                  <span className="text-foreground/90">{row.criterion}</span>
                  <span className="font-mono text-xs font-semibold">
                    {work.criteria[index] ?? "—"}/{row.points}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      )}

      {review && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Panel title={c.integrity.similarity}>
            <SimilarityPanel report={review.report} />
          </Panel>
          <Panel title={c.integrity.process}>
            <ProcessPanel process={review.work.process} summary={review.process} />
          </Panel>
        </div>
      )}

      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-semibold text-foreground">{w.title}</h2>
          {busy === "auto" && <Loader2 className="size-4 animate-spin text-muted-foreground" />}
        </div>
        {locked && (
          <p className="mb-3 rounded-xl bg-muted px-3 py-2 text-sm text-muted-foreground">
            {work?.status === "graded" ? w.lockedGraded : w.locked}
          </p>
        )}
        <WritingEditor
          value={body}
          onChange={(value) => {
            dirty.current = true;
            setBody(value);
          }}
          process={process}
          onProcess={setProcess}
          disabled={locked}
        />
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">{w.links}</p>
            {links.map((link, index) => (
              <div key={index} className="flex gap-2">
                <input
                  value={link}
                  disabled={locked}
                  onChange={(event) =>
                    setLinks(links.map((item, i) => (i === index ? event.target.value : item)))
                  }
                  placeholder="https://"
                  className="h-9 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 text-sm"
                />
                {!locked && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setLinks(links.filter((_, i) => i !== index))}
                  >
                    <X />
                  </Button>
                )}
              </div>
            ))}
            {!locked && links.length < 10 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setLinks([...links, ""])}
              >
                <Plus />
                {w.addLink}
              </Button>
            )}
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">{w.file}</p>
            {work?.hasFile && !removeFile && !file && (
              <div className="flex items-center gap-2 text-sm">
                <Paperclip className="size-4 text-primary" />
                <button
                  type="button"
                  className="truncate font-medium text-primary hover:underline"
                  onClick={() =>
                    void run(async () => {
                      const got = await rpc("work.file", { id: work.id });
                      const link = document.createElement("a");
                      link.href = `data:${got.type};base64,${got.data}`;
                      link.download = got.name;
                      link.click();
                    })
                  }
                >
                  <Download className="mr-1 inline size-3.5" />
                  {work.fileName}
                </button>
                {!locked && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setRemoveFile(true)}
                  >
                    {w.removeFile}
                  </Button>
                )}
              </div>
            )}
            {!locked && (
              <input
                type="file"
                onChange={async (event) => {
                  const picked = event.target.files?.[0];
                  if (picked)
                    setFile({
                      name: picked.name,
                      type: picked.type || "application/octet-stream",
                      data: await readFileBase64(picked),
                    });
                }}
                className="block w-full text-sm text-muted-foreground file:mr-3 file:rounded-lg file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-secondary-foreground"
              />
            )}
          </div>
        </div>

        {!locked && (
          <div className="mt-6 space-y-4 rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/5 to-chart-5/5 p-4">
            <p className="flex items-center gap-2 font-display font-semibold text-foreground">
              <ShieldCheck className="size-4 text-primary" />
              {w.disclosureTitle}
            </p>
            <div>
              <p className="text-sm text-foreground">{w.disclosureLevel}</p>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-5">
                {aiLevels.map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setLevel(value)}
                    title={c.ai.levels[value]?.text}
                    className={cn(
                      "rounded-xl border px-2 py-2 text-left text-xs transition-colors",
                      level === value
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-primary/40",
                      value > assignment.aiLevel && "border-dashed",
                    )}
                  >
                    <span className="block font-mono font-bold">{value}</span>
                    {c.ai.levels[value]?.short}
                  </button>
                ))}
              </div>
              {level > assignment.aiLevel && (
                <p className="mt-2 text-xs text-destructive">{w.overPolicy}</p>
              )}
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="text-sm">
                <span className="text-foreground">{w.disclosureTools}</span>
                <input
                  value={tools}
                  onChange={(event) => setTools(event.target.value)}
                  className="mt-1 h-9 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
              </label>
              <label className="text-sm">
                <span className="text-foreground">{w.disclosureHow}</span>
                <input
                  value={how}
                  onChange={(event) => setHow(event.target.value)}
                  placeholder={w.disclosureHowPlaceholder}
                  className="mt-1 h-9 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
              </label>
            </div>
            <label className="flex items-start gap-3 rounded-xl bg-background p-3 text-sm">
              <input
                type="checkbox"
                checked={pledge}
                onChange={(event) => setPledge(event.target.checked)}
                className="mt-1 size-4 accent-[var(--primary)]"
              />
              <span>
                <span className="block font-medium text-foreground">{w.pledgeTitle}</span>
                <span className="text-muted-foreground">{w.pledge}</span>
              </span>
            </label>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" disabled={busy !== null} onClick={() => void save(false)}>
                {busy === "draft" ? <Loader2 className="animate-spin" /> : <Save />}
                {w.saveDraft}
              </Button>
              <Button
                disabled={busy !== null || !pledge || !body.trim()}
                onClick={() => void save(true)}
              >
                {busy === "submit" ? <Loader2 className="animate-spin" /> : <Send />}
                {w.submit}
              </Button>
            </div>
          </div>
        )}
        {locked && work?.disclosure && (
          <div className="mt-4 rounded-xl border border-border p-3">
            <p className="mb-2 text-xs font-medium text-muted-foreground">
              {c.integrity.disclosure}
            </p>
            <DisclosurePanel disclosure={work.disclosure} allowed={assignment.aiLevel} />
          </div>
        )}
      </div>
    </div>
  );
}
