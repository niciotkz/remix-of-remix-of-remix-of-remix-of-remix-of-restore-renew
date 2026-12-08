import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  Download,
  ExternalLink,
  Loader2,
  MessageCircleQuestion,
  Mic,
  MicOff,
  RefreshCw,
  Sparkles,
  Undo2,
  Wand2,
} from "lucide-react";
import { useState } from "react";

import { WorkStatusBadge } from "@/components/lms/campus-ui";
import {
  DisclosurePanel,
  HighlightedText,
  ProcessPanel,
  SimilarityPanel,
} from "@/components/lms/integrity-views";
import { ModeBadge } from "@/components/lms/campus-ui";
import { Avatar, Panel } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { localeTags } from "@/lib/locale";
import { cn } from "@/lib/utils";
import { useAction } from "@/lms/client";
import { formatDateTime } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc, type RpcOutput } from "@/lms/rpc";
import { useDictation } from "@/lms/voice";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/teach/work/$workId")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href, ["faculty", "admin"]);
  },
  loader: ({ params }) => rpc("work.review", { id: params.workId }),
  head: ({ loaderData, match }) => ({
    meta: [
      {
        title: `${loaderData?.student.name ?? ""} · ${titleWord(match.context.locale, "review")} | Proto AI`,
      },
    ],
  }),
  component: ReviewWorkPage,
});

type Draft = RpcOutput<"assistant.gradeDraft">;

