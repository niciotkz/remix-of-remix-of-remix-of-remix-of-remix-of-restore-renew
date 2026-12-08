import { memo, useEffect, useMemo, useRef, useState, type CSSProperties, type Dispatch, type ReactNode } from "react";
import { clsx } from "clsx";
import { Coins, Cpu, Dices, Pause, Play, Repeat, SkipBack, SkipForward, Square, StepBack, StepForward, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useI18n } from "@/lib/i18n";
import {
  attentionWeights,
  candidatesFromShares,
  contextView,
  distribution,
  embedding,
  hasNextMoment,
  isGenerating,
  isSpecialToken,
  pickIndex,
  requestCost,
  speeds,
  STOP_TOKEN,
  tokenId,
  tokenize,
  windowSizes,
  type Candidate,
  type Frame,
  type SimAction,
  type SimState,
  type TokenSource,
  type WindowSize,
} from "@/lib/llm-sim";
import type { UiStrings } from "@/lib/ui-strings";
import { cn } from "@/lib/utils";

// The panel updates several times per token, so each stage is memoized and redraws only when its
// own data changes: without this it dropped to a few frames per second on a slow laptop.

type HoodStrings = UiStrings["simulator"]["hood"];
type SimDispatch = Dispatch<SimAction>;

const NO_WEIGHTS: ReadonlyMap<string, number> = new Map();
const NO_TOKENS: readonly string[] = [];

// English writes a decimal point, the other site languages a decimal comma.
type DecimalMark = Pick<HoodStrings, "decimalMark">;

const formatDecimal = (value: number, digits: number, h: DecimalMark) => value.toFixed(digits).replace(".", h.decimalMark);

function formatPercent(probability: number, h: DecimalMark) {
  if (probability <= 0) return "0%";
  if (probability < 0.001) return `<${formatDecimal(0.1, 1, h)}%`;
  return `${formatDecimal(probability * 100, 1, h)}%`;
}

const showToken = (token: string) => token.replaceAll("\n", "↵");
const quoted = (token: string) => (isSpecialToken(token) ? token : `«${showToken(token).trim()}»`);

// The dot makes the leading space visible: it is part of the token.
function TokenText({ token }: { token: string }) {
  const shown = showToken(token);
  if (!shown.startsWith(" ")) return <>{shown}</>;
  return (
    <>
      <span className="opacity-40">·</span>
      {shown.slice(1)}
    </>
  );
}

const glow = (strength: number): CSSProperties | undefined =>
  strength < 0.2
    ? undefined
    : {
        boxShadow: `0 0 0 1px color-mix(in oklab, var(--chart-4) ${Math.round(strength * 100)}%, transparent), 0 0 ${Math.round(strength * 10)}px color-mix(in oklab, var(--chart-4) ${Math.round(strength * 70)}%, transparent)`,
      };

// Rounds numbers written into inline styles: the server and the browser can differ in the last
// floating-point digits, which React reports as a hydration mismatch.
const css = (value: number) => Math.round(value * 10_000) / 10_000;

const tokenTones = ["bg-chart-1/20", "bg-chart-2/20", "bg-chart-5/20", "bg-chart-3/15"];
const segmentTones = ["bg-primary/70", "bg-primary/50", "bg-primary/40", "bg-primary/30", "bg-primary/20", "bg-foreground/10"];
const sourceColors: Record<TokenSource, string> = {
  system: "bg-chart-5",
  history: "bg-primary/40",
  user: "bg-chart-2",
  reply: "bg-primary",
};

function Stage({
  num,
  title,
  hint,
  active,
  aside,
  children,
}: {
  num: number;
  title: string;
  hint: string;
  active: boolean;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card/70 p-3 [contain:content]",
        active && "border-primary/70 bg-primary/10 shadow-[0_0_18px_-6px_var(--primary)]",
      )}
    >
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "flex size-5 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] font-semibold",
            active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground",
          )}
        >
          {num}
        </span>
        <h5 className="min-w-0 font-display text-[13px] font-semibold leading-tight text-foreground">{title}</h5>
        {aside && <div className="ml-auto shrink-0">{aside}</div>}
      </div>
      <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{hint}</p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function MiniToken({ token, className }: { token: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block max-w-full truncate whitespace-pre rounded bg-foreground/10 px-1 py-px font-mono text-[11px] text-foreground",
        className,
      )}
    >
      <TokenText token={token} />
    </span>
  );
}

