// How a piece of work came to be, shown the same way to the teacher and to its author: matched
// passages, the writing record and the AI-use statement.
import { AlertTriangle, CheckCircle2, FileSearch, Keyboard, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

import { AiLevelBadge } from "@/components/lms/campus-ui";
import { Avatar } from "@/components/lms/ui";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Disclosure, WritingProcess } from "@/lms/campus";
import type { ProcessSummary, Span } from "@/lms/integrity";

export type SimilarityMatchView = {
  source: string;
  kind: string;
  title: string;
  owner: string | null;
  share: number;
  snippet: string;
  theirSnippet: string;
};

export type SimilarityReportView = {
  score: number;
  words: number;
  spans: Span[];
  matches: SimilarityMatchView[];
};

const percent = (value: number) => `${Math.round(value * 100)}%`;

export function HighlightedText({ text, spans }: { text: string; spans: readonly Span[] }) {
  const parts: ReactNode[] = [];
  let last = 0;
  spans.forEach((span, index) => {
    if (span.start > last) parts.push(text.slice(last, span.start));
    parts.push(
      <mark key={index} className="rounded bg-chart-4/35 px-0.5 text-foreground">
        {text.slice(span.start, span.end)}
      </mark>,
    );
    last = span.end;
  });
  if (last < text.length) parts.push(text.slice(last));
  return (
    <div className="whitespace-pre-wrap text-[15px] leading-relaxed text-foreground/90">
      {parts}
    </div>
  );
}

export function similarityTone(score: number | null) {
  if (score === null) return "text-muted-foreground";
  if (score >= 0.25) return "text-destructive";
  if (score >= 0.1) return "text-chart-4";
  return "text-success";
}

export function SimilarityPanel({
  report,
  action,
}: {
  report: SimilarityReportView | null;
  action?: ReactNode;
}) {
  const { lms } = useI18n();
  const t = lms.campus.integrity;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex size-16 shrink-0 items-center justify-center rounded-2xl bg-muted">
          <FileSearch className={cn("size-7", similarityTone(report?.score ?? null))} />
        </div>
        <div className="min-w-40 flex-1">
          <p className="text-sm text-muted-foreground">{t.similarity}</p>
          <p
            className={cn("font-display text-3xl font-bold", similarityTone(report?.score ?? null))}
          >
            {report ? percent(report.score) : "—"}
          </p>
          <p className="text-xs text-muted-foreground">
            {report ? t.similarityHint : t.notChecked}
          </p>
        </div>
        {action}
      </div>
      {report && report.matches.length === 0 && (
        <p className="flex items-center gap-2 rounded-xl bg-success/10 px-3 py-2 text-sm text-success">
          <CheckCircle2 className="size-4" />
          {t.noMatches}
        </p>
      )}
      {report && report.matches.length > 0 && (
        <ul className="space-y-3">
          {report.matches.map((match) => (
            <li key={match.source} className="rounded-xl border border-border p-3">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                  {t.kinds[match.kind] ?? match.kind}
                </span>
                <span className="min-w-0 flex-1 truncate font-medium text-foreground">
                  {match.title}
                </span>
                {match.owner && (
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Avatar name={match.owner} hue={210} size={20} />
                    {match.owner}
                  </span>
                )}
                <span className={cn("font-mono text-sm font-bold", similarityTone(match.share))}>
                  {percent(match.share)}
                </span>
              </div>
              <div className="mt-2 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                <div className="rounded-lg bg-chart-4/10 p-2">
                  <p className="mb-1 font-medium text-muted-foreground">{t.yourText}</p>
                  <p className="text-foreground/90">«{match.snippet}»</p>
                </div>
                <div className="rounded-lg bg-muted p-2">
                  <p className="mb-1 font-medium text-muted-foreground">{t.theirText}</p>
                  <p className="text-foreground/90">«{match.theirSnippet}»</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Sparkline({ points }: { points: readonly { t: number; len: number }[] }) {
  if (points.length < 2) return null;
  const width = 280;
  const height = 64;
  const maxT = Math.max(1, ...points.map((point) => point.t));
  const maxLen = Math.max(1, ...points.map((point) => point.len));
  const coords = points.map(
    (point) =>
      `${Math.round((point.t / maxT) * width * 10) / 10},${Math.round((height - (point.len / maxLen) * (height - 6) - 3) * 10) / 10}`,
  );
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-16 w-full"
      preserveAspectRatio="none"
      aria-hidden
    >
      <polyline
        points={coords.join(" ")}
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ProcessPanel({
  process,
  summary,
}: {
  process: WritingProcess;
  summary: ProcessSummary;
}) {
  const { lms } = useI18n();
  const t = lms.campus.integrity;
  const total = process.typed + process.pasted;
  return (
    <div className="space-y-3">
      <div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Keyboard className="size-3.5" />
            {t.typed} {total ? percent(process.typed / total) : "—"}
          </span>
          <span>
            {t.pasted} {total ? percent(process.pasted / total) : "—"}
          </span>
        </div>
        <div className="mt-1.5 flex h-2.5 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full bg-primary"
            style={{ width: total ? percent(process.typed / total) : "0%" }}
          />
          <div
            className="h-full bg-chart-4"
            style={{ width: total ? percent(process.pasted / total) : "0%" }}
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span>{t.pastes(summary.pasteCount)}</span>
        {summary.largestPaste > 0 && <span>{t.largest(summary.largestPaste)}</span>}
        <span>{t.minutes(summary.activeMinutes)}</span>
        <span>{t.sessions(process.sessions)}</span>
      </div>
      {process.timeline.length > 1 && (
        <div>
          <p className="text-xs text-muted-foreground">{t.timeline}</p>
          <Sparkline points={process.timeline} />
        </div>
      )}
      {summary.signals.length === 0 ? (
        <p className="flex items-center gap-2 text-sm text-success">
          <ShieldCheck className="size-4" />
          {t.noSignals}
        </p>
      ) : (
        <div className="space-y-1.5">
          {summary.signals.map((signal) => (
            <p
              key={signal}
              className="flex items-center gap-2 rounded-lg bg-chart-4/10 px-3 py-1.5 text-sm text-foreground"
            >
              <AlertTriangle className="size-4 shrink-0 text-chart-4" />
              {t.signals[signal] ?? signal}
            </p>
          ))}
          <p className="text-xs text-muted-foreground">{t.signalsNote}</p>
        </div>
      )}
    </div>
  );
}

export function DisclosurePanel({
  disclosure,
  allowed,
}: {
  disclosure: Disclosure | null;
  allowed: number;
}) {
  const { lms } = useI18n();
  const t = lms.campus.integrity;
  if (!disclosure) return <p className="text-sm text-muted-foreground">—</p>;
  const over = disclosure.level > allowed;
  return (
    <div className="space-y-2 text-sm">
      <div className="flex flex-wrap items-center gap-2">
        <AiLevelBadge level={disclosure.level} />
        {disclosure.tools && <span className="text-muted-foreground">{disclosure.tools}</span>}
      </div>
      {disclosure.how && <p className="text-foreground/90">{disclosure.how}</p>}
      {over && (
        <p className="flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-1.5 text-destructive">
          <AlertTriangle className="size-4 shrink-0" />
          {t.overPolicy(disclosure.level, allowed)}
        </p>
      )}
    </div>
  );
}
