import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Link2,
  Loader2,
  Paperclip,
  Plus,
  Save,
  Send,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";

import { Panel, StatusBadge } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { getContent } from "@/content";
import { useI18n } from "@/lib/i18n";
import { ui } from "@/lib/ui-strings";
import { celebrate, useAction } from "@/lms/client";
import { gradedPoints, lessonIds } from "@/lms/course";
import { downloadSubmissionFile, readFileBase64 } from "@/lms/files";
import { formatDateTime } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/assignments/$lessonId")({
  beforeLoad: ({ context, location, params }) => {
    requireUser(context, location.href);
    if (!lessonIds.has(params.lessonId)) throw notFound();
  },
  loader: ({ params }) => rpc("assignments.get", { lessonId: params.lessonId }),
  head: ({ match }) => {
    const { locale } = match.context;
    const lesson = getContent(locale).allLessons.find((item) => item.id === match.params.lessonId);
    const name = titleWord(locale, "assignment");
    return {
      meta: [
        {
          title: `${name}${lesson ? ` · ${ui[locale].lesson.numbered(lesson.num, lesson.title)}` : ""} | Proto AI`,
        },
      ],
    };
  },
  component: AssignmentPage,
});

function AssignmentPage() {
  const { lessonId } = Route.useParams();
  const { submission, dueAt } = Route.useLoaderData();
  const { lms, t, content, locale } = useI18n();
  const router = useRouter();
  const run = useAction();
  const lesson = content.allLessons.find((item) => item.id === lessonId);
  const [body, setBody] = useState(submission?.body ?? "");
  const [links, setLinks] = useState<string[]>(submission?.links ?? []);
  const [file, setFile] = useState<{ name: string; type: string; data: string } | null>(null);
  const [removeFile, setRemoveFile] = useState(false);
  const [busy, setBusy] = useState<"draft" | "submit" | null>(null);
  const locked = submission?.status === "submitted" || submission?.status === "accepted";
  const points = gradedPoints[lessonId];

  async function save(submit: boolean) {
    setBusy(submit ? "submit" : "draft");
    const result = await run(
      () =>
        rpc("assignments.save", {
          lessonId,
          body,
          links: links.map((link) => link.trim()).filter(Boolean),
          submit,
          ...(file ? { file } : {}),
          ...(removeFile ? { removeFile: true } : {}),
        }),
      submit ? lms.assignments.submitted : lms.actions.saved,
    );
    setBusy(null);
    if (result) {
      celebrate(result.award);
      setFile(null);
      setRemoveFile(false);
      await router.invalidate();
    }
  }

  if (!lesson) return null;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        to="/assignments"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="size-4" />
        {lms.assignments.title}
      </Link>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">
            {t.lesson.numbered(lesson.num, lesson.title)}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {lesson.practice.title}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
            <StatusBadge status={submission?.status ?? null} />
            {points !== undefined && (
              <span className="rounded-full bg-chart-4/15 px-2 py-0.5 text-xs font-semibold">
                {lms.lesson.points(points)}
              </span>
            )}
            {dueAt && (
              <span className="text-muted-foreground">
                {lms.dashboard.due(formatDateTime(dueAt, locale))}
              </span>
            )}
            {submission && submission.attempt > 0 && (
              <span className="text-muted-foreground">
                {lms.assignments.attempt(submission.attempt)}
              </span>
            )}
          </div>
        </div>
        <Link
          to="/lesson/$lessonId"
          params={{ lessonId }}
          className="text-sm font-medium text-primary hover:underline"
        >
          {t.lesson.sections.practice} →
        </Link>
      </div>

      {submission?.feedback && submission.status !== "submitted" && (
        <div
          className={`rounded-2xl border p-5 ${submission.status === "accepted" ? "border-success/30 bg-success/5" : "border-destructive/30 bg-destructive/5"}`}
        >
          <div className="flex items-center justify-between gap-3">
            <p className="font-display font-semibold text-foreground">{lms.assignments.feedback}</p>
            {submission.score !== null && submission.maxScore !== null && (
              <span className="font-display text-2xl font-bold text-foreground">
                {submission.score}
                <span className="text-base text-muted-foreground">/{submission.maxScore}</span>
              </span>
            )}
          </div>
          <p className="mt-2 whitespace-pre-wrap text-sm text-foreground">{submission.feedback}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            {submission.reviewerName} ·{" "}
            {submission.reviewedAt ? formatDateTime(submission.reviewedAt, locale) : ""}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_20rem]">
        <Panel title={lms.assignments.yourWork}>
          {locked && (
            <p className="mb-4 rounded-xl bg-secondary/70 px-3 py-2 text-sm text-secondary-foreground">
              {lms.assignments.locked}
            </p>
          )}
          <label className="block text-sm font-medium text-foreground">
            {lms.assignments.answer}
          </label>
          <textarea
            value={body}
            disabled={locked}
            onChange={(event) => setBody(event.target.value)}
            rows={9}
            placeholder={lms.assignments.answerHint}
            className="mt-1.5 w-full rounded-xl border border-input bg-background p-3 text-sm leading-relaxed text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-70"
          />

          <p className="mt-5 text-sm font-medium text-foreground">{lms.assignments.links}</p>
          <p className="text-xs text-muted-foreground">{lms.assignments.linksHint}</p>
          <div className="mt-2 space-y-2">
            {links.map((link, i) => (
              <div key={i} className="flex gap-2">
                <span className="flex h-10 items-center px-1 text-muted-foreground">
                  <Link2 className="size-4" />
                </span>
                <input
                  value={link}
                  disabled={locked}
                  onChange={(event) =>
                    setLinks((prev) => prev.map((item, j) => (j === i ? event.target.value : item)))
                  }
                  placeholder="https://"
                  className="h-10 min-w-0 flex-1 rounded-xl border border-input bg-background px-3 text-sm"
                />
                {!locked && (
                  <button
                    type="button"
                    aria-label={lms.actions.cancel}
                    onClick={() => setLinks((prev) => prev.filter((_, j) => j !== i))}
                    className="flex size-10 items-center justify-center rounded-xl text-muted-foreground hover:bg-secondary"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>
            ))}
            {!locked && links.length < 5 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setLinks((prev) => [...prev, ""])}
              >
                <Plus />
                {lms.assignments.addLink}
              </Button>
            )}
          </div>

          <p className="mt-5 text-sm font-medium text-foreground">{lms.assignments.file}</p>
          <p className="text-xs text-muted-foreground">{lms.assignments.fileHint}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {submission?.hasFile && !removeFile && !file && (
              <button
                type="button"
                onClick={() => void run(() => downloadSubmissionFile(submission.id))}
                className="flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-sm hover:border-primary/50"
              >
                <Download className="size-4 text-primary" />
                {submission.fileName}
              </button>
            )}
            {file && (
              <span className="flex items-center gap-2 rounded-xl border border-primary/30 bg-secondary/50 px-3 py-2 text-sm">
                <Paperclip className="size-4 text-primary" />
                {file.name}
              </span>
            )}
            {!locked && (
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-border px-3 py-2 text-sm text-muted-foreground hover:border-primary/50 hover:text-primary">
                <Paperclip className="size-4" />
                {lms.assignments.chooseFile}
                <input
                  type="file"
                  className="sr-only"
                  onChange={async (event) => {
                    const picked = event.target.files?.[0];
                    if (!picked) return;
                    if (picked.size > 1_000_000) {
                      await run(() => Promise.reject(new Error("too_large")));
                      return;
                    }
                    setFile({
                      name: picked.name,
                      type: picked.type || "application/octet-stream",
                      data: await readFileBase64(picked),
                    });
                  }}
                />
              </label>
            )}
            {!locked && (submission?.hasFile || file) && !removeFile && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setFile(null);
                  setRemoveFile(true);
                }}
              >
                <Trash2 />
                {lms.assignments.removeFile}
              </Button>
            )}
          </div>

          {!locked && (
            <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
              <Button
                type="button"
                variant="outline"
                disabled={busy !== null}
                onClick={() => void save(false)}
              >
                {busy === "draft" ? <Loader2 className="animate-spin" /> : <Save />}
                {lms.assignments.saveDraft}
              </Button>
              <Button
                type="button"
                disabled={
                  busy !== null ||
                  (!body.trim() &&
                    links.every((link) => !link.trim()) &&
                    !file &&
                    !submission?.hasFile)
                }
                onClick={() => void save(true)}
              >
                {busy === "submit" ? <Loader2 className="animate-spin" /> : <Send />}
                {lms.assignments.submit}
              </Button>
            </div>
          )}
        </Panel>

        <div className="space-y-6">
          <Panel title={lms.assignments.deliverable}>
            <p className="text-sm text-foreground">{lesson.practice.deliverable}</p>
          </Panel>
          {lesson.checklist && (
            <Panel title={lms.assignments.criteria}>
              <ul className="space-y-2 text-sm">
                {lesson.checklist.map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <CheckCircle2
                      className={`mt-0.5 size-4 shrink-0 ${submission?.checklist[i] ? "text-success" : "text-muted-foreground/50"}`}
                    />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
          {submission && submission.events.length > 0 && (
            <Panel title={lms.assignments.history}>
              <ol className="space-y-3 text-sm">
                {submission.events.map((event, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
                    <span>
                      <span className="font-medium text-foreground">
                        {lms.assignments.events[event.kind] ?? event.kind}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {event.actorName} · {formatDateTime(event.at, locale)}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </Panel>
          )}
        </div>
      </div>
    </div>
  );
}
