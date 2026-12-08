// Editing one course item: a lesson in Markdown, a link, or an assignment with its rubric, period,
// weight and AI policy.
import { Eye, Loader2, Pencil, Plus, X } from "lucide-react";
import { useState } from "react";

import { Markdown } from "@/components/lms/markdown";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  aiLevels,
  defaultAssignment,
  periods,
  type AiLevel,
  type AssignmentData,
  type ItemKind,
} from "@/lms/campus";
import { useAction } from "@/lms/client";
import { fromLocalParts, toLocalParts } from "@/lms/format";
import { rpc } from "@/lms/rpc";

export type EditableItem = {
  id?: string;
  moduleId: string;
  kind: ItemKind;
  title: string;
  body: string;
  published: boolean;
  url: string;
  assignment: AssignmentData | null;
};

const field = "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm";

export function ItemEditor({
  courseId,
  modules,
  item,
  onClose,
  onSaved,
}: {
  courseId: string;
  modules: { id: string; title: string }[];
  item: EditableItem;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { lms } = useI18n();
  const c = lms.campus;
  const t = c.teachCourse;
  const run = useAction();
  const [draft, setDraft] = useState(item);
  const [assignment, setAssignment] = useState<AssignmentData>(
    item.assignment ?? defaultAssignment,
  );
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const due = assignment.dueAt ? toLocalParts(assignment.dueAt) : { day: "", time: "18:00" };

  async function save() {
    setBusy(true);
    const saved = await run(
      () =>
        rpc("campus.saveItem", {
          ...(draft.id ? { id: draft.id } : {}),
          courseId,
          moduleId: draft.moduleId,
          kind: draft.kind,
          title: draft.title,
          body: draft.body,
          published: draft.published,
          ...(draft.kind === "assignment"
            ? {
                assignment: {
                  ...assignment,
                  rubric: assignment.rubric.filter((row) => row.criterion.trim()),
                },
              }
            : {}),
          ...(draft.kind === "link" && draft.url ? { url: draft.url } : {}),
        }),
      t.saved,
    );
    setBusy(false);
    if (saved) onSaved();
  }

  const rubricTotal = assignment.rubric.reduce((sum, row) => sum + (Number(row.points) || 0), 0);

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto">
        <DialogTitle className="font-display">{draft.id ? t.editItem : t.newItem}</DialogTitle>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-[10rem_1fr]">
          <label className="text-sm">
            {t.kind}
            <select
              value={draft.kind}
              onChange={(event) => setDraft({ ...draft, kind: event.target.value as ItemKind })}
              className={`mt-1 ${field}`}
            >
              {(["lesson", "assignment", "link"] as const).map((kind) => (
                <option key={kind} value={kind}>
                  {c.course.kinds[kind]}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            {t.titleField}
            <input
              value={draft.title}
              onChange={(event) => setDraft({ ...draft, title: event.target.value })}
              className={`mt-1 ${field}`}
            />
          </label>
          <label className="text-sm md:col-span-2">
            {lms.campus.course.contents}
            <select
              value={draft.moduleId}
              onChange={(event) => setDraft({ ...draft, moduleId: event.target.value })}
              className={`mt-1 ${field}`}
            >
              {modules.map((module) => (
                <option key={module.id} value={module.id}>
                  {module.title}
                </option>
              ))}
            </select>
          </label>
        </div>

        {draft.kind === "link" && (
          <label className="text-sm">
            {t.url}
            <input
              value={draft.url}
              onChange={(event) => setDraft({ ...draft, url: event.target.value })}
              placeholder="https://"
              className={`mt-1 ${field}`}
            />
          </label>
        )}

        <div>
          <div className="mb-1 flex items-center justify-between text-sm">
            <span>{t.body}</span>
            <button
              type="button"
              onClick={() => setPreview(!preview)}
              className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              {preview ? <Pencil className="size-3.5" /> : <Eye className="size-3.5" />}
              {preview ? t.editItem : lms.campus.documents.preview}
            </button>
          </div>
          {preview ? (
            <div className="min-h-40 rounded-xl border border-border p-4">
              <Markdown text={draft.body} />
            </div>
          ) : (
            <textarea
              value={draft.body}
              onChange={(event) => setDraft({ ...draft, body: event.target.value })}
              rows={10}
              className="w-full rounded-xl border border-input bg-background p-3 font-mono text-sm"
            />
          )}
        </div>

        {draft.kind === "assignment" && (
          <div className="space-y-4 rounded-2xl border border-primary/20 bg-primary/5 p-4">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <label className="text-sm">
                {t.points}
                <input
                  type="number"
                  min={1}
                  value={assignment.points}
                  onChange={(event) =>
                    setAssignment({ ...assignment, points: Number(event.target.value) })
                  }
                  className={`mt-1 ${field}`}
                />
              </label>
              <label className="text-sm">
                {t.period}
                <select
                  value={assignment.period}
                  onChange={(event) =>
                    setAssignment({
                      ...assignment,
                      period: event.target.value as AssignmentData["period"],
                    })
                  }
                  className={`mt-1 ${field}`}
                >
                  {periods.map((period) => (
                    <option key={period} value={period}>
                      {c.periods[period]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm">
                {t.weight}
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={assignment.weight}
                  onChange={(event) =>
                    setAssignment({ ...assignment, weight: Number(event.target.value) })
                  }
                  className={`mt-1 ${field}`}
                />
              </label>
              <label className="text-sm">
                {t.dueAt}
                <input
                  type="date"
                  value={due.day}
                  onChange={(event) =>
                    setAssignment({
                      ...assignment,
                      dueAt: event.target.value
                        ? fromLocalParts(event.target.value, due.time || "18:00")
                        : null,
                    })
                  }
                  className={`mt-1 ${field}`}
                />
              </label>
            </div>
            <div>
              <p className="text-sm">{c.ai.level(assignment.aiLevel)}</p>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-5">
                {aiLevels.map((value: AiLevel) => (
                  <button
                    key={value}
                    type="button"
                    title={c.ai.levels[value]?.text}
                    onClick={() => setAssignment({ ...assignment, aiLevel: value })}
                    className={cn(
                      "rounded-xl border px-2 py-2 text-left text-xs transition-colors",
                      assignment.aiLevel === value
                        ? "border-primary bg-background text-foreground"
                        : "border-border bg-background/60 text-muted-foreground hover:border-primary/40",
                    )}
                  >
                    <span className="block font-mono font-bold">{value}</span>
                    {c.ai.levels[value]?.short}
                  </button>
                ))}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {c.ai.levels[assignment.aiLevel]?.text}
              </p>
            </div>
            <label className="block text-sm">
              {t.deliverable}
              <input
                value={assignment.deliverable}
                onChange={(event) =>
                  setAssignment({ ...assignment, deliverable: event.target.value })
                }
                className={`mt-1 ${field}`}
              />
            </label>
            <div className="space-y-2">
              <p className="flex items-center justify-between text-sm">
                {t.rubric}
                <span
                  className={cn(
                    "font-mono text-xs",
                    rubricTotal !== assignment.points && assignment.rubric.length > 0
                      ? "text-destructive"
                      : "text-muted-foreground",
                  )}
                >
                  {rubricTotal}/{assignment.points}
                </span>
              </p>
              {assignment.rubric.map((row, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    value={row.criterion}
                    onChange={(event) =>
                      setAssignment({
                        ...assignment,
                        rubric: assignment.rubric.map((item, i) =>
                          i === index ? { ...item, criterion: event.target.value } : item,
                        ),
                      })
                    }
                    placeholder={t.criterion}
                    className={`${field} flex-1`}
                  />
                  <input
                    type="number"
                    min={0}
                    value={row.points}
                    onChange={(event) =>
                      setAssignment({
                        ...assignment,
                        rubric: assignment.rubric.map((item, i) =>
                          i === index ? { ...item, points: Number(event.target.value) } : item,
                        ),
                      })
                    }
                    className={`${field} w-24`}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                      setAssignment({
                        ...assignment,
                        rubric: assignment.rubric.filter((_, i) => i !== index),
                      })
                    }
                  >
                    <X />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setAssignment({
                    ...assignment,
                    rubric: [...assignment.rubric, { criterion: "", points: 5 }],
                  })
                }
              >
                <Plus />
                {t.addCriterion}
              </Button>
            </div>
          </div>
        )}

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={draft.published}
            onChange={(event) => setDraft({ ...draft, published: event.target.checked })}
            className="size-4 accent-[var(--primary)]"
          />
          {t.published}
        </label>
        <div className="flex gap-2">
          <Button disabled={busy || !draft.title.trim()} onClick={() => void save()}>
            {busy && <Loader2 className="animate-spin" />}
            {t.save}
          </Button>
          <Button variant="ghost" onClick={onClose}>
            {lms.actions.cancel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
