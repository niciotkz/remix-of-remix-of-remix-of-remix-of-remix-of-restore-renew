// The editor students write their work in. Besides the text it keeps the writing record: how much
// was typed and pasted, active minutes and how the text grew — counters only, never keystrokes.
import { ClipboardPaste } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { WritingProcess } from "@/lms/campus";

const IDLE_MS = 60_000;
const BIG_PASTE = 300;

export const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

export function WritingEditor({
  value,
  onChange,
  process,
  onProcess,
  disabled,
}: {
  value: string;
  onChange: (value: string) => void;
  process: WritingProcess;
  onProcess: (process: WritingProcess) => void;
  disabled?: boolean;
}) {
  const { lms } = useI18n();
  const w = lms.campus.work;
  const last = useRef<number | null>(null);
  const pasting = useRef(0);
  const started = useRef(false);
  const latest = useRef(process);
  latest.current = process;
  const [warning, setWarning] = useState(false);

  // A new visit to the editor counts as a new writing session once the student starts typing.
  useEffect(() => {
    started.current = false;
  }, []);

  function record(nextValue: string) {
    const now = Date.now();
    const previous = latest.current;
    const delta = nextValue.length - value.length;
    const gap = last.current === null ? 0 : now - last.current;
    const activeMs = previous.activeMs + (gap > 0 && gap < IDLE_MS ? gap : 0);
    last.current = now;
    const sessions = previous.sessions + (started.current ? 0 : 1);
    started.current = true;
    const pastedNow = pasting.current;
    pasting.current = 0;
    const typed = previous.typed + (pastedNow === 0 && delta > 0 ? delta : 0);
    const lastPoint = previous.timeline[previous.timeline.length - 1];
    const seconds = Math.round(activeMs / 1000);
    let timeline = previous.timeline;
    if (!lastPoint || seconds - lastPoint.t >= 30 || pastedNow > 0) {
      timeline = [...previous.timeline, { t: seconds, len: nextValue.length }];
      // Keep the record small: thin out the older half when it grows long.
      if (timeline.length > 380)
        timeline = timeline.filter((_, index) => index % 2 === 0 || index > timeline.length - 60);
    }
    // The paste handler and this one run in the same event, before the parent re-renders.
    const next = { ...previous, typed, activeMs, sessions, timeline };
    latest.current = next;
    onProcess(next);
  }

  return (
    <div className="space-y-2">
      <textarea
        value={value}
        disabled={disabled}
        placeholder={w.placeholder}
        onPaste={(event) => {
          const chars = event.clipboardData.getData("text").length;
          if (chars === 0) return;
          pasting.current = chars;
          const previous = latest.current;
          const next = {
            ...previous,
            pasted: previous.pasted + chars,
            pastes: [...previous.pastes, { at: Math.round(previous.activeMs / 1000), chars }].slice(
              -300,
            ),
          };
          latest.current = next;
          onProcess(next);
          setWarning(chars >= BIG_PASTE);
        }}
        onChange={(event) => {
          record(event.target.value);
          onChange(event.target.value);
        }}
        rows={16}
        className={cn(
          "w-full resize-y rounded-2xl border border-input bg-background p-4 text-[15px] leading-relaxed outline-none transition-colors focus:border-primary",
          disabled && "opacity-70",
        )}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>{w.words(wordCount(value))}</span>
        <span>{w.processNote}</span>
      </div>
      {warning && (
        <p className="flex items-start gap-2 rounded-xl border border-chart-4/40 bg-chart-4/10 px-3 py-2 text-xs text-foreground">
          <ClipboardPaste className="mt-0.5 size-3.5 shrink-0 text-chart-4" />
          {w.pasteWarning}
        </p>
      )}
    </div>
  );
}