type ChipToken = { key: string; text: string; dim?: boolean; draft?: boolean };

const TokenChips = memo(function TokenChips({
  tokens,
  inspected,
  weights,
  onInspect,
}: {
  tokens: readonly ChipToken[];
  inspected: string;
  weights: ReadonlyMap<string, number>;
  onInspect: (token: string) => void;
}) {
  const box = useRef<HTMLDivElement>(null);

  // Only this box scrolls: the page must stay where the student left it.
  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [tokens.length]);

  return (
    <div ref={box} className="flex max-h-28 flex-wrap content-start gap-1 overflow-y-auto pr-0.5 pt-px">
      {tokens.map((token, i) => (
        <button
          key={token.key}
          type="button"
          onClick={() => onInspect(token.text)}
          style={glow(weights.get(token.key) ?? 0)}
          className={clsx(
            "inline-flex flex-col items-center rounded px-1 pb-0.5 pt-px leading-tight motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-90",
            isSpecialToken(token.text) ? "border border-primary/40" : tokenTones[i % tokenTones.length],
            token.draft && "border border-dashed border-chart-2/70",
            token.dim && "opacity-35",
            token.text === inspected && "ring-1 ring-primary",
          )}
        >
          <span className="whitespace-pre font-mono text-[11px] text-foreground">
            <TokenText token={token.text} />
          </span>
          <span className="font-mono text-[8px] text-muted-foreground">{tokenId(token.text)}</span>
        </button>
      ))}
    </div>
  );
});

const TokensStage = memo(function TokensStage({
  h,
  active,
  badge,
  chips,
  text,
  inspected,
  weights,
  onInspect,
}: {
  h: HoodStrings;
  active: boolean;
  badge: string | null;
  chips: readonly ChipToken[];
  text: string;
  inspected: string;
  weights: ReadonlyMap<string, number>;
  onInspect: (token: string) => void;
}) {
  const count = chips.filter((chip) => !isSpecialToken(chip.text)).length;
  return (
    <Stage
      num={1}
      title={h.tokens.title}
      hint={h.tokens.hint}
      active={active}
      aside={badge && <span className="rounded bg-foreground/10 px-1.5 py-0.5 text-[10px] text-muted-foreground">{badge}</span>}
    >
      <TokenChips tokens={chips} inspected={inspected} weights={weights} onInspect={onInspect} />
      {count > 0 && (
        <p className="mt-1.5 font-mono text-[10px] text-muted-foreground">
          {h.tokens.stats(text.length, count, formatDecimal(text.length / count, 1, h))}
        </p>
      )}
    </Stage>
  );
});

const sizeColumns: Record<WindowSize, number> = { 64: 8, 128: 16, 256: 32 };

type WindowCell = { text: string; source: TokenSource; weight: number };

const WindowGrid = memo(function WindowGrid({
  size,
  cells,
  draft,
}: {
  size: WindowSize;
  cells: readonly WindowCell[];
  draft: readonly string[];
}) {
  return (
    <div className="grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${sizeColumns[size]}, minmax(0, 1fr))` }}>
      {Array.from({ length: size }, (_, i) => {
        const cell = cells[i];
        const draftToken = draft[i - cells.length];
        return (
          <span
            key={i}
            title={cell ? showToken(cell.text) : draftToken ? showToken(draftToken) : undefined}
            style={cell && cell.weight > 0.35 ? { boxShadow: `0 0 ${Math.round(cell.weight * 7)}px var(--chart-4)` } : undefined}
            className={clsx(
              "h-2 rounded-[2px]",
              cell ? sourceColors[cell.source] : draftToken ? "bg-chart-2/30 ring-1 ring-inset ring-chart-2/60" : "bg-foreground/[0.07]",
            )}
          />
        );
      })}
    </div>
  );
});

