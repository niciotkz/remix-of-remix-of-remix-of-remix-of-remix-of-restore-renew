import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Check, Download, ExternalLink, Loader2, Undo2 } from "lucide-react";
import { useState } from "react";

import { Avatar, Panel, StatusBadge } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAction } from "@/lms/client";
import { downloadSubmissionFile } from "@/lms/files";
import { formatDateTime } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/teach/review/$id")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href, ["faculty", "admin"]);
  },
  loader: async ({ params }) => {
    const [submission, queue] = await Promise.all([
      rpc("assignments.review", { id: params.id }),
      rpc("assignments.queue", { status: "submitted" }),
    ]);
    return { submission, queue };
  },
  head: ({ loaderData, match }) => ({
    meta: [
      {
        title: `${loaderData?.submission.userName ?? ""} · ${titleWord(match.context.locale, "review")} | Proto AI`,
      },
    ],
  }),
  component: ReviewPage,
});

function ReviewPage() {
  const { submission: s, queue } = Route.useLoaderData();
  const { lms, content, t, locale } = useI18n();
  const navigate = useNavigate();
  const run = useAction();
  const tr = lms.teach.review;
  const lesson = content.allLessons.find((item) => item.id === s.lessonId);
  const criteria = lesson?.checklist ?? [];
  const [checks, setChecks] = useState<boolean[]>(() =>
    criteria.map((_, i) => s.checklist[i] ?? false),
  );
  const [score, setScore] = useState<number>(s.score ?? s.maxScore ?? 0);
  const [feedback, setFeedback] = useState(s.feedback ?? "");
  const [busy, setBusy] = useState<"accept" | "return" | null>(null);
  const nextId = queue.find((item) => item.id !== s.id)?.id;

  async function decide(decision: "accept" | "return") {
    setBusy(decision);
    const done = await run(
      () =>
        rpc("assignments.grade", {
          id: s.id,
          decision,
          score: s.maxScore === null ? null : score,
          feedback,
          checklist: checks,
        }),
      tr.done,
    );
    setBusy(null);
    if (done) {
      await navigate(
        nextId
          ? { to: "/teach/review/$id", params: { id: nextId } }
          : { to: "/teach/review", search: { status: "submitted" } },
      );
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link
        to="/teach/review"
        search={{ status: "submitted" }}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="size-4" />
        {tr.title}
      </Link>
      <div className="flex flex-wrap items-center gap-4">
        <Avatar name={s.userName} hue={s.userHue} size={52} />
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
            {s.userName}
          </h1>
          <p className="text-sm text-muted-foreground">
            {lesson ? t.lesson.numbered(lesson.num, lesson.practice.title) : s.lessonId} ·{" "}
            {tr.attempt(s.attempt)}
            {s.submittedAt ? ` · ${formatDateTime(s.submittedAt, locale)}` : ""}
          </p>
        </div>
        <StatusBadge status={s.status} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          <Panel title={tr.work}>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
              {s.body || "—"}
            </p>
            {s.links.length > 0 && (
              <ul className="mt-4 space-y-1.5">
                {s.links.map((link) => (
                  <li key={link}>
                    <a
                      href={link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                    >
                      <ExternalLink className="size-3.5" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-4 border-t border-border pt-4 text-sm">
              <span className="text-muted-foreground">{tr.file}: </span>
              {s.hasFile ? (
                <button
                  type="button"
                  onClick={() => void run(() => downloadSubmissionFile(s.id))}
                  className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                >
                  <Download className="size-4" />
                  {s.fileName}
                </button>
              ) : (
                tr.noFile
              )}
            </div>
          </Panel>
          {lesson && (
            <Panel title={lms.assignments.deliverable}>
              <p className="text-sm text-muted-foreground">{lesson.practice.deliverable}</p>
            </Panel>
          )}
        </div>

        <div className="space-y-6">
          {criteria.length > 0 && (
            <Panel title={tr.checklist}>
              <ul className="space-y-2">
                {criteria.map((item, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() =>
                        setChecks((prev) => prev.map((value, j) => (j === i ? !value : value)))
                      }
                      className={cn(
                        "flex w-full gap-2.5 rounded-xl border p-2.5 text-left text-sm transition-colors",
                        checks[i]
                          ? "border-success/40 bg-success/10 text-foreground"
                          : "border-border text-muted-foreground hover:border-primary/40",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded border",
                          checks[i] ? "border-success bg-success text-white" : "border-border",
                        )}
                      >
                        {checks[i] && <Check className="size-3" />}
                      </span>
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
          <Panel>
            {s.maxScore !== null ? (
              <label className="block">
                <span className="text-sm font-medium">{tr.score(s.maxScore)}</span>
                <div className="mt-2 flex items-center gap-3">
                  <input
                    type="range"
                    min={0}
                    max={s.maxScore}
                    value={score}
                    onChange={(event) => setScore(Number(event.target.value))}
                    className="flex-1 accent-[var(--primary)]"
                  />
                  <span className="w-16 text-right font-display text-2xl font-bold">
                    {score}
                    <span className="text-sm text-muted-foreground">/{s.maxScore}</span>
                  </span>
                </div>
              </label>
            ) : (
              <p className="text-sm text-muted-foreground">{tr.notGraded}</p>
            )}
            <label className="mt-4 block">
              <span className="text-sm font-medium">{tr.feedback}</span>
              <textarea
                value={feedback}
                onChange={(event) => setFeedback(event.target.value)}
                rows={6}
                placeholder={tr.feedbackHint}
                className="mt-1.5 w-full rounded-xl border border-input bg-background p-3 text-sm outline-none focus:border-primary"
              />
            </label>
            <div className="mt-4 grid gap-2">
              <Button
                disabled={busy !== null}
                onClick={() => void decide("accept")}
                className="bg-success hover:bg-success/90"
              >
                {busy === "accept" ? <Loader2 className="animate-spin" /> : <Check />}
                {tr.accept}
              </Button>
              <Button
                variant="outline"
                disabled={busy !== null || !feedback.trim()}
                onClick={() => void decide("return")}
              >
                {busy === "return" ? <Loader2 className="animate-spin" /> : <Undo2 />}
                {tr.return}
              </Button>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
