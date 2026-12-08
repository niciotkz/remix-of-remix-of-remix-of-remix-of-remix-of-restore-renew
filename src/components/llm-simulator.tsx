import {
  Fragment,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type KeyboardEvent,
  type RefObject,
} from "react";
import {
  ArrowDown,
  ArrowUp,
  BookOpenText,
  Brain,
  Calculator,
  Coins,
  Landmark,
  Lightbulb,
  Newspaper,
  RotateCcw,
  Sparkles,
  Square,
  SquarePen,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";

import { LlmHood } from "@/components/llm-hood";
import { Button } from "@/components/ui/button";
import type { SimContent, SimScenarioId } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import {
  createSimReducer,
  createSimState,
  hasNextMoment,
  isGenerating,
  phaseDelay,
  tokenize,
  type SimMessage,
} from "@/lib/llm-sim";
import type { UiStrings } from "@/lib/ui-strings";

type ChatStrings = UiStrings["simulator"]["chat"];

const presetIcons: Partial<Record<SimScenarioId, LucideIcon>> = {
  capital: Landmark,
  sources: BookOpenText,
  falsePremise: TriangleAlert,
  math: Calculator,
  creative: Sparkles,
  remember: Brain,
  news: Newspaper,
  homework: Coins,
};

const AssistantMessage = memo(function AssistantMessage({
  c,
  message,
  isLatest,
  onRepeat,
  onPrompt,
}: {
  c: ChatStrings;
  message: SimMessage;
  isLatest: boolean;
  onRepeat: () => void;
  onPrompt: (prompt: string) => void;
}) {
  const { t } = useI18n();
  const streaming = message.status === "streaming";

  return (
    <div className="flex gap-2.5">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Sparkles className="size-3.5" />
      </span>
      <div className="min-w-0 flex-1 pt-0.5">
        {message.variants.length > 0 && (
          <ol className="mb-2 space-y-1.5">
            {message.variants.map((variant, i) => (
              <li key={i} className="whitespace-pre-wrap border-l-2 border-border pl-2 text-xs text-muted-foreground">
                <span className="font-medium">{c.variant(i + 1)}:</span> {variant}
              </li>
            ))}
          </ol>
        )}
        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-foreground">
          {streaming
            ? message.tokens.map((token, i) => (
                <span key={i} className="motion-safe:animate-in motion-safe:fade-in">
                  {token}
                </span>
              ))
            : message.text}
          {streaming && (
            <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 rounded-sm bg-primary motion-safe:animate-pulse" />
          )}
        </p>
        {!streaming && (
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground">
            {message.variants.length > 0 && <span className="font-medium">{c.variant(message.variants.length + 1)}</span>}
            <span>{c.tokens(message.tokens.length)}</span>
            <span>T {message.temperature.toFixed(1).replace(".", t.simulator.hood.decimalMark)}</span>
            {message.status === "stopped" && <span>{c.stopped}</span>}
            {message.status === "cut" && <span className="font-medium text-destructive">{c.cut}</span>}
            {isLatest && (
              <button
                type="button"
                onClick={onRepeat}
                className="inline-flex items-center gap-1 rounded px-1 py-0.5 font-medium text-primary transition-colors hover:bg-secondary"
              >
                <RotateCcw className="size-3" />
                {c.again}
              </button>
            )}
          </div>
        )}
        {message.note && (
          <div className="mt-2 rounded-lg border border-primary/25 bg-secondary/60 px-3 py-2 text-xs leading-relaxed text-secondary-foreground motion-safe:animate-in motion-safe:fade-in">
            <p className="flex items-center gap-1.5 font-semibold text-primary">
              <Lightbulb className="size-3.5 shrink-0" />
              {c.note}
            </p>
            <p className="mt-1">{message.note}</p>
            {message.next && isLatest && (
              <p className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="text-muted-foreground">{c.tryNext}</span>
                <button
                  type="button"
                  onClick={() => onPrompt(message.next?.prompt ?? "")}
                  className="rounded-full bg-primary px-2.5 py-0.5 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  {message.next.label}
                </button>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
});

const ChatLog = memo(function ChatLog({
  c,
  presets,
  messages,
  firstVisible,
  running,
  followEnd,
  onPrompt,
  onRepeat,
}: {
  c: ChatStrings;
  presets: SimContent["presets"];
  messages: readonly SimMessage[];
  firstVisible: number;
  running: boolean;
  followEnd: RefObject<boolean>;
  onPrompt: (prompt: string) => void;
  onRepeat: () => void;
}) {
  const list = useRef<HTMLDivElement>(null);

  // Only the message list scrolls: the page must stay where the student left it.
  useEffect(() => {
    if (list.current && followEnd.current && messages.length > 0) list.current.scrollTop = list.current.scrollHeight;
  }, [messages, followEnd]);

  return (
    <div
      ref={list}
      role="log"
      aria-live="polite"
      aria-busy={running}
      aria-label={c.messagesLabel}
      onScroll={(event) => {
        const box = event.currentTarget;
        followEnd.current = box.scrollHeight - box.scrollTop - box.clientHeight < 48;
      }}
      className="min-h-0 flex-1 overflow-y-auto px-3 py-3"
    >
      {messages.length === 0 ? (
        <div className="flex min-h-full flex-col justify-center">
          <p className="text-center font-display text-xl font-bold tracking-tight text-foreground">{c.emptyTitle}</p>
          <p className="mt-1 text-center text-xs text-muted-foreground">{c.emptyText}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {presets.map((preset) => {
              const Icon = presetIcons[preset.id] ?? Sparkles;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onPrompt(preset.prompt)}
                  className="group rounded-xl border border-border bg-card p-2.5 text-left transition-colors hover:border-primary/50 hover:bg-secondary/60"
                >
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-foreground group-hover:text-primary">
                    <Icon className="size-3.5 shrink-0 text-primary" />
                    {preset.title}
                  </span>
                  <span className="mt-1 line-clamp-2 text-[11px] leading-snug text-muted-foreground">{preset.prompt}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((message, index) => (
            <Fragment key={message.id}>
              {index === firstVisible && index > 0 && (
                <p className="flex items-center gap-2 text-[11px] font-medium text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
                  {c.outOfWindow}
                </p>
              )}
              <div className={index < firstVisible ? "opacity-50" : undefined}>
                {message.role === "user" ? (
                  <p className="ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-secondary px-3.5 py-2 text-sm text-secondary-foreground">
                    {message.text}
                  </p>
                ) : (
                  <AssistantMessage
                    c={c}
                    message={message}
                    isLatest={!running && index === messages.length - 1}
                    onRepeat={onRepeat}
                    onPrompt={onPrompt}
                  />
                )}
              </div>
            </Fragment>
          ))}
          {firstVisible >= messages.length && (
            <p className="text-center text-[11px] font-medium text-muted-foreground">{c.outOfWindow}</p>
          )}
        </div>
      )}
    </div>
  );
});

const PresetPills = memo(function PresetPills({
  c,
  presets,
  disabled,
  onPrompt,
}: {
  c: ChatStrings;
  presets: SimContent["presets"];
  disabled: boolean;
  onPrompt: (prompt: string) => void;
}) {
  return (
    <div role="group" aria-label={c.presetsLabel} className="mb-2 flex flex-wrap gap-1">
      {presets.map((preset) => (
        <button
          key={preset.id}
          type="button"
          title={preset.prompt}
          disabled={disabled}
          onClick={() => onPrompt(preset.prompt)}
          className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary disabled:opacity-50"
        >
          {preset.title}
        </button>
      ))}
    </div>
  );
});

const Composer = memo(function Composer({
  c,
  draft,
  running,
  onDraft,
  onSend,
  onStop,
}: {
  c: ChatStrings;
  draft: string;
  running: boolean;
  onDraft: (text: string) => void;
  onSend: (text: string) => void;
  onStop: () => void;
}) {
  function submit() {
    // The draft stays while the model is answering, so it can be sent right after.
    if (!running) onSend(draft);
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  }

  const count = draft ? tokenize(draft).length : 0;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
      className="rounded-2xl border border-border bg-background shadow-sm transition-colors focus-within:border-primary/60"
    >
      <textarea
        value={draft}
        rows={1}
        maxLength={600}
        aria-label={c.placeholder}
        placeholder={c.placeholder}
        onChange={(event) => onDraft(event.target.value)}
        onKeyDown={onKeyDown}
        className="block max-h-24 w-full resize-none bg-transparent px-3.5 pt-2.5 text-sm text-foreground outline-none [field-sizing:content] placeholder:text-muted-foreground"
      />
      <div className="flex items-center justify-between gap-2 px-2 pb-2 pt-0.5">
        <span className="pl-1.5 font-mono text-[10px] text-muted-foreground">{count > 0 && c.draftTokens(count)}</span>
        {running ? (
          <button
            type="button"
            aria-label={c.stop}
            title={c.stop}
            onClick={onStop}
            className="flex size-8 items-center justify-center rounded-full bg-foreground text-background transition-opacity hover:opacity-85"
          >
            <Square className="size-3 fill-current" />
          </button>
        ) : (
          <button
            type="submit"
            aria-label={c.send}
            title={c.send}
            disabled={!draft.trim()}
            className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-30"
          >
            <ArrowUp className="size-4" />
          </button>
        )}
      </div>
    </form>
  );
});

export function LlmSimulator() {
  const { t, content } = useI18n();
  const data = content.llmSim;
  const s = t.simulator;
  const c = s.chat;

  const reducer = useMemo(() => createSimReducer(data), [data]);
  const [state, dispatch] = useReducer(reducer, undefined, createSimState);
  const [draft, setDraft] = useState("");
  const followEnd = useRef(true);

  const running = Boolean(state.run);
  const generating = isGenerating(state);
  const empty = state.messages.length === 0;
  const hasNext = hasNextMoment(state);
  const playing = hasNext && !state.paused;

  useEffect(() => {
    if (!playing) return;
    const wholeToken = state.speed === "fast";
    const timer = window.setTimeout(() => dispatch({ type: "advance", r: Math.random(), wholeToken }), phaseDelay[state.speed]);
    return () => window.clearTimeout(timer);
  }, [playing, state.position, state.speed]);

  const send = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    followEnd.current = true;
    dispatch({ type: "send", text: trimmed });
    setDraft("");
  }, []);

  const repeat = useCallback(() => {
    followEnd.current = true;
    dispatch({ type: "again" });
  }, []);

  const stop = useCallback(() => dispatch({ type: "stop" }), []);

  // With nothing to play yet, the draft goes first, and on an empty chat the first experiment.
  const nextPrompt = draft.trim() || (empty ? (data.presets[0]?.prompt ?? "") : "");

  function play() {
    if (!hasNext && nextPrompt) send(nextPrompt);
    else dispatch({ type: "play" });
  }

  function forward() {
    if (hasNext) {
      dispatch({ type: "forward", r: Math.random() });
    } else {
      dispatch({ type: "pause" });
      send(nextPrompt);
    }
  }

  return (
    <div className="@container py-2">
      <p className="text-xs font-semibold uppercase tracking-wide text-primary">{s.kicker}</p>
      <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-foreground">{s.title}</h3>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">{s.lead}</p>

      {/* As tall as the screen allows, so the composer and the panels stay in view together. */}
      <section
        id="simulator"
        aria-label={s.title}
        className="mt-4 grid grid-cols-[minmax(0,1fr)] scroll-mt-24 overflow-clip rounded-2xl border border-border shadow-xl shadow-primary/10 [contain:layout_paint] @4xl:h-[min(56rem,calc(100dvh-6rem))] @4xl:min-h-[34rem] @4xl:grid-cols-[23rem_minmax(0,1fr)] @4xl:grid-rows-[minmax(0,1fr)] @6xl:grid-cols-[25rem_minmax(0,1fr)]"
      >
        <div className="flex h-[38rem] min-h-0 flex-col bg-background @4xl:h-auto @4xl:border-r @4xl:border-border">
          <div className="flex items-center gap-2.5 border-b border-border px-3 py-2">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Sparkles className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold text-foreground">{c.name}</p>
              <p className="truncate text-[11px] text-muted-foreground">{c.status}</p>
            </div>
            <div className="ml-auto flex shrink-0 items-center gap-1">
              <a
                href="#llm-hood"
                className="flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-secondary @4xl:hidden"
              >
                <ArrowDown className="size-3.5" />
                {c.toHood}
              </a>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2"
                disabled={empty}
                onClick={() => {
                  setDraft("");
                  dispatch({ type: "reset" });
                }}
              >
                <SquarePen />
                <span className="sr-only sm:not-sr-only">{c.newChat}</span>
              </Button>
            </div>
          </div>

          <ChatLog
            c={c}
            presets={data.presets}
            messages={state.messages}
            firstVisible={state.firstVisible}
            running={running}
            followEnd={followEnd}
            onPrompt={send}
            onRepeat={repeat}
          />

          <div className="border-t border-border px-3 pb-2.5 pt-2">
            {!empty && <PresetPills c={c} presets={data.presets} disabled={generating} onPrompt={send} />}
            <Composer c={c} draft={draft} running={generating} onDraft={setDraft} onSend={send} onStop={stop} />
            <p className="mt-1.5 text-center text-[10px] text-muted-foreground">{c.footnote}</p>
          </div>
        </div>

        <LlmHood
          state={state}
          dispatch={dispatch}
          draft={draft}
          onPlay={play}
          onForward={forward}
          canForward={hasNext || Boolean(nextPrompt)}
        />
      </section>

      <p className="mt-3 max-w-3xl text-xs leading-relaxed text-muted-foreground">{s.honesty}</p>
    </div>
  );
}