const WindowStage = memo(function WindowStage({
  h,
  active,
  size,
  cells,
  draft,
  counts,
  outside,
  locked,
  dispatch,
}: {
  h: HoodStrings;
  active: boolean;
  size: WindowSize;
  cells: readonly WindowCell[];
  draft: readonly string[];
  counts: Record<TokenSource, number>;
  outside: number;
  locked: boolean;
  dispatch: SimDispatch;
}) {
  const legend: { key: TokenSource; label: string }[] = [
    { key: "system", label: h.window.legend.system },
    { key: "history", label: h.window.legend.history },
    { key: "user", label: h.window.legend.user },
    { key: "reply", label: h.window.legend.reply },
  ];

  return (
    <Stage
      num={2}
      title={h.window.title}
      hint={h.window.hint}
      active={active}
      aside={
        <span className="font-mono text-xs font-semibold text-primary">
          {cells.length} / {size}
        </span>
      }
    >
      <WindowGrid size={size} cells={cells} draft={draft} />
      <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1">
        {legend.map((item) => (
          <span key={item.key} className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <span className={cn("size-2 rounded-[2px]", sourceColors[item.key])} />
            {item.label} <span className="font-mono text-foreground/80">{counts[item.key]}</span>
          </span>
        ))}
        {draft.length > 0 && (
          <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <span className="size-2 rounded-[2px] bg-chart-2/30 ring-1 ring-inset ring-chart-2/60" />
            {h.window.legend.draft} <span className="font-mono text-foreground/80">{draft.length}</span>
          </span>
        )}
        {outside > 0 && <span className="text-[10px] font-medium text-chart-4">{h.window.outside(outside)}</span>}
      </div>
      <div className="mt-2 flex items-start gap-2">
        <div role="group" aria-label={h.window.sizeLabel} className="flex shrink-0 rounded-md border border-border p-0.5">
          {windowSizes.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={size === option}
              disabled={locked}
              onClick={() => dispatch({ type: "windowSize", value: option })}
              className={cn(
                "rounded px-1.5 py-0.5 font-mono text-[10px] font-medium transition-colors disabled:opacity-50",
                size === option ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {option}
            </button>
          ))}
        </div>
        <p className="min-w-0 text-[10px] leading-snug text-muted-foreground">{h.window.real}</p>
      </div>
    </Stage>
  );
});

const EmbeddingStage = memo(function EmbeddingStage({ h, active, token }: { h: HoodStrings; active: boolean; token: string }) {
  const vector = useMemo(() => embedding(token), [token]);
  return (
    <Stage num={3} title={h.embedding.title} hint={h.embedding.hint} active={active}>
      <div className="flex min-w-0 items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
        <MiniToken token={token} className="shrink" />
        <span>→</span>
        <span className="shrink-0">ID {tokenId(token)}</span>
        <span>→</span>
        <span className="truncate">[{vector.slice(0, 3).map((value) => formatDecimal(value, 2, h)).join("; ")}; …]</span>
      </div>
      <div className="mt-1.5 grid grid-cols-[repeat(16,minmax(0,1fr))] gap-px overflow-hidden rounded">
        {vector.map((value, i) => (
          <span
            key={i}
            title={formatDecimal(value, 2, h)}
            className="h-3"
            style={{
              backgroundColor: `color-mix(in oklab, var(${value < 0 ? "--chart-4" : "--primary"}) ${Math.round(Math.abs(value) * 90) + 8}%, transparent)`,
            }}
          />
        ))}
      </div>
      <p className="mt-1 text-[10px] text-muted-foreground">{h.embedding.shown}</p>
    </Stage>
  );
});

const AttentionStage = memo(function AttentionStage({
  h,
  active,
  running,
  leaders,
}: {
  h: HoodStrings;
  active: boolean;
  running: boolean;
  leaders: readonly { text: string; share: number }[];
}) {
  return (
    <Stage
      num={4}
      title={h.attention.title}
      hint={h.attention.hint}
      active={active}
      aside={
        <span className="flex items-end gap-0.5" aria-hidden>
          {Array.from({ length: 6 }, (_, i) => (
            <span
              key={i}
              style={{ animationDelay: `${i * 120}ms`, height: `${6 + (i % 3) * 3}px` }}
              className={cn("w-1 rounded-sm", running ? "bg-chart-4 motion-safe:animate-pulse" : "bg-foreground/20")}
            />
          ))}
        </span>
      }
    >
      <p className="text-[10px] text-muted-foreground">{h.attention.top}</p>
      <div className="mt-1 space-y-1">
        {leaders.map((leader, i) => (
          <div key={i} className="grid grid-cols-[5rem_1fr_2.5rem] items-center gap-2">
            <MiniToken token={leader.text} />
            <span className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
              <span
                className="block h-full origin-left rounded-full bg-chart-4 motion-safe:transition-transform motion-safe:duration-150"
                style={{ transform: `scaleX(${css(leader.share)})` }}
              />
            </span>
            <span className="text-right font-mono text-[10px] text-muted-foreground">{Math.round(leader.share * 100)}%</span>
          </div>
        ))}
      </div>
    </Stage>
  );
});

