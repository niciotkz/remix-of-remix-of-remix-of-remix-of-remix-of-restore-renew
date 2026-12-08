import { Check, Loader2, RotateCcw, X } from "lucide-react";
import { useState } from "react";

import { CopyButton } from "@/components/copy-button";
import { Button } from "@/components/ui/button";
import type { QuizItem, StudioStep } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Answers = Record<string, string>;

// A field is stored as "step.field", so the same name can repeat in another step.
export const answerId = (step: number, fieldId: string) => `${step}.${fieldId}`;

// How the running case did the step.
export function CaseExample({ rows }: { rows: StudioStep["example"] }) {
  return (
    <dl className="space-y-2.5 rounded-xl border border-primary/25 bg-secondary/60 p-4 text-sm sm:p-5 sm:text-base">
      {rows.map(([label, text]) => (
        <div key={label} className="grid gap-x-4 gap-y-0.5 sm:grid-cols-[11rem_minmax(0,1fr)]">
          <dt className="font-semibold text-primary">{label}</dt>
          <dd className="text-foreground">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

// One question right after the theory. Nothing is recorded: recalling is the point.
export function QuickCheck({ item }: { item: QuizItem }) {
  const { t } = useI18n();
  const f = t.lesson.flow;
  const [chosen, setChosen] = useState<number | null>(null);
  const answered = chosen !== null;
  const right = chosen === item.correct;

  return (
    <div className="rounded-xl border border-border bg-background p-4 sm:p-5">
      <p className="font-display text-base font-semibold text-foreground">{item.q}</p>
      <div className="mt-3 flex flex-col gap-2">
        {item.options.map((option, i) => {
          const isCorrect = i === item.correct;
          const isChosen = chosen === i;
          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => setChosen(i)}
              className={cn(
                "press flex min-h-11 items-center gap-2.5 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors duration-150 sm:text-base",
                !answered && "border-border bg-card hover:bg-secondary",
                answered && isCorrect && "border-success bg-success/10 text-success",
                answered &&
                  isChosen &&
                  !isCorrect &&
                  "border-destructive bg-destructive/10 text-destructive",
                answered && !isCorrect && !isChosen && "border-border bg-card opacity-60",
              )}
            >
              {answered && isCorrect ? (
                <Check className="size-4 shrink-0" />
              ) : answered && isChosen ? (
                <X className="size-4 shrink-0" />
              ) : (
                <span className="size-4 shrink-0 rounded-full border border-border" />
              )}
              <span>{option}</span>
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
          <p
            className={cn(
              "min-w-0 flex-1 basis-64 rounded-lg px-3 py-2 text-sm",
              right ? "bg-success/10 text-success" : "bg-secondary text-secondary-foreground",
            )}
          >
            <span className="font-semibold">{right ? f.checkRight : f.checkWrong}</span> {item.why}
          </p>
          {!right && (
            <Button variant="outline" size="sm" onClick={() => setChosen(null)}>
              <RotateCcw />
              {f.checkRetry}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

// The same step for the student's own project. Answers save as they are typed.
export function WorkFields({
  step,
  fields,
  answers,
  saving,
  onSave,
}: {
  step: number;
  fields: StudioStep["fields"];
  // Null until the saved answers arrive.
  answers: Answers | null;
  saving: boolean;
  onSave: (id: string, body: string) => void;
}) {
  const { t } = useI18n();
  const f = t.lesson.flow;
  const filled = fields.filter((field) => answers?.[answerId(step, field.id)]?.trim()).length;

  return (
    <section className="rounded-xl border-2 border-dashed border-primary/40 bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className="text-sm text-muted-foreground">{f.workHint}</p>
        <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          {saving ? (
            <>
              <Loader2 className="size-3.5 animate-spin" />
              {f.saving}
            </>
          ) : (
            <>
              <Check className="size-3.5 text-success" />
              {f.saved}
            </>
          )}
          <span aria-hidden>·</span>
          {f.filled(filled, fields.length)}
        </p>
      </div>
      <div className="mt-4 space-y-4">
        {fields.map((field) => {
          const id = answerId(step, field.id);
          return (
            <label key={id} className="block">
              <span className="block text-sm font-semibold text-foreground">{field.label}</span>
              <span className="mt-0.5 block text-xs text-muted-foreground">{field.hint}</span>
              <textarea
                value={answers?.[id] ?? ""}
                disabled={answers === null}
                onChange={(event) => onSave(id, event.target.value)}
                rows={4}
                maxLength={6000}
                className="mt-2 w-full rounded-xl border border-input bg-background p-3 text-sm text-foreground outline-none focus:border-primary sm:text-base"
              />
            </label>
          );
        })}
      </div>
    </section>
  );
}

// Everything the student wrote in the lesson, in the order of the steps: the draft of their work.
export function WorkSummary({ steps, answers }: { steps: StudioStep[]; answers: Answers | null }) {
  const { t } = useI18n();
  const f = t.lesson.flow;
  const rows = steps.flatMap((studio, i) =>
    studio.fields.flatMap((field) => {
      const body = answers?.[answerId(i + 1, field.id)]?.trim();
      return body ? [{ id: answerId(i + 1, field.id), label: field.label, body }] : [];
    }),
  );
  return (
    <section className="rounded-xl border border-border bg-background p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-base font-semibold text-foreground">{f.myWork}</h3>
        {rows.length > 0 && (
          <CopyButton text={rows.map((row) => `${row.label}\n${row.body}`).join("\n\n")} />
        )}
      </div>
      {rows.length === 0 ? (
        <p className="mt-2 text-sm text-muted-foreground">{f.myWorkEmpty}</p>
      ) : (
        <dl className="mt-3 space-y-3 text-sm sm:text-base">
          {rows.map((row) => (
            <div key={row.id}>
              <dt className="font-semibold text-primary">{row.label}</dt>
              <dd className="mt-0.5 whitespace-pre-wrap text-foreground">{row.body}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
