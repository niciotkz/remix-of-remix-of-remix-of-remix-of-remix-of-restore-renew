import { Bot, UserCheck } from "lucide-react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import { at, PauseButton, useOnScreen } from "@/components/lms/landing-parts";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// The full story plays by itself; once a reader picks a tab, the finished page simply appears.
type Mode = "story" | "still";

// The wrong token of a line, circled by the teacher's pen. Everything but the oval is the student's.
function Slip({ children }: { children: ReactNode }) {
  return (
    <span data-slip className="relative inline-block">
      {children}
      <svg
        aria-hidden
        viewBox="0 0 120 64"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute -left-[0.42em] -top-[0.1em] h-[calc(100%+0.12em)] w-[calc(100%+0.84em)] overflow-visible"
      >
        <path
          className="nb-oval"
          pathLength={1}
          d="M34 11 C70 1 113 8 115 30 C117 52 72 62 38 58 C9 55 0 39 10 24 C20 10 52 3 86 8"
          stroke="var(--correction)"
          strokeWidth="4.6"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

type Work = { task: ReactNode; lines: readonly ReactNode[]; slip: number };

const Sub = ({ children }: { children: ReactNode }) => (
  <sub className="text-[0.62em]">{children}</sub>
);

// The students' working is mathematics, so it needs no translation. The text about it lives in
// lms.landing.notebook.cases, one entry per work and in the same order.
export const works: readonly Work[] = [
  {
    task: "3x − 7 = 5x + 9",
    slip: 1,
    lines: [
      "3x − 5x − 7 = 9",
      <>
        3x − 5x = 9 <Slip>− 7</Slip>
      </>,
      "−2x = 2",
      "x = −1",
    ],
  },
  {
    task: "(x − 1)² = 9",
    slip: 0,
    lines: [
      <>
        x − 1 = <Slip>3</Slip>
      </>,
      "x = 3 + 1",
      "x = 4",
    ],
  },
  {
    task: (
      <>
        a<Sub>1</Sub> = 2, d = 3, a<Sub>5</Sub> = ?
      </>
    ),
    slip: 1,
    lines: [
      "n = 5",
      <>
        a<Sub>5</Sub> = 2 + <Slip>5</Slip> · 3
      </>,
      <>
        a<Sub>5</Sub> = 17
      </>,
    ],
  },
];

type Timing = {
  line: (i: number) => number;
  written: number;
  scanFor: number;
  mark: (i: number) => number;
  found: number;
  oval: number;
  arrow: number;
  head: number;
  findings: readonly [number, number, number];
  settled: number;
  total: number;
};

const finished: Timing = {
  line: () => 0,
  written: 0,
  scanFor: 0,
  mark: () => 0,
  found: 0,
  oval: 0,
  arrow: 0,
  head: 0,
  findings: [0, 0, 0],
  settled: 0,
  total: 0,
};

// One clock for everything that happens in a case. `start` holds the first case back until the
// page's own entrance has finished, so the eye goes from the headline to the notebook.
function plan(work: Work, mode: Mode, start: number): Timing {
  if (mode === "still") return finished;
  const gaps = [0.52, 0.48, 0.44];
  const line = (i: number) => start + 0.3 + gaps.slice(0, i).reduce((sum, gap) => sum + gap, 0);
  const written = line(work.lines.length - 1) + 0.45;
  const scanFor = Math.max(0.55, work.slip * 0.45 + 0.35);
  const found = written + scanFor;
  const mark = (i: number) =>
    i < work.slip
      ? written + ((i + 0.7) / (work.slip + 1)) * scanFor
      : i === work.slip
        ? found + 0.02
        : found + 0.3 + (i - work.slip) * 0.09;
  const first = found + 0.55;
  const findings = [first, first + 0.62, first + 1.16] as const;
  const settled = findings[2] + 0.42;
  return {
    line,
    written,
    scanFor,
    mark,
    found,
    oval: found - 0.08,
    arrow: found + 0.26,
    head: found + 0.6,
    findings,
    settled,
    // Enough time to read three short paragraphs before the next case takes over.
    total: settled + 11,
  };
}

function Mark({ kind, time }: { kind: "ok" | "slip" | "carried"; time: number }) {
  const strokes = {
    ok: ["M3 13 L9 19 L21 5"],
    slip: ["M5 5 L19 19", "M19 5 L5 19"],
    carried: ["M12 4 V19", "M6.5 13.5 L12 19 L17.5 13.5"],
  }[kind];
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "absolute left-[calc(var(--margin)-1.9rem)] top-1/2 size-[1.15rem] -translate-y-[40%]",
        kind === "ok" && "text-approved",
        kind === "slip" && "text-correction",
        kind === "carried" && "text-muted-foreground",
      )}
    >
      {strokes.map((d, i) => (
        <path
          key={d}
          className="nb-mark"
          style={at(time + i * 0.1)}
          pathLength={1}
          d={d}
          stroke="currentColor"
          strokeWidth={kind === "carried" ? 2 : 2.6}
        />
      ))}
    </svg>
  );
}

