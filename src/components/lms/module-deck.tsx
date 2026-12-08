import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Flag,
  Lightbulb,
  ListChecks,
  Maximize2,
  Minimize2,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";

import robotSearch from "@/assets/robot-search.png";
import robotTablet from "@/assets/robot-tablet.png";
import robotTrophy from "@/assets/robot-trophy.png";
import robotWave from "@/assets/robot-wave.png";
import type {
  DeckCover,
  DeckFinal,
  DeckGuide,
  DeckPractice,
  DeckRobot,
  DeckSlide,
  DeckTheory,
} from "@/content/types";
import { at, cardLabel, chip, panel } from "@/components/lms/deck-parts";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const robots: Record<DeckRobot, string> = {
  wave: robotWave,
  search: robotSearch,
  tablet: robotTablet,
  trophy: robotTrophy,
};

const control =
  "press inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-deck-line bg-deck-card text-deck-ink transition-colors duration-150 hover:border-deck-ink disabled:pointer-events-none disabled:opacity-30";
export function Robot({ robot, className }: { robot: DeckRobot; className?: string }) {
  return (
    <img
      src={robots[robot]}
      alt=""
      width={1024}
      height={1024}
      draggable={false}
      className={cn("pointer-events-none select-none object-contain", className)}
    />
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="deck-eyebrow flex items-center gap-[0.7em] font-semibold uppercase tracking-[0.08em] text-deck-accent">
      <span aria-hidden className="h-[2px] w-[1.8em] shrink-0 rounded-full bg-deck-accent" />
      {children}
    </p>
  );
}

export function PanelTitle({ Icon, children }: { Icon: LucideIcon; children: ReactNode }) {
  return (
    <p className="deck-small flex items-center gap-[0.6em] font-semibold uppercase tracking-[0.08em] text-deck-accent">
      <span className="flex size-[2.1em] shrink-0 items-center justify-center rounded-lg bg-deck-accent/10">
        <Icon className="size-[1.15em]" />
      </span>
      {children}
    </p>
  );
}