const TemperatureControl = memo(function TemperatureControl({
  h,
  temperature,
  dispatch,
}: {
  h: HoodStrings;
  temperature: number;
  dispatch: SimDispatch;
}) {
  const { moods } = h.probabilities;
  const mood =
    temperature <= 0
      ? moods.zero
      : temperature <= 0.5
        ? moods.strict
        : temperature <= 1
          ? moods.balanced
          : temperature <= 1.5
            ? moods.creative
            : moods.chaos;

  return (
    <div className="rounded-lg bg-foreground/5 px-2.5 py-2">
      <div className="flex items-baseline justify-between gap-2">
        <span id="llm-temperature" className="text-[11px] font-medium text-foreground">
          {h.probabilities.temperature}
        </span>
        <span className="font-mono text-sm font-semibold text-primary">{formatDecimal(temperature, 1, h)}</span>
      </div>
      <Slider
        aria-labelledby="llm-temperature"
        className="mt-1.5"
        value={[temperature]}
        min={0}
        max={2}
        step={0.1}
        onValueChange={([value]) => dispatch({ type: "temperature", value: value ?? 0 })}
      />
      <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground">{mood}</p>
    </div>
  );
});

const ROW_GRID = "grid h-6 grid-cols-[5.25rem_1fr_2.25rem_3rem] items-center gap-2";

const ProbabilitiesStage = memo(function ProbabilitiesStage({
  h,
  active,
  pickable,
  stale,
  temperature,
  top,
  probabilities,
  restShare,
  pick,
  dispatch,
}: {
  h: HoodStrings;
  active: boolean;
  pickable: boolean;
  stale: boolean;
  temperature: number;
  top: readonly Candidate[];
  probabilities: readonly number[] | null;
  restShare: number;
  pick: number | null;
  dispatch: SimDispatch;
}) {
  return (
    <Stage num={5} title={h.probabilities.title} hint={h.probabilities.hint} active={active}>
      <TemperatureControl h={h} temperature={temperature} dispatch={dispatch} />

      <div className="mt-2 grid grid-cols-[5.25rem_1fr_2.25rem_3rem] gap-2 px-1 text-[10px] text-muted-foreground">
        <span>{h.probabilities.token}</span>
        <span />
        <span className="text-right">{h.probabilities.logit}</span>
        <span className="text-right">%</span>
      </div>
      <div className={cn("mt-0.5 transition-opacity duration-150", stale && "opacity-50")}>
        {Array.from({ length: 5 }, (_, i) => {
          const candidate = top[i];
          const share = probabilities?.[i] ?? 0;
          const picked = pick === i;
          return (
            <button
              key={i}
              type="button"
              disabled={!pickable || !candidate}
              onClick={() => dispatch({ type: "pick", index: i })}
              aria-label={candidate ? `${showToken(candidate.token).trim()}: ${formatPercent(share, h)}` : undefined}
              className={cn(ROW_GRID, "w-full rounded px-1 text-left", pickable && candidate && "cursor-pointer hover:bg-foreground/10")}
            >
              <span className="min-w-0">
                {candidate && <MiniToken token={candidate.token} className={cn(picked && "bg-chart-4 font-semibold text-background")} />}
              </span>
              <span className="h-3 overflow-hidden rounded-sm bg-foreground/[0.07]">
                <span
                  className={cn("block h-full origin-left rounded-sm motion-safe:transition-transform motion-safe:duration-150", picked ? "bg-chart-4" : "bg-primary")}
                  style={{ transform: `scaleX(${share > 0 ? css(Math.max(share, 0.005)) : 0})` }}
                />
              </span>
              <span className="text-right font-mono text-[10px] text-muted-foreground">
                {candidate ? formatDecimal(candidate.logit, 1, h) : ""}
              </span>
              <span className="text-right font-mono text-[11px] text-foreground">{candidate ? formatPercent(share, h) : ""}</span>
            </button>
          );
        })}
        <div className={cn(ROW_GRID, "px-1")}>
          <span className="truncate text-[10px] text-muted-foreground">{h.probabilities.rest}</span>
          <span className="h-3 overflow-hidden rounded-sm bg-foreground/[0.07]">
            <span
              className={cn(
                "block h-full origin-left rounded-sm motion-safe:transition-transform motion-safe:duration-150",
                pick !== null && pick >= top.length ? "bg-chart-4" : "bg-foreground/30",
              )}
              style={{ transform: `scaleX(${css(restShare)})` }}
            />
          </span>
          <span />
          <span className="text-right font-mono text-[11px] text-muted-foreground">
            {probabilities ? formatPercent(restShare, h) : ""}
          </span>
        </div>
      </div>
      <p className="mt-1.5 font-mono text-[10px] text-muted-foreground">
        P = softmax(logits / T)
        {pickable && <span className="ml-2 font-sans text-chart-4">{h.probabilities.pickHint}</span>}
      </p>
    </Stage>
  );
});