const tilts = ["-0.5deg", "0.35deg", "-0.25deg", "0.4deg"];

// A reader's tab switch gets 150ms of opacity and nothing more.
const panel = (on: boolean) =>
  cn(
    "col-start-1 row-start-1 min-w-0 transition-[opacity,visibility] duration-150 ease-out",
    !on && "invisible opacity-0",
  );

function StudentWork({
  index,
  work,
  heading,
  task,
  timing,
  on,
  mode,
}: {
  index: number;
  work: Work;
  heading: string;
  task: string;
  timing: Timing;
  on: boolean;
  mode: Mode;
}) {
  const row = "h-[var(--row)] whitespace-nowrap leading-[var(--row)]";
  return (
    <div
      data-case={index}
      data-active={on}
      data-run={on && mode === "story" ? "story" : undefined}
      aria-hidden={!on}
      className={panel(on)}
      style={{ "--oval-at": `${timing.oval.toFixed(2)}s`, "--slip": work.slip } as CSSProperties}
    >
      <p className={cn(row, "pl-[var(--margin)] text-center text-[1.625rem] font-medium")}>
        {heading}
      </p>
      <p className={cn(row, "pl-[var(--indent)] text-[1.625rem] font-medium")}>{task}</p>
      <p className={cn(row, "pl-[var(--indent)] text-[2rem] font-bold")}>{work.task}</p>

      <div className="relative mt-[var(--cell)]">
        <div
          aria-hidden
          className="nb-hit absolute inset-x-0 top-0 h-[var(--row)] bg-correction/10"
          style={at(timing.found - 0.1)}
        />
        <div
          aria-hidden
          className="nb-scan absolute inset-x-0 top-0 h-[var(--row)] bg-primary/10"
          style={
            { ...at(timing.written), "--for": `${timing.scanFor.toFixed(2)}s` } as CSSProperties
          }
        />
        <ol className="relative">
          {work.lines.map((line, i) => (
            <li key={i} className={cn(row, "relative text-[2rem] font-bold")}>
              <Mark
                kind={i < work.slip ? "ok" : i === work.slip ? "slip" : "carried"}
                time={timing.mark(i)}
              />
              <span
                className="nb-write inline-block pl-[var(--indent)]"
                style={{ ...at(timing.line(i)), rotate: tilts[i % tilts.length] }}
              >
                <span
                  className={cn(
                    i === work.lines.length - 1 &&
                      "underline decoration-pen/70 decoration-[1.5px] underline-offset-[5px]",
                  )}
                >
                  {line}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Findings({
  index,
  text,
  timing,
  on,
  mode,
}: {
  index: number;
  text: { error: string; cause: string; next: string };
  timing: Timing;
  on: boolean;
  mode: Mode;
}) {
  const { lms } = useI18n();
  const n = lms.landing.notebook;
  const steps = [
    { label: n.error, body: text.error, dot: "bg-correction", ink: "text-correction" },
    { label: n.cause, body: text.cause, dot: "bg-primary", ink: "text-primary" },
    { label: n.next, body: text.next, dot: "bg-approved", ink: "text-approved" },
  ];
  return (
    <div
      data-case={index}
      data-active={on}
      data-run={on && mode === "story" ? "story" : undefined}
      aria-hidden={!on}
      className={cn(panel(on), "flex flex-col")}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="flex items-center gap-2 whitespace-nowrap font-display text-sm font-semibold text-foreground">
          <Bot size={18} strokeWidth={2} absoluteStrokeWidth className="shrink-0 text-primary" />
          {n.agent}
        </span>
        <span className="grid shrink-0 justify-items-end text-[0.8125rem]">
          <span
            className="nb-gone col-start-1 row-start-1 text-muted-foreground"
            style={at(timing.settled)}
          >
            {n.reading}
          </span>
          <span
            className="nb-note col-start-1 row-start-1 flex items-center gap-1.5 font-medium text-approved"
            style={at(timing.settled)}
          >
            <span className="size-1.5 rounded-full bg-approved" />
            {n.done}
          </span>
        </span>
      </div>

      <ol className="relative mt-6 flex-1 space-y-5 before:absolute before:bottom-2 before:left-[6.5px] before:top-2 before:w-px before:bg-border">
        {steps.map((step, i) => (
          <li
            key={step.label}
            className="nb-note relative pl-7"
            style={at(timing.findings[i as 0 | 1 | 2])}
          >
            <span
              aria-hidden
              {...(i === 0 ? { "data-finding": true } : {})}
              className={cn(
                "absolute left-0 top-[3px] size-3.5 rounded-full ring-4 ring-paper",
                step.dot,
              )}
            />
            <p className={cn("font-display text-sm font-semibold", step.ink)}>{step.label}</p>
            <p className="type-body mt-1 max-w-[60ch] text-foreground">{step.body}</p>
          </li>
        ))}
      </ol>

      <p
        className="nb-note mt-6 flex items-center gap-2 text-[0.8125rem] text-muted-foreground"
        style={at(timing.settled)}
      >
        <UserCheck size={16} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
        {n.draft}
      </p>
    </div>
  );
}

// Offsets rather than getBoundingClientRect: they survive the small rotations on the lines.
function layoutBox(element: HTMLElement, host: HTMLElement) {
  let left = 0;
  let top = 0;
  let node: HTMLElement | null = element;
  while (node && node !== host) {
    left += node.offsetLeft;
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { left, top, width: element.offsetWidth, height: element.offsetHeight };
}

// The red pen's lines from each mistake across the fold to the agent's finding. All of them are
// drawn at once, so that a tab switch only cross-fades between them.
function Connector({
  active,
  locale,
  timing,
  mode,
}: {
  active: number;
  locale: string;
  timing: Timing;
  mode: Mode;
}) {
  const layer = useRef<HTMLDivElement>(null);
  const [arrows, setArrows] = useState<({ line: string; head: string } | null)[]>([]);
  const [elapsed, setElapsed] = useState(0);

  // A page may hydrate late on a slow machine: the arrow joins the story where it has got to.
  useLayoutEffect(() => {
    const oval = layer.current?.parentElement?.querySelector('[data-active="true"] .nb-oval');
    const time = oval?.getAnimations()[0]?.currentTime;
    setElapsed(typeof time === "number" ? time / 1000 : 0);
  }, [active]);

  useLayoutEffect(() => {
    const box = layer.current?.parentElement;
    if (!box) return;
    const measure = () => {
      if (!window.matchMedia("(min-width: 64rem)").matches) {
        setArrows([]);
        return;
      }
      setArrows(
        works.map((_, i) => {
          const slip = box.querySelector<HTMLElement>(`[data-case="${i}"] [data-slip]`);
          const finding = box.querySelector<HTMLElement>(`[data-case="${i}"] [data-finding]`);
          if (!slip || !finding) return null;
          const from = layoutBox(slip, box);
          const to = layoutBox(finding, box);
          const x1 = Math.round(from.left + from.width + 22);
          const y1 = Math.round(from.top + from.height / 2);
          const x2 = Math.round(to.left - 9);
          const y2 = Math.round(to.top + to.height / 2);
          const span = x2 - x1;
          return {
            line: `M${x1} ${y1} C${x1 + Math.round(span * 0.55)} ${y1 + 8} ${x2 - Math.round(span * 0.42)} ${y2} ${x2} ${y2}`,
            head: `M${x2 - 11} ${y2 - 7} L${x2} ${y2} L${x2 - 12} ${y2 + 6}`,
          };
        }),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    void document.fonts.ready.then(measure);
    return () => observer.disconnect();
  }, [locale]);

  return (
    <div ref={layer} aria-hidden className="pointer-events-none absolute inset-0 z-20">
      <svg
        fill="none"
        stroke="var(--correction)"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute inset-0 size-full overflow-visible"
      >
        {arrows.map(
          (arrow, i) =>
            arrow && (
              <g
                key={i}
                data-run={i === active && mode === "story" ? "story" : undefined}
                className={cn(
                  "transition-opacity duration-150 ease-out",
                  i !== active && "opacity-0",
                )}
              >
                <path
                  className="nb-arrow"
                  style={at(timing.arrow - elapsed)}
                  pathLength={1}
                  d={arrow.line}
                  strokeWidth="2.2"
                />
                <path
                  className="nb-arrow"
                  style={at(timing.head - elapsed)}
                  pathLength={1}
                  d={arrow.head}
                  strokeWidth="2.2"
                />
              </g>
            ),
        )}
      </svg>
    </div>
  );
}

export function NotebookDemo({ opening }: { opening: number }) {
  const { lms, locale } = useI18n();
  const n = lms.landing.notebook;
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<Mode>("story");
  const [auto, setAuto] = useState(true);
  const [held, setHeld] = useState(false);
  const [firstCase, setFirstCase] = useState(true);
  const [root, onScreen] = useOnScreen<HTMLDivElement>();
  const book = useRef<HTMLDivElement>(null);
  const [waiting, setWaiting] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // On a short screen the book starts below the fold. The student keeps writing, but the agent
  // holds its findings until the reader can see them. Set after mount, so it never hides them
  // from a browser without JavaScript.
  useEffect(() => {
    const element = book.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const seen = (entry?.intersectionRatio ?? 0) >= 0.55;
        setWaiting(!seen);
        if (seen) observer.disconnect();
      },
      { threshold: [0, 0.55] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const timings = works.map((work, i) =>
    plan(work, i === active ? mode : "still", i === 0 && firstCase ? opening : 0),
  );
  const timing = timings[active] ?? finished;

  const choose = (index: number) => {
    setAuto(false);
    setHeld(false);
    setWaiting(false);
    setFirstCase(false);
    setMode("still");
    setActive(index);
  };

  // The story plays through the three cases once and stops: it never loops behind the reader.
  const advance = () => {
    setFirstCase(false);
    if (active === works.length - 1) {
      setAuto(false);
      return;
    }
    setMode("story");
    setActive(active + 1);
  };

  const onTabKey = (event: React.KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (step === 0) return;
    event.preventDefault();
    const next = (active + step + works.length) % works.length;
    choose(next);
    tabs.current[next]?.focus();
  };

  return (
    <div
      ref={root}
      data-paused={onScreen && !held ? undefined : ""}
      data-waiting={waiting ? "" : undefined}
      className="land-live nb-root mx-auto mt-8 max-w-[82rem] px-4 sm:px-8 lg:mt-10"
    >
      <div className="flex items-end justify-between gap-2 pl-2.5 sm:pl-5">
        <div
          role="tablist"
          aria-label={n.examples}
          onKeyDown={onTabKey}
          className="flex items-end gap-1"
        >
          {n.cases.map((item, i) => {
            const on = i === active;
            return (
              <button
                key={item.grade}
                ref={(element) => {
                  tabs.current[i] = element;
                }}
                id={`nb-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="nb-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => choose(i)}
                className={cn(
                  "relative overflow-hidden whitespace-nowrap rounded-t-[10px] px-3 pb-1.5 text-sm transition-colors duration-150 ease-out sm:px-4",
                  on
                    ? "bg-primary pt-2.5 font-semibold text-primary-foreground"
                    : "bg-secondary pt-2 font-medium text-secondary-foreground hover:bg-accent",
                )}
              >
                {item.grade}
                <span className="ml-1.5 hidden font-normal sm:inline">{item.topic}</span>
                {on && auto && (
                  <span
                    aria-hidden
                    key={active}
                    className="nb-progress absolute inset-x-0 top-0 h-[3px] origin-left bg-current opacity-60"
                    style={{ "--for": `${timing.total.toFixed(2)}s` } as CSSProperties}
                    onAnimationEnd={advance}
                  />
                )}
              </button>
            );
          })}
        </div>
        {auto && (
          <PauseButton
            paused={held}
            onToggle={() => setHeld((value) => !value)}
            className="mb-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
          />
        )}
      </div>

      {/* The cover shows round the pages: its radius is the page radius plus the gap and the border. */}
      <div ref={book} className="surface-book relative rounded-[15px] bg-primary p-1.5">
        <div
          id="nb-panel"
          role="tabpanel"
          aria-labelledby={`nb-tab-${active}`}
          className="relative grid overflow-hidden rounded-[8px] bg-paper lg:grid-cols-2"
        >
          <div className="bg-squared relative overflow-hidden py-[var(--cell)] font-hand text-pen [--indent:calc(var(--margin)+var(--cell))] [--margin:calc(var(--cell)*2)] [--row:calc(var(--cell)*2)] sm:[--margin:calc(var(--cell)*4)]">
            <span
              aria-hidden
              className="absolute inset-y-0 left-[var(--margin)] w-px bg-[var(--paper-margin)]"
            />
            <div className="relative grid">
              {works.map((work, i) => (
                <StudentWork
                  key={i}
                  index={i}
                  work={work}
                  heading={n.work}
                  task={n.cases[i]?.task ?? ""}
                  timing={timings[i] ?? finished}
                  on={i === active}
                  mode={i === active ? mode : "still"}
                />
              ))}
            </div>
          </div>

          <div className="relative border-t border-[var(--paper-line)] p-5 sm:p-8 lg:border-t-0 lg:py-[var(--cell)] lg:pl-14 lg:pr-12">
            <div className="grid h-full">
              {works.map((_, i) => (
                <Findings
                  key={i}
                  index={i}
                  text={n.cases[i] ?? { error: "", cause: "", next: "" }}
                  timing={timings[i] ?? finished}
                  on={i === active}
                  mode={i === active ? mode : "still"}
                />
              ))}
            </div>
          </div>

          {/* The fold, with its two staples. */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-24 -translate-x-1/2 bg-[linear-gradient(to_right,transparent,color-mix(in_oklab,var(--foreground)_6%,transparent)_42%,color-mix(in_oklab,var(--foreground)_13%,transparent)_50%,color-mix(in_oklab,var(--foreground)_6%,transparent)_58%,transparent)] lg:block"
          />
          <span
            aria-hidden
            className="absolute left-1/2 top-[24%] hidden h-9 w-[3px] -translate-x-1/2 rounded-full bg-muted-foreground/50 lg:block"
          />
          <span
            aria-hidden
            className="absolute bottom-[24%] left-1/2 hidden h-9 w-[3px] -translate-x-1/2 rounded-full bg-muted-foreground/50 lg:block"
          />
        </div>
        <Connector active={active} locale={locale} timing={timing} mode={mode} />
      </div>

      <p className="type-small mt-5 max-w-[75ch] text-muted-foreground">{n.caption}</p>
    </div>
  );
}