function CoverSlide({ slide, onGo }: { slide: DeckCover; onGo: (stop: number) => void }) {
  return (
    <div className="deck-slide deck-pad relative flex flex-1 flex-col justify-center">
      {/* The picture ends at the robot's legs, so it stands on the bottom edge. */}
      <Robot
        robot={slide.robot}
        className="absolute bottom-0 right-[1%] hidden h-[88%] w-auto @3xl:block"
      />
      <div className="relative @3xl:max-w-[58%]">
        <Robot robot={slide.robot} className="mb-3 size-28 @3xl:hidden" />
        <Eyebrow>{slide.eyebrow}</Eyebrow>
        <h3 className="deck-title mt-[0.35em] text-balance font-display font-bold">
          {slide.title}
        </h3>
        <p className="deck-lead mt-[0.7em] text-deck-muted">{slide.lead}</p>

        <div className="deck-body relative mt-[clamp(1.25rem,calc(var(--u)*2.6),5rem)]">
          <span
            aria-hidden
            className="absolute left-[1.2em] top-[1.2em] hidden h-[2px] w-[calc(75%+0.9em)] -translate-y-1/2 bg-deck-line @3xl:block"
          >
            <span className="deck-draw block h-full bg-deck-accent" />
          </span>
          <ol className="relative grid gap-x-[1.2em] gap-y-3 @3xl:grid-cols-4">
            {slide.route.map((stop, i) => {
              const last = i === slide.route.length - 1;
              return (
                <li key={stop.label} className="deck-rise" style={at(i + 1)}>
                  <button
                    type="button"
                    onClick={() => onGo(i)}
                    className="press group flex w-full items-start gap-[0.8em] rounded-xl text-left @3xl:flex-col @3xl:gap-[0.6em]"
                  >
                    <span
                      className={cn(
                        "flex size-[2.4em] shrink-0 items-center justify-center rounded-full border-2 border-deck-accent font-display font-bold transition-colors duration-150 group-hover:bg-deck-accent group-hover:text-deck-accent-ink",
                        last
                          ? "bg-deck-accent text-deck-accent-ink"
                          : "bg-deck-bg text-deck-accent",
                      )}
                    >
                      {last ? <Flag className="size-[1em]" /> : i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="deck-small block font-semibold uppercase tracking-[0.06em] text-deck-accent">
                        {stop.label}
                      </span>
                      <span className="mt-[0.1em] block font-display font-semibold leading-tight">
                        {stop.title}
                      </span>
                      <span className="deck-small mt-[0.35em] block text-deck-muted">
                        {stop.text}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}

// The top of a lesson slide: its number and title, and a dark card the robot leans out of.
function LessonHeader({
  slide,
  order,
  children,
}: {
  slide: DeckTheory | DeckPractice | DeckGuide;
  order: number;
  children: ReactNode;
}) {
  return (
    <header className="deck-gap grid items-end @3xl:grid-cols-[minmax(0,1fr)_minmax(0,45%)]">
      <div className="flex min-w-0 items-end gap-[calc(var(--u)*1.6)] @3xl:pb-[calc(var(--u)*1.2)]">
        <span
          aria-hidden
          className="deck-num hidden shrink-0 font-display font-bold text-deck-line @3xl:block"
        >
          {String(order).padStart(2, "0")}
        </span>
        <div className="min-w-0">
          <Eyebrow>{slide.eyebrow}</Eyebrow>
          <h3 className="deck-heading mt-[0.4em] text-balance font-display font-bold">
            {slide.title}
          </h3>
        </div>
      </div>
      <aside className="relative flex min-h-[calc(var(--u)*13)] flex-col justify-center rounded-2xl bg-deck-ink py-[clamp(0.8rem,calc(var(--u)*1.3),2rem)] pl-[clamp(5.6rem,calc(var(--u)*14),22rem)] pr-[clamp(0.9rem,calc(var(--u)*1.5),2.25rem)] text-deck-bg @3xl:mt-[calc(var(--u)*2)]">
        <Robot
          robot={slide.robot}
          className="absolute bottom-0 -left-[calc(var(--u)*0.5)] size-[clamp(6rem,calc(var(--u)*15),24rem)]"
        />
        {children}
      </aside>
    </header>
  );
}

// The line that leads into the next slide, so the deck reads as one chain.
function Onward({
  text,
  onNext,
  children,
}: {
  text: string;
  onNext: () => void;
  children?: ReactNode;
}) {
  const { t } = useI18n();
  return (
    <footer className="deck-body flex flex-wrap items-center gap-x-[1.2em] gap-y-3">
      <button
        type="button"
        onClick={onNext}
        className="press group flex min-h-11 min-w-0 flex-1 basis-64 items-center gap-[0.8em] rounded-xl text-left"
      >
        <span className="flex size-[2.4em] shrink-0 items-center justify-center rounded-full bg-deck-accent text-deck-accent-ink transition-transform duration-150 ease-out group-hover:translate-x-0.5">
          <ArrowRight className="size-[1.1em]" />
        </span>
        <span className="min-w-0">
          <span className="font-semibold text-deck-accent">{t.module.deck.onward}</span>{" "}
          <span className="text-deck-muted">{text}</span>
        </span>
      </button>
      {children}
    </footer>
  );
}

function TheorySlide({
  slide,
  order,
  onNext,
}: {
  slide: DeckTheory;
  order: number;
  onNext: () => void;
}) {
  const { t } = useI18n();
  return (
    <div className="deck-slide deck-pad deck-gap grid flex-1 grid-rows-[auto_1fr_auto]">
      <LessonHeader slide={slide} order={order}>
        <p className={cardLabel}>{t.module.deck.why}</p>
        <p className="deck-stat mt-[0.15em] whitespace-nowrap font-display font-bold">
          {slide.hook.value}
        </p>
        <p className="deck-small mt-[0.5em] font-medium">{slide.hook.text}</p>
        <p className="deck-small mt-[0.3em] opacity-65">{slide.hook.source}</p>
      </LessonHeader>

      <ol className="deck-gap grid @3xl:grid-cols-2">
        {slide.ideas.map((idea, i) => (
          <li
            key={idea.term}
            className={cn(panel, "deck-rise deck-body flex gap-[0.8em] bg-deck-card")}
            style={at(i + 1)}
          >
            <span className={chip}>
              <span className="text-[0.75em]">{i + 1}</span>
            </span>
            <div className="min-w-0">
              <p className="font-display font-semibold">{idea.term}</p>
              <p className="mt-[0.25em] text-deck-muted">{idea.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <Onward text={slide.next} onNext={onNext} />
    </div>
  );
}

function PracticeSlide({
  slide,
  order,
  onNext,
}: {
  slide: DeckPractice;
  order: number;
  onNext: () => void;
}) {
  const { t } = useI18n();
  const deck = t.module.deck;
  return (
    <div className="deck-slide deck-pad deck-gap grid flex-1 grid-rows-[auto_1fr_auto]">
      <LessonHeader slide={slide} order={order}>
        <p className={cardLabel}>{deck.result}</p>
        <p className="deck-body mt-[0.4em] font-medium">{slide.result}</p>
      </LessonHeader>

      <div className="deck-gap grid @3xl:grid-cols-[minmax(0,11fr)_minmax(0,9fr)]">
        <section className={cn(panel, "deck-rise bg-deck-card")} style={at(1)}>
          <PanelTitle Icon={ListChecks}>{deck.practice}</PanelTitle>
          <ol className="deck-body mt-[0.9em] space-y-[0.7em]">
            {slide.steps.map((step, i) => (
              <li key={step.title} className="flex gap-[0.7em]">
                <span className={chip}>
                  <span className="text-[0.75em]">{i + 1}</span>
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{step.title}</span>
                  <span className="deck-small mt-[0.15em] block text-deck-muted">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className={cn(panel, "deck-rise deck-paper")} style={at(2)}>
          <PanelTitle Icon={Lightbulb}>{deck.example}</PanelTitle>
          <p className="deck-body mt-[0.9em] font-medium">{slide.example.text}</p>
          <dl className="deck-body mt-[0.8em] space-y-[0.5em]">
            <div className="flex gap-[0.6em]">
              <dt className="flex size-[1.5em] shrink-0 items-center justify-center rounded-full bg-deck-wrong/10 text-deck-wrong">
                <X className="size-[0.95em]" strokeWidth={3} />
                <span className="sr-only">{deck.wrong}</span>
              </dt>
              <dd className="min-w-0 text-deck-muted line-through decoration-deck-wrong/70">
                {slide.example.wrong}
              </dd>
            </div>
            <div className="flex gap-[0.6em]">
              <dt className="flex size-[1.5em] shrink-0 items-center justify-center rounded-full bg-deck-right/10 text-deck-right">
                <Check className="size-[0.95em]" strokeWidth={3} />
                <span className="sr-only">{deck.right}</span>
              </dt>
              <dd className="min-w-0 font-medium">{slide.example.right}</dd>
            </div>
          </dl>
        </section>
      </div>

      <Onward text={slide.next} onNext={onNext}>
        <Link
          to="/lesson/$lessonId"
          params={{ lessonId: slide.lessonId }}
          className="press inline-flex min-h-[max(2.75rem,2.6em)] items-center gap-[0.5em] rounded-full bg-deck-ink px-[1.3em] font-semibold text-deck-bg transition-colors duration-150 hover:bg-deck-ink/85"
        >
          {deck.openLesson}
          <ArrowRight className="size-[1.1em]" />
        </Link>
      </Onward>
    </div>
  );
}

// A reference slide: the tools of one area side by side and the rule that sums them up.
function GuideSlide({
  slide,
  order,
  onNext,
}: {
  slide: DeckGuide;
  order: number;
  onNext: () => void;
}) {
  const { t } = useI18n();
  return (
    <div className="deck-slide deck-pad deck-gap grid flex-1 grid-rows-[auto_1fr_auto]">
      <LessonHeader slide={slide} order={order}>
        <p className={cardLabel}>{t.module.deck.rule}</p>
        <p className="deck-body mt-[0.4em] font-medium">{slide.rule}</p>
      </LessonHeader>

      <div className="min-w-0">
        <p className="deck-body max-w-[70ch] text-deck-muted">{slide.lead}</p>
        <ul className="deck-gap mt-[0.9em] grid @3xl:grid-cols-2">
          {slide.items.map((item, i) => (
            <li
              key={item.name}
              className={cn(panel, "deck-rise flex flex-col bg-deck-card")}
              style={at(i + 1)}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-[0.8em] gap-y-[0.3em]">
                <p className="deck-body font-display font-semibold">{item.name}</p>
                <span className="deck-small rounded-full bg-deck-accent/15 px-[0.7em] py-[0.15em] font-semibold text-deck-accent">
                  {item.tag}
                </span>
              </div>
              <p className="deck-small mt-[0.35em] text-deck-muted">{item.text}</p>
              <ul className="deck-small mt-[0.5em] space-y-[0.25em]">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-[0.5em]">
                    <Check
                      aria-hidden
                      className="mt-[0.2em] size-[1em] shrink-0 text-deck-right"
                      strokeWidth={3}
                    />
                    <span className="min-w-0">{point}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      <Onward text={slide.next} onNext={onNext} />
    </div>
  );
}

function FinalSlide({ slide }: { slide: DeckFinal }) {
  const { t } = useI18n();
  const deck = t.module.deck;
  return (
    <div className="deck-slide deck-pad flex flex-1 flex-col justify-center">
      <div className="grid items-center gap-x-[calc(var(--u)*2)] gap-y-2 @3xl:grid-cols-[minmax(0,1fr)_auto]">
        <Robot
          robot={slide.robot}
          className="size-[clamp(7rem,calc(var(--u)*21),34rem)] @3xl:order-last"
        />
        <div className="min-w-0">
          <Eyebrow>{slide.eyebrow}</Eyebrow>
          <h3 className="deck-title mt-[0.35em] text-balance font-display font-bold">
            {slide.title}
          </h3>
          <p className="deck-lead mt-[0.7em] max-w-[52ch] text-deck-muted">{slide.lead}</p>
        </div>
      </div>

      {/* Each part is as wide as its share of the points. */}
      <ol className="mt-[clamp(1rem,calc(var(--u)*1.6),3rem)] grid grid-cols-2 gap-2 @3xl:flex @3xl:gap-[calc(var(--u)*0.9)]">
        {slide.parts.map((part, i) => (
          <li
            key={part.title}
            style={{ ...at(i + 1), flexGrow: part.points, flexBasis: 0 }}
            className={cn(panel, "deck-rise min-w-0 bg-deck-card")}
          >
            <span aria-hidden className="block h-1 rounded-full bg-deck-accent" />
            <p className="mt-[clamp(0.5rem,calc(var(--u)*0.8),1.5rem)] flex items-baseline gap-[0.4em]">
              <span className="deck-stat font-display font-bold text-deck-accent">
                {part.points}
              </span>
              <span className="deck-small font-semibold text-deck-muted">
                {deck.points(part.points)}
              </span>
            </p>
            <p className="deck-body mt-[0.5em] font-display font-semibold leading-tight">
              {part.title}
            </p>
            <p className="deck-small mt-[0.35em] text-deck-muted">{part.text}</p>
          </li>
        ))}
      </ol>

      <p className="deck-body mt-[clamp(0.9rem,calc(var(--u)*1.4),2.5rem)] w-fit rounded-2xl bg-deck-ink px-[1em] py-[0.7em] text-deck-bg">
        <span className="font-semibold text-deck-glow">{deck.onward}</span>{" "}
        <span className="font-medium">{slide.next}</span>
      </p>
    </div>
  );
}

// The kinds this file draws; any other kind (a lesson slide) is drawn by `renderSlide`.
const moduleKinds = new Set(["cover", "theory", "practice", "guide", "final"]);

export function ModuleDeck({
  slides,
  label,
  renderSlide,
}: {
  slides: readonly DeckSlide[];
  // What screen readers call the deck; a module's presentation by default.
  label?: string;
  renderSlide?: (slide: DeckSlide, onNext: () => void) => ReactNode;
}) {
  const { t } = useI18n();
  const deck = t.module.deck;
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const swipeFrom = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [native, setNative] = useState(false);
  // Phones without the Fullscreen API get the same result from a fixed layer over the page.
  const [overlay, setOverlay] = useState(false);
  const full = native || overlay;

  const go = useCallback(
    (next: number) => setIndex(Math.max(0, Math.min(slides.length - 1, next))),
    [slides.length],
  );

  useEffect(() => {
    const sync = () => {
      const entered = document.fullscreenElement === root.current;
      setNative(entered);
      if (entered) setOverlay(false);
    };
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  // The next slide's picture is fetched ahead, so it is there when the slide opens.
  useEffect(() => {
    const next = slides[index + 1];
    if (!next) return;
    const image = new Image();
    image.src = robots[next.robot];
  }, [index, slides]);

  // A new slide starts from its top: on a phone the reader was at the end of the previous one.
  useEffect(() => {
    if (!moved.current) {
      moved.current = true;
      return;
    }
    stage.current?.scrollTo({ top: 0 });
    const element = root.current;
    if (element && element.getBoundingClientRect().top < 0) {
      element.scrollIntoView({ block: "start" });
    }
  }, [index]);

  const toggle = () => {
    if (native) {
      void document.exitFullscreen();
      return;
    }
    if (overlay) {
      setOverlay(false);
      return;
    }
    const element = root.current;
    const openOverlay = () => {
      setOverlay(true);
      element?.focus();
    };
    if (!element || !document.fullscreenEnabled) {
      openOverlay();
      return;
    }
    // Some embedded browsers neither enter full screen nor report a failure.
    const fallback = window.setTimeout(openOverlay, 600);
    element.requestFullscreen().then(
      () => {
        window.clearTimeout(fallback);
        element.focus();
      },
      () => {
        window.clearTimeout(fallback);
        openOverlay();
      },
    );
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.code === "ArrowRight" || event.code === "PageDown") go(index + 1);
    else if (event.code === "ArrowLeft" || event.code === "PageUp") go(index - 1);
    else if (event.code === "Home") go(0);
    else if (event.code === "End") go(slides.length - 1);
    else if (event.code === "KeyF") toggle();
    else if (event.code === "Escape" && overlay) setOverlay(false);
    else return;
    event.preventDefault();
  };

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    swipeFrom.current = event.pointerType === "touch" ? event.clientX : null;
  };
  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    if (swipeFrom.current === null) return;
    const distance = event.clientX - swipeFrom.current;
    swipeFrom.current = null;
    if (Math.abs(distance) > 50) go(index + (distance < 0 ? 1 : -1));
  };

  const slide = slides[index];
  if (!slide) return null;

  // Slides that share a name form one chapter: the cover, each lesson and the final slide.
  const chapters = slides.reduce<{ nav: string; first: number }[]>(
    (list, item, i) =>
      list.some((chapter) => chapter.nav === item.nav)
        ? list
        : [...list, { nav: item.nav, first: i }],
    [],
  );
  const chapter = chapters.findIndex((item) => item.nav === slide.nav);
  const next = () => go(index + 1);

  // In full screen the unit also follows the height left above the controls,
  // so a slide designed 100 units wide and up to 56 tall fits any screen.
  const size = {
    "--u": full ? "min(1vw, calc((100dvh - 4.5rem) / 56))" : "1cqw",
  } as CSSProperties;
  const FullIcon = full ? Minimize2 : Maximize2;

  return (
    <section
      ref={root}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label={label ?? deck.label}
      onKeyDown={onKeyDown}
      className={cn(
        "@container relative isolate flex scroll-mt-20 flex-col overflow-hidden bg-deck-bg text-deck-ink outline-none focus-visible:ring-2 focus-visible:ring-deck-accent",
        full ? "h-dvh w-screen" : "rounded-3xl border border-deck-line",
        overlay && "fixed inset-0 z-[100]",
      )}
    >
      <div aria-hidden className="h-[3px] w-full shrink-0 bg-deck-line">
        <div
          className="h-full bg-deck-accent transition-[width] duration-200 ease-out"
          style={{ width: `${(((index + 1) / slides.length) * 100).toFixed(2)}%` }}
        />
      </div>

      <div
        ref={stage}
        style={size}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        className={cn(
          "flex touch-pan-y flex-col",
          full
            ? "min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]"
            : "min-h-[34rem] @3xl:min-h-[56.25cqw]",
        )}
      >
        <div
          key={index}
          role="group"
          aria-roledescription="slide"
          aria-label={deck.slide(index + 1, slides.length)}
          aria-live="polite"
          className="flex flex-1 flex-col"
        >
          {slide.kind === "cover" && (
            <CoverSlide slide={slide} onGo={(stop) => go(chapters[stop + 1]?.first ?? index)} />
          )}
          {slide.kind === "theory" && <TheorySlide slide={slide} order={chapter} onNext={next} />}
          {slide.kind === "practice" && (
            <PracticeSlide slide={slide} order={chapter} onNext={next} />
          )}
          {slide.kind === "guide" && <GuideSlide slide={slide} order={chapter} onNext={next} />}
          {slide.kind === "final" && <FinalSlide slide={slide} />}
          {!moduleKinds.has(slide.kind) && renderSlide?.(slide, next)}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 border-t border-deck-line px-3 py-3 sm:px-5">
        <button
          type="button"
          aria-label={deck.previous}
          title={deck.previous}
          disabled={index === 0}
          onClick={() => go(index - 1)}
          className={control}
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          aria-label={deck.next}
          title={deck.next}
          disabled={index === slides.length - 1}
          onClick={next}
          className={control}
        >
          <ChevronRight className="size-5" />
        </button>
        <span className="ml-1 whitespace-nowrap text-sm font-semibold tabular-nums">
          {index + 1} / {slides.length}
        </span>

        <div className="mx-auto hidden min-w-0 items-center gap-1 overflow-x-auto [scrollbar-width:none] @3xl:flex">
          {chapters.map((item, i) => (
            <button
              key={item.nav}
              type="button"
              aria-current={i === chapter ? "true" : undefined}
              onClick={() => go(item.first)}
              className={cn(
                "press min-h-9 whitespace-nowrap rounded-full px-3 text-sm font-semibold transition-colors duration-150",
                i === chapter
                  ? "bg-deck-accent text-deck-accent-ink"
                  : "text-deck-muted hover:bg-deck-line/60 hover:text-deck-ink",
              )}
            >
              {item.nav}
            </button>
          ))}
        </div>

        {/* Only where the chapter bar still has room for up to 8 chapters. */}
        <span className="ml-auto hidden text-xs text-deck-muted @7xl:mr-2 @7xl:ml-0 @7xl:inline">
          {deck.hint}
        </span>
        <button
          type="button"
          onClick={toggle}
          aria-label={full ? deck.exitFullscreen : deck.fullscreen}
          title={full ? deck.exitFullscreen : deck.fullscreen}
          className={cn(
            control,
            "ml-auto shrink-0 whitespace-nowrap border-deck-ink bg-deck-ink px-4 text-sm font-semibold text-deck-bg hover:bg-deck-ink/85 @3xl:ml-0",
          )}
        >
          <FullIcon className="size-4 shrink-0" />
          {/* Beside a chapter bar that is short of room, the button keeps only its icon. */}
          <span className="@3xl:hidden @6xl:inline">
            {full ? deck.exitFullscreen : deck.fullscreen}
          </span>
        </button>
      </div>
    </section>
  );
}