type Segment = { token: string; share: number; picked: boolean };

const SamplingStage = memo(function SamplingStage({
  h,
  active,
  segments,
  needle,
  text,
  onRoll,
}: {
  h: HoodStrings;
  active: boolean;
  segments: readonly Segment[];
  needle: number | null;
  text: string;
  onRoll: (() => void) | null;
}) {
  return (
    <Stage num={6} title={h.sampling.title} hint={h.sampling.hint} active={active}>
      <div className="relative mt-3">
        <div className="flex h-6 overflow-hidden rounded-md bg-foreground/5">
          {segments.map((segment, i) => (
            <div
              key={i}
              style={{ width: `${css(segment.share * 100)}%` }}
              className={cn(
                "flex items-center justify-center overflow-hidden whitespace-pre font-mono text-[10px]",
                segment.picked ? "bg-chart-4 font-semibold text-background" : segmentTones[i % segmentTones.length],
                segment.share > 0 && i < segments.length - 1 && "border-r border-background/70",
              )}
            >
              {segment.share > 0.14 && segment.token ? <TokenText token={segment.token} /> : null}
            </div>
          ))}
        </div>
        {needle !== null && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-2 motion-safe:transition-transform motion-safe:duration-200"
            style={{ transform: `translateX(${css(needle * 100)}%)` }}
          >
            <span className="block h-10 w-0.5 -translate-x-1/2 rounded-full bg-chart-4 shadow-[0_0_6px_var(--chart-4)]" />
          </span>
        )}
      </div>
      <div className="mt-2.5 flex min-h-7 flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] text-foreground">{text}</p>
        {onRoll && (
          <Button
            variant="outline"
            size="sm"
            className="h-7 border-border bg-transparent px-2 text-[11px] text-foreground"
            onClick={onRoll}
          >
            <Dices />
            {h.sampling.roll}
          </Button>
        )}
      </div>
    </Stage>
  );
});

const LoopStage = memo(function LoopStage({
  h,
  active,
  step,
  tokens,
}: {
  h: HoodStrings;
  active: boolean;
  step: number | null;
  tokens: readonly string[];
}) {
  return (
    <Stage num={7} title={h.loop.title} hint={h.loop.hint} active={active} aside={<Repeat className="size-4 text-primary" />}>
      <div className="flex flex-wrap items-center gap-1">
        {step !== null && <span className="mr-1 font-mono text-[11px] font-semibold text-primary">{h.loop.step(step)}</span>}
        {tokens.map((token, i) => (
          <MiniToken key={i} token={token} />
        ))}
        <span className="text-[11px] text-muted-foreground">→</span>
        <span className="rounded border border-primary/40 px-1 py-px font-mono text-[11px] text-muted-foreground">{STOP_TOKEN}</span>
      </div>
    </Stage>
  );
});

const CostCard = memo(function CostCard({
  h,
  input,
  output,
  chatCost,
}: {
  h: HoodStrings;
  input: number;
  output: number;
  chatCost: number | null;
}) {
  return (
    <div className="rounded-xl border border-border bg-card/70 p-3 [contain:content]">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h5 className="flex items-center gap-1.5 font-display text-[13px] font-semibold text-foreground">
          <Coins className="size-3.5 text-primary" />
          {h.cost.title}
        </h5>
        <span className="font-mono text-[11px] text-foreground">
          {h.cost.request(formatDecimal(requestCost(input, output), 5, h), input, output)}
        </span>
        {chatCost !== null && (
          <span className="font-mono text-[11px] text-muted-foreground">{h.cost.chat(formatDecimal(chatCost, 5, h))}</span>
        )}
      </div>
      <p className="mt-1 text-[10px] leading-snug text-muted-foreground">{h.cost.hint}</p>
    </div>
  );
});