function ReviewWorkPage() {
  const { lms, locale } = useI18n();
  const c = lms.campus;
  const r = c.review;
  const data = Route.useLoaderData();
  const router = useRouter();
  const run = useAction();
  const { work, item, student } = data;
  const [rechecking, setRechecking] = useState(false);

  return (
    <div className="space-y-6">
      <Link
        to="/teach/works"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="size-4" />
        {r.queueTitle}
      </Link>
      <header className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
        <Avatar name={student.name} hue={student.hue} size={48} />
        <div className="min-w-48 flex-1">
          <h1 className="font-display text-2xl font-bold text-foreground">{student.name}</h1>
          <p className="text-sm text-muted-foreground">
            <span className="font-mono">{data.course.code}</span> · {item.title}
            {work.submittedAt && ` · ${r.submitted} ${formatDateTime(work.submittedAt, locale)}`}
          </p>
        </div>
        <WorkStatusBadge status={work.status} />
        <span className="text-sm text-muted-foreground">{c.work.attempt(work.attempt)}</span>
      </header>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_25rem]">
        <div className="min-w-0 space-y-6">
          <Panel title={c.work.title}>
            <HighlightedText text={work.body} spans={data.report?.spans ?? []} />
            {(work.links.length > 0 || work.hasFile) && (
              <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-3 text-sm">
                {work.links.map((link) => (
                  <a
                    key={link}
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 rounded-lg bg-secondary px-2 py-1 text-primary hover:underline"
                  >
                    <ExternalLink className="size-3.5" />
                    {link.replace(/^https?:\/\//, "").slice(0, 48)}
                  </a>
                ))}
                {work.hasFile && (
                  <button
                    type="button"
                    className="flex items-center gap-1 rounded-lg bg-secondary px-2 py-1 text-primary hover:underline"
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
                    <Download className="size-3.5" />
                    {work.fileName}
                  </button>
                )}
              </div>
            )}
          </Panel>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Panel title={c.integrity.similarity}>
              <SimilarityPanel
                report={data.report}
                action={
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={rechecking}
                    onClick={async () => {
                      setRechecking(true);
                      if (await run(() => rpc("work.recheck", { id: work.id })))
                        await router.invalidate();
                      setRechecking(false);
                    }}
                  >
                    {rechecking ? <Loader2 className="animate-spin" /> : <RefreshCw />}
                    {c.integrity.check}
                  </Button>
                }
              />
            </Panel>
            <div className="space-y-6">
              <Panel title={c.integrity.process}>
                <ProcessPanel process={work.process} summary={data.process} />
              </Panel>
              <Panel title={c.integrity.disclosure}>
                <DisclosurePanel disclosure={work.disclosure} allowed={item.data.aiLevel} />
              </Panel>
            </div>
          </div>
          <Panel title={c.integrity.aiLog}>
            {data.logs.length === 0 ? (
              <p className="text-sm text-muted-foreground">{c.integrity.noLog}</p>
            ) : (
              <ul className="space-y-3">
                {data.logs.map((log) => (
                  <li key={log.id} className="rounded-xl border border-border p-3 text-sm">
                    <p className="flex items-center gap-2 text-xs text-muted-foreground">
                      {formatDateTime(log.at, locale)}
                      <ModeBadge mode={log.mode === "ai" ? "ai" : "offline"} />
                    </p>
                    <p className="mt-1 font-medium text-foreground">«{log.input}»</p>
                    <p className="mt-1 line-clamp-4 whitespace-pre-wrap text-muted-foreground">
                      {log.output}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
          <VivaPanel />
        </div>
        <aside className="space-y-4 xl:sticky xl:top-20 xl:self-start">
          <GradingPanel key={work.id} />
        </aside>
      </div>
    </div>
  );
}

function VivaPanel() {
  const { lms, locale } = useI18n();
  const t = lms.campus.integrity;
  const data = Route.useLoaderData();
  const run = useAction();
  const [questions, setQuestions] = useState<RpcOutput<"assistant.viva"> | null>(null);
  const [busy, setBusy] = useState(false);
  return (
    <Panel title={t.viva}>
      <p className="text-sm text-muted-foreground">{t.vivaHint}</p>
      {!questions ? (
        <Button
          variant="outline"
          className="mt-3"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            setQuestions(await run(() => rpc("assistant.viva", { workId: data.work.id, locale })));
            setBusy(false);
          }}
        >
          {busy ? <Loader2 className="animate-spin" /> : <MessageCircleQuestion />}
          {t.getViva}
        </Button>
      ) : (
        <div className="mt-3 space-y-2">
          <ModeBadge mode={questions.mode} />
          <ol className="list-decimal space-y-2 pl-5 text-sm text-foreground">
            {questions.questions.map((question) => (
              <li key={question.question}>
                {question.question}
                <span className="ml-1 text-xs text-muted-foreground">({question.focus})</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </Panel>
  );
}

function GradingPanel() {
  const { lms, locale } = useI18n();
  const r = lms.campus.review;
  const data = Route.useLoaderData();
  const router = useRouter();
  const navigate = useNavigate();
  const run = useAction();
  const { work, item } = data;
  const rubric = item.data.rubric.length
    ? item.data.rubric
    : [{ criterion: lms.campus.review.total, points: item.data.points }];
  const [criteria, setCriteria] = useState<(number | null)[]>(
    rubric.map((_, index) => work.criteria[index] ?? null),
  );
  const [feedback, setFeedback] = useState(work.feedback ?? "");
  const [draft, setDraft] = useState<Draft | null>((data.aiDraft as Draft | null) ?? null);
  const [busy, setBusy] = useState<"draft" | "voice" | "graded" | "returned" | null>(null);
  const dictation = useDictation(localeTags[locale]);
  const total = criteria.reduce<number>((sum, value) => sum + (value ?? 0), 0);

  async function finish(status: "graded" | "returned") {
    setBusy(status);
    const done = await run(
      () => rpc("work.grade", { id: work.id, criteria, score: total, feedback, status }),
      status === "graded" ? r.graded : r.returned,
    );
    setBusy(null);
    if (!done) return;
    if (done.nextId) await navigate({ to: "/teach/work/$workId", params: { workId: done.nextId } });
    else await router.invalidate();
  }

  return (
    <>
      <Panel title={r.aiDraft}>
        <p className="text-xs text-muted-foreground">{r.aiDraftHint}</p>
        {!draft ? (
          <Button
            className="mt-3 w-full"
            variant="outline"
            disabled={busy !== null}
            onClick={async () => {
              setBusy("draft");
              setDraft(await run(() => rpc("assistant.gradeDraft", { workId: work.id, locale })));
              setBusy(null);
            }}
          >
            {busy === "draft" ? <Loader2 className="animate-spin" /> : <Sparkles />}
            {r.getDraft}
          </Button>
        ) : (
          <div className="mt-3 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <ModeBadge mode={draft.mode} />
              <span className="text-xs text-muted-foreground">
                {r.confidence[draft.confidence]}
              </span>
            </div>
            <ul className="space-y-2">
              {draft.criteria.map((row) => (
                <li key={row.criterion} className="rounded-xl bg-muted/50 p-2.5 text-sm">
                  <p className="flex justify-between gap-2 font-medium text-foreground">
                    {row.criterion}
                    <span className="font-mono">
                      {row.score}/{row.max}
                    </span>
                  </p>
                  {row.evidence && (
                    <p className="mt-1 text-xs text-muted-foreground">«{row.evidence}»</p>
                  )}
                  {row.comment && <p className="mt-1 text-xs text-foreground/80">{row.comment}</p>}
                </li>
              ))}
            </ul>
            {draft.concerns.length > 0 && (
              <div className="rounded-xl bg-chart-4/10 p-2.5 text-xs text-foreground">
                <p className="font-medium">{r.concerns}</p>
                <ul className="mt-1 list-disc pl-4">
                  {draft.concerns.map((concern) => (
                    <li key={concern}>{concern}</li>
                  ))}
                </ul>
              </div>
            )}
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => {
                setCriteria(rubric.map((_, index) => draft.criteria[index]?.score ?? null));
                setFeedback(draft.feedback);
              }}
            >
              <Wand2 />
              {r.applyDraft}
            </Button>
          </div>
        )}
      </Panel>

      <Panel title={r.voice}>
        <p className="text-xs text-muted-foreground">
          {dictation.supported ? r.voiceHint : r.noSpeech}
        </p>
        {dictation.supported && (
          <Button
            variant={dictation.listening ? "destructive" : "outline"}
            className="mt-3"
            onClick={() => (dictation.listening ? dictation.stop() : dictation.start())}
          >
            {dictation.listening ? <MicOff /> : <Mic />}
            {dictation.listening ? r.stop : r.listen}
          </Button>
        )}
        <textarea
          value={dictation.transcript}
          onChange={(event) => dictation.setTranscript(event.target.value)}
          placeholder={r.transcript}
          rows={3}
          className="mt-3 w-full rounded-xl border border-input bg-background p-3 text-sm"
        />
        <Button
          variant="outline"
          size="sm"
          disabled={!dictation.transcript.trim() || busy !== null}
          onClick={async () => {
            dictation.stop();
            setBusy("voice");
            const parsed = await run(() =>
              rpc("assistant.voiceGrade", { workId: work.id, transcript: dictation.transcript }),
            );
            setBusy(null);
            if (!parsed) return;
            if (parsed.criteria.some((value) => value !== null)) {
              setCriteria(
                rubric.map((_, index) => parsed.criteria[index] ?? criteria[index] ?? null),
              );
            } else if (parsed.score !== null) {
              // One spoken total: spread it over the rubric in proportion to each criterion's points.
              const max = rubric.reduce((sum, row) => sum + row.points, 0) || 1;
              setCriteria(
                rubric.map((row) => Math.round(((parsed.score ?? 0) * row.points) / max)),
              );
            }
            if (parsed.feedback) setFeedback(parsed.feedback);
          }}
        >
          {busy === "voice" ? <Loader2 className="animate-spin" /> : <Check />}
          {r.parse}
        </Button>
      </Panel>

      <Panel title={r.criteria}>
        <ul className="space-y-2">
          {rubric.map((row, index) => (
            <li key={row.criterion} className="flex items-center gap-2 text-sm">
              <span className="min-w-0 flex-1 text-foreground/90">{row.criterion}</span>
              <input
                type="number"
                min={0}
                max={row.points}
                value={criteria[index] ?? ""}
                onChange={(event) => {
                  const value =
                    event.target.value === ""
                      ? null
                      : Math.min(row.points, Math.max(0, Number(event.target.value)));
                  setCriteria(criteria.map((item, i) => (i === index ? value : item)));
                }}
                className="h-9 w-16 rounded-lg border border-input bg-background text-center font-mono"
              />
              <span className="w-10 font-mono text-xs text-muted-foreground">/{row.points}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex items-center justify-between border-t border-border pt-3 text-sm">
          {r.total}
          <span className="font-display text-2xl font-bold text-foreground">
            {total}
            <span className="text-base text-muted-foreground">/{item.data.points}</span>
          </span>
        </p>
        <label className="mt-3 block text-sm">
          {r.feedback}
          <textarea
            value={feedback}
            onChange={(event) => setFeedback(event.target.value)}
            rows={5}
            className="mt-1 w-full rounded-xl border border-input bg-background p-3 text-sm"
          />
        </label>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Button
            disabled={busy !== null || criteria.every((value) => value === null)}
            onClick={() => void finish("graded")}
          >
            {busy === "graded" ? <Loader2 className="animate-spin" /> : <Check />}
            {r.grade}
          </Button>
          <Button
            variant="outline"
            disabled={busy !== null || !feedback.trim()}
            onClick={() => void finish("returned")}
            className={cn(busy === "returned" && "opacity-80")}
          >
            {busy === "returned" ? <Loader2 className="animate-spin" /> : <Undo2 />}
            {r.returnWork}
          </Button>
        </div>
      </Panel>
    </>
  );
}