function TransportButton({
  label,
  icon: Icon,
  disabled,
  onClick,
}: {
  label: string;
  icon: LucideIcon;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-7 items-center justify-center rounded-md text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
    >
      <Icon className="size-4" />
    </button>
  );
}

const TimelineSlider = memo(function TimelineSlider({
  label,
  position,
  length,
  dispatch,
}: {
  label: string;
  position: number;
  length: number;
  dispatch: SimDispatch;
}) {
  return (
    <div role="group" aria-label={label} className={cn("min-w-16 flex-1", length < 2 && "opacity-40")}>
      <Slider
        disabled={length < 2}
        value={[position]}
        min={0}
        max={Math.max(length - 1, 1)}
        step={1}
        onValueChange={([value]) => dispatch({ type: "seek", position: value ?? 0 })}
      />
    </div>
  );
});

function statusText(
  status: HoodStrings["status"],
  frame: Frame | null,
  context: { visible: number; userTokens: number; replyTokens: number; temperature: number; drafting: boolean },
) {
  if (context.drafting) return status.draft;
  if (!frame) return status.idle;
  const token = quoted(frame.token ?? "");
  switch (frame.phase) {
    case "tokenize":
      return status.tokenize(context.userTokens, context.visible);
    case "embed":
      return status.embed(frame.step);
    case "attention":
      return status.attention(frame.step);
    case "probabilities":
      return status.probabilities(frame.step);
    case "sampling":
      if (frame.forced) return status.forced(frame.step, token);
      return frame.r === null || context.temperature <= 0 ? status.greedy(frame.step, token) : status.sampling(frame.step, token);
    case "append":
      return status.append(frame.step, token);
    case "done":
      return status.done(context.replyTokens);
    case "stopped":
      return status.stopped;
    case "cut":
      return status.cut;
  }
}

export function LlmHood({
  state,
  dispatch,
  draft,
  onPlay,
  onForward,
  canForward,
}: {
  state: SimState;
  dispatch: SimDispatch;
  draft: string;
  onPlay: () => void;
  onForward: () => void;
  canForward: boolean;
}) {
  const { t, content } = useI18n();
  const data = content.llmSim;
  const h = t.simulator.hood;
  const { frame, run, temperature, windowSize, messages, firstVisible, userCut } = state;
  const step = frame?.step ?? 0;
  const phase = frame?.phase;
  const frozen = frame?.frozen ?? null;

  const view = useMemo(() => contextView({ messages, firstVisible, userCut }, data), [messages, firstVisible, userCut, data]);
  // While the model answers, its tokens matter more than what the student is typing next.
  const draftTokens = useMemo(() => (run ? NO_TOKENS : tokenize(draft)), [run, draft]);
  const exampleTokens = useMemo(() => tokenize(data.idle.context), [data]);
  const exampleCandidates = useMemo(() => candidatesFromShares(data.idle.next), [data]);

  const idle = messages.length === 0;
  const [inspected, setInspected] = useState<string | null>(null);
  const [roll, setRoll] = useState<number | null>(null);

  useEffect(() => setInspected(null), [messages.length]);
  useEffect(() => setRoll(null), [temperature]);

  const attention = useMemo(() => {
    const tokens = idle ? exampleTokens.map((text, i) => ({ key: `e${i}`, text })) : view.visible;
    const focus: [number, number] = idle ? [0, tokens.length] : view.focus;
    const weights = attentionWeights(tokens.map((token) => token.text), focus, step);
    const top = Math.max(...weights);
    return {
      strength: new Map(tokens.map((token, i) => [token.key, (weights[i] ?? 0) / top])) as ReadonlyMap<string, number>,
      leaders: tokens
        .map((token, i) => ({ text: token.text, share: weights[i] ?? 0 }))
        .sort((a, b) => b.share - a.share)
        .slice(0, 3),
    };
  }, [idle, exampleTokens, view, step]);

  const chips = useMemo<readonly ChipToken[]>(() => {
    if (draftTokens.length > 0) return draftTokens.map((text, i) => ({ key: `d${i}`, text, draft: true }));
    if (idle) return exampleTokens.map((text, i) => ({ key: `e${i}`, text }));
    return view.exchange.map((token) => ({ key: token.key, text: token.text, dim: !token.inWindow }));
  }, [draftTokens, idle, exampleTokens, view]);
  const chipsText = useMemo(() => chips.map((chip) => (isSpecialToken(chip.text) ? "" : chip.text)).join(""), [chips]);
  const inspectedToken = inspected ?? chips.at(-1)?.text ?? "";

  const cells = useMemo(
    () => view.visible.map((token) => ({ text: token.text, source: token.source, weight: attention.strength.get(token.key) ?? 0 })),
    [view, attention],
  );

  const candidates = frame?.candidates ?? (idle ? exampleCandidates : null);
  const probabilities = useMemo(
    () => frozen ?? (candidates ? distribution(candidates, temperature) : null),
    [frozen, candidates, temperature],
  );
  const top = useMemo(() => (candidates ?? []).filter((candidate) => candidate.kind !== "tail").slice(0, 5), [candidates]);
  const shownShare = top.reduce((sum, _, i) => sum + (probabilities?.[i] ?? 0), 0);
  const restShare = probabilities ? Math.max(0, 1 - shownShare) : 0;

  const rollPick = idle && probabilities && roll !== null ? pickIndex(probabilities, roll) : null;
  const pick = idle ? rollPick : frozen ? (frame?.pick ?? null) : null;
  const needle = idle ? roll : frozen ? (frame?.r ?? null) : null;

  const segments = useMemo<readonly Segment[]>(
    () => [
      ...top.map((candidate, i) => ({ token: candidate.token, share: probabilities?.[i] ?? 0, picked: pick === i })),
      { token: "", share: restShare, picked: pick !== null && pick >= top.length },
    ],
    [top, probabilities, restShare, pick],
  );

  let samplingText = h.sampling.waiting;
  if (idle && roll !== null) {
    const rolled = rollPick !== null && rollPick < top.length ? (top[rollPick]?.token ?? "") : (data.tailTokens[0] ?? "");
    samplingText = h.sampling.drawn(formatDecimal(roll, 2, h), quoted(rolled));
  } else if (frozen && frame?.token) {
    if (frame.forced) samplingText = h.sampling.forced(quoted(frame.token));
    else if (frame.r === null || temperature <= 0) samplingText = h.sampling.greedy(quoted(frame.token));
    else samplingText = h.sampling.drawn(formatDecimal(frame.r, 2, h), quoted(frame.token));
  }

  const lastMessage = messages.at(-1);
  const reply = lastMessage?.role === "assistant" ? lastMessage : undefined;
  const replyTokens = reply?.tokens;
  const recentTokens = useMemo(() => (idle ? exampleTokens.slice(-4) : (replyTokens ?? []).slice(-5)), [idle, exampleTokens, replyTokens]);
  const lastUserTokens = messages.filter((message) => message.role === "user").at(-1)?.tokens.length ?? 0;
  const replies = messages.filter((message) => message.role === "assistant");
  const chatCost = replies.reduce((sum, message) => sum + requestCost(message.input, message.tokens.length), 0);

  const running = Boolean(run);
  const hasNext = hasNextMoment(state);
  const playing = hasNext && !state.paused;
  const recorded = state.timeline.length;
  const rewound = state.position < recorded - 1;
  const stale = phase === "tokenize" || phase === "embed" || phase === "attention";
  const pickable = state.paused && running && (phase === "probabilities" || phase === "sampling");
  const statusChip = state.paused && hasNext ? h.transport.paused : rewound ? h.transport.replay : null;

  const status = statusText(h.status, frame, {
    visible: view.visible.length,
    userTokens: lastUserTokens,
    replyTokens: replyTokens?.length ?? 0,
    temperature,
    drafting: Boolean(draft) && !run,
  });

  const rollDice = useMemo(() => (idle ? () => setRoll(Math.random()) : null), [idle]);

  return (
    <div
      id="llm-hood"
      className="dark relative isolate flex min-h-0 scroll-mt-24 flex-col bg-background [color-scheme:dark] text-foreground md:scroll-mt-20"
    >
      {/* On its own layer: as a plain background this glow repainted on every step and cost a third of the speed. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_50%_at_100%_0%,color-mix(in_oklab,var(--primary)_16%,transparent),transparent)] [will-change:transform]"
      />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-border px-3 py-2">
        <h4 className="flex items-center gap-2 text-sm font-semibold">
          <Cpu className="size-4 text-primary" />
          {h.title}
        </h4>
        <div role="group" aria-label={h.speedLabel} className="ml-auto flex rounded-md border border-border p-0.5">
          {speeds.map((speed) => (
            <button
              key={speed}
              type="button"
              aria-pressed={state.speed === speed}
              onClick={() => dispatch({ type: "speed", value: speed })}
              className={cn(
                "rounded px-2 py-1 text-[11px] font-medium transition-colors",
                state.speed === speed ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              {h.speeds[speed]}
            </button>
          ))}
        </div>
      </div>

      {/* On a phone the stages run long, so the controls stay under the site header while scrolling. */}
      <div className="sticky top-16 z-10 bg-background @4xl:static">
        <div className="flex items-center gap-2 border-b border-border px-3 py-1.5">
          <div role="group" aria-label={h.transport.label} className="flex shrink-0 items-center gap-0.5">
            <TransportButton
              label={h.transport.toStart}
              icon={SkipBack}
              disabled={state.position === 0}
              onClick={() => dispatch({ type: "toStart" })}
            />
            <TransportButton
              label={h.transport.stepBack}
              icon={StepBack}
              disabled={state.position === 0}
              onClick={() => dispatch({ type: "back" })}
            />
            <button
              type="button"
              aria-label={playing ? h.transport.pause : h.transport.play}
              title={playing ? h.transport.pause : h.transport.play}
              onClick={playing ? () => dispatch({ type: "pause" }) : onPlay}
              className="mx-0.5 flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90"
            >
              {playing ? <Pause className="size-4 fill-current" /> : <Play className="size-4 translate-x-px fill-current" />}
            </button>
            <TransportButton label={h.transport.stepForward} icon={StepForward} disabled={!canForward} onClick={onForward} />
            <TransportButton
              label={h.transport.toEnd}
              icon={SkipForward}
              disabled={!hasNext}
              onClick={() => dispatch({ type: "toEnd", rs: Array.from({ length: 1500 }, () => Math.random()) })}
            />
            <TransportButton
              label={h.transport.stop}
              icon={Square}
              disabled={!isGenerating(state)}
              onClick={() => dispatch({ type: "stop" })}
            />
          </div>
          <TimelineSlider label={h.transport.timeline} position={state.position} length={recorded} dispatch={dispatch} />
          <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
            {recorded > 0 ? state.position + 1 : 0} / {recorded}
          </span>
        </div>

        <div className="flex min-h-11 items-center gap-2 border-b border-border px-3 py-1.5">
          <span className={cn("size-2 shrink-0 rounded-full", playing ? "bg-chart-4 motion-safe:animate-pulse" : "bg-foreground/25")} />
          {statusChip && (
            <span className="shrink-0 rounded bg-chart-4/20 px-1.5 py-0.5 text-[10px] font-semibold text-chart-4">{statusChip}</span>
          )}
          <p className="min-w-0 flex-1 text-xs leading-snug text-foreground/90">{status}</p>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 gap-2.5 p-3 @3xl:grid-cols-2 @4xl:grid-cols-1 @4xl:overflow-y-auto @6xl:grid-cols-2">
        <div className="min-w-0 space-y-2.5">
          <TokensStage
            h={h}
            active={phase === "tokenize"}
            badge={draftTokens.length > 0 ? h.tokens.draft : idle ? h.example : null}
            chips={chips}
            text={chipsText}
            inspected={inspectedToken}
            weights={draftTokens.length > 0 ? NO_WEIGHTS : attention.strength}
            onInspect={setInspected}
          />
          <WindowStage
            h={h}
            active={phase === "tokenize" || phase === "append"}
            size={windowSize}
            cells={cells}
            draft={draftTokens}
            counts={view.counts}
            outside={view.outside}
            locked={running}
            dispatch={dispatch}
          />
          <EmbeddingStage h={h} active={phase === "embed"} token={inspectedToken} />
          <AttentionStage h={h} active={phase === "attention"} running={playing} leaders={attention.leaders} />
        </div>

        <div className="min-w-0 space-y-2.5">
          <ProbabilitiesStage
            h={h}
            active={phase === "probabilities"}
            pickable={pickable}
            stale={stale}
            temperature={temperature}
            top={top}
            probabilities={probabilities}
            restShare={restShare}
            pick={pick}
            dispatch={dispatch}
          />
          <SamplingStage h={h} active={phase === "sampling"} segments={segments} needle={needle} text={samplingText} onRoll={rollDice} />
          <LoopStage h={h} active={phase === "append"} step={frame ? step : null} tokens={recentTokens} />
          <CostCard
            h={h}
            input={reply?.input ?? 0}
            output={replyTokens?.length ?? 0}
            chatCost={replies.length > 1 ? chatCost : null}
          />
        </div>
      </div>
    </div>
  );
}
