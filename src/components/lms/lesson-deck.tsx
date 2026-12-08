// A lesson's own presentation (the Презентация tab of a Proto AI lesson). It runs on the module
// decks' player (module-deck.tsx: keyboard, swipes, full screen, chapters) and draws the slides
// made for a lesson: a title, a headline number, points, a route of steps, a comparison, a formula,
// scores, a timeline, a chain of "why", a quote, three outcomes, the tasks and a summary; then a
// filled card, a calculation, kinds side by side, a search funnel, a matrix, three overlapping
// conditions, a claim with its evidence, the odds of what comes next and ideas inside one another.
// Sizes follow the deck's unit (--u), so a slide fits the page and a projector alike.
import { ArrowRight, Check, Flag, Home, Lightbulb, Quote, School, Target, X } from "lucide-react";
import { Fragment, type CSSProperties, type ReactNode } from "react";

import { at, chip, panel } from "@/components/lms/deck-parts";
import { Eyebrow, ModuleDeck, PanelTitle, Robot } from "@/components/lms/module-deck";
import type { DeckLessonSlide, DeckMark, DeckSlide } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const lessonKinds = new Set<string>([
  "lesson-title",
  "stat",
  "points",
  "route",
  "compare",
  "formula",
  "scores",
  "timeline",
  "chain",
  "quote",
  "outcomes",
  "tasks",
  "summary",
  "form",
  "equation",
  "cards",
  "funnel",
  "matrix",
  "venn",
  "evidence",
  "bars",
  "nest",
]);

// The colours of the matrix marks: good, partly, poor and could not check.
const markClass: Readonly<Record<DeckMark, string>> = {
  "+": "bg-deck-right/15 text-deck-right",
  "±": "bg-deck-accent/10 text-deck-accent",
  "−": "bg-deck-wrong/10 text-deck-wrong",
  "?": "bg-deck-line text-deck-muted",
};

// Three circles of radius 12 in a box 40 wide and 38 tall: two side by side and one below them, so
// that all three overlap around (20, 16.6). The chips sit where a circle overlaps no other.
const vennCircles = [
  { cx: 12, cy: 12, chip: { left: "13%", top: "24%" } },
  { cx: 28, cy: 12, chip: { left: "87%", top: "24%" } },
  { cx: 20, cy: 25.86, chip: { left: "50%", top: "87%" } },
] as const;

const isLessonSlide = (slide: DeckSlide): slide is DeckLessonSlide => lessonKinds.has(slide.kind);

export function LessonDeck({ slides, label }: { slides: readonly DeckSlide[]; label: string }) {
  return (
    <ModuleDeck
      slides={slides}
      label={label}
      renderSlide={(slide) => (isLessonSlide(slide) ? <LessonSlide slide={slide} /> : null)}
    />
  );
}

// The dark line at the bottom of a slide: the rule to remember, the result or what comes next.
function Banner({ label, children }: { label: string; children: ReactNode }) {
  return (
    <p className="deck-body w-fit max-w-full rounded-2xl bg-deck-ink px-[1em] py-[0.7em] text-deck-bg">
      <span className="font-semibold text-deck-glow">{label}</span>{" "}
      <span className="font-medium">{children}</span>
    </p>
  );
}

// A slide with a heading, a body and an optional line at the bottom; the robot is optional.
function Frame({
  slide,
  robot = false,
  footer,
  children,
}: {
  slide: DeckLessonSlide;
  robot?: boolean;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="deck-slide deck-pad deck-gap grid flex-1 grid-rows-[auto_1fr_auto]">
      <header className="flex items-end justify-between gap-[calc(var(--u)*2)]">
        <div className="min-w-0">
          <Eyebrow>{slide.eyebrow}</Eyebrow>
          <h3 className="deck-heading mt-[0.4em] text-balance font-display font-bold">
            {slide.title}
          </h3>
        </div>
        {robot && (
          <Robot
            robot={slide.robot}
            className="hidden size-[clamp(5rem,calc(var(--u)*11),17rem)] shrink-0 @3xl:block"
          />
        )}
      </header>
      {/* A short slide sits in the middle of the space between the title and the bottom line. */}
      <div className="min-w-0 self-center">{children}</div>
      {footer ?? <span />}
    </div>
  );
}

function StepNumber({ value, accent }: { value: number; accent?: boolean }) {
  return (
    <span
      className={cn(
        "flex size-[2.2em] shrink-0 items-center justify-center rounded-full font-display font-bold",
        accent
          ? "bg-deck-accent text-deck-accent-ink"
          : "border-2 border-deck-accent text-deck-accent",
      )}
    >
      {value}
    </span>
  );
}

// One value of a calculation: the number and what it counts. A final result is filled; a result the
// next line goes on from only has the accent border.
function Term({
  value,
  label,
  result,
  final,
  order,
}: {
  value: string;
  label: string;
  result?: boolean;
  final?: boolean;
  order: number;
}) {
  return (
    <div
      className={cn(
        panel,
        "deck-rise flex flex-1 flex-col justify-center",
        !result && "bg-deck-card",
        result && !final && "border-deck-accent bg-deck-accent/[0.07]",
        result && final && "border-deck-accent bg-deck-accent text-deck-accent-ink",
      )}
      style={at(order)}
    >
      <p className="deck-stat whitespace-nowrap font-display font-bold">{value}</p>
      <p
        className={cn(
          "deck-small mt-[0.4em]",
          result && final ? "text-deck-accent-ink/85" : "text-deck-muted",
        )}
      >
        {label}
      </p>
    </div>
  );
}

function Operator({ children }: { children: string }) {
  return (
    <span className="deck-stat shrink-0 self-center font-display font-bold text-deck-accent">
      {children}
    </span>
  );
}

function LessonSlide({ slide }: { slide: DeckLessonSlide }) {
  const { t, lms } = useI18n();
  const deck = t.module.deck;
  const rule = (text: string | undefined) => text && <Banner label={deck.rule}>{text}</Banner>;

  switch (slide.kind) {
    case "lesson-title":
      return (
        <div className="deck-slide deck-pad relative flex flex-1 flex-col justify-center">
          {/* The picture ends at the robot's legs, so it stands on the bottom edge. */}
          <Robot
            robot={slide.robot}
            className="absolute bottom-0 right-[2%] hidden h-[82%] w-auto @3xl:block"
          />
          {/* Narrow enough that a long title or lead never runs under the robot's raised hand. */}
          <div className="relative @3xl:max-w-[54%]">
            <Robot robot={slide.robot} className="mb-3 size-28 @3xl:hidden" />
            <Eyebrow>{slide.eyebrow}</Eyebrow>
            <h3 className="deck-title mt-[0.35em] text-balance font-display font-bold">
              {slide.title}
            </h3>
            <p className="deck-lead mt-[0.7em] text-deck-muted">{slide.lead}</p>
            <ul className="deck-body mt-[clamp(1rem,calc(var(--u)*2.4),4rem)] flex flex-wrap gap-[0.6em]">
              {slide.meta.map((item, i) => (
                <li
                  key={item}
                  className="deck-rise rounded-full border border-deck-line bg-deck-card px-[0.9em] py-[0.35em] font-semibold"
                  style={at(i + 1)}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      );

    case "stat":
      return (
        <Frame
          slide={slide}
          footer={
            slide.note && (
              <p className="deck-body flex max-w-[70ch] items-start gap-[0.6em] text-deck-muted">
                <Lightbulb className="mt-[0.15em] size-[1.1em] shrink-0 text-deck-accent" />
                {slide.note}
              </p>
            )
          }
        >
          <div className="deck-gap grid items-center @3xl:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
            <div className="deck-rise" style={at(1)}>
              <p className="font-display text-[clamp(3.5rem,calc(var(--u)*12),15rem)] font-bold leading-none tracking-[-0.04em] text-deck-accent">
                {slide.value}
              </p>
              <p className="deck-lead mt-[0.5em] font-medium">{slide.text}</p>
              <p className="deck-small mt-[0.4em] text-deck-muted">{slide.source}</p>
            </div>
            <ul className="deck-gap grid">
              {slide.facts.map((fact, i) => (
                <li
                  key={fact.label}
                  className={cn(panel, "deck-rise bg-deck-card")}
                  style={at(i + 2)}
                >
                  <p className="deck-stat font-display font-bold">{fact.value}</p>
                  <p className="deck-small mt-[0.35em] text-deck-muted">{fact.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </Frame>
      );

    case "points":
      return (
        <Frame slide={slide} robot footer={rule(slide.rule)}>
          {slide.lead && <p className="deck-body max-w-[70ch] text-deck-muted">{slide.lead}</p>}
          <ol className={cn("deck-gap grid @3xl:grid-cols-2", slide.lead && "mt-[0.8em]")}>
            {slide.items.map((item, i) => (
              <li
                key={item.term}
                className={cn(panel, "deck-rise deck-body flex gap-[0.8em] bg-deck-card")}
                style={at(i + 1)}
              >
                <span className={chip}>
                  <span className="text-[0.75em]">{i + 1}</span>
                </span>
                <div className="min-w-0">
                  <p className="font-display font-semibold">{item.term}</p>
                  <p className="mt-[0.25em] text-deck-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Frame>
      );

    case "route":
      return (
        <Frame slide={slide} footer={rule(slide.rule)}>
          {slide.lead && <p className="deck-body max-w-[70ch] text-deck-muted">{slide.lead}</p>}
          <ol
            className={cn(
              "deck-gap grid @3xl:auto-cols-fr @3xl:grid-flow-col",
              slide.lead && "mt-[0.9em]",
            )}
          >
            {slide.items.map((item, i) => {
              const here = slide.current === i;
              return (
                <li
                  key={item.title}
                  className={cn(
                    panel,
                    "deck-rise flex flex-col",
                    here ? "border-deck-accent bg-deck-accent/[0.07]" : "bg-deck-card",
                  )}
                  style={at(i + 1)}
                >
                  <span className="flex items-center justify-between gap-[0.6em]">
                    <StepNumber value={i + 1} accent={here} />
                    <span className="deck-small rounded-full bg-deck-accent/10 px-[0.7em] py-[0.15em] font-semibold text-deck-accent">
                      {here ? lms.engineering.hero.here : item.tag}
                    </span>
                  </span>
                  <p className="deck-body mt-[0.7em] font-display font-semibold leading-tight">
                    {item.title}
                  </p>
                  <p className="deck-small mt-[0.35em] text-deck-muted">{item.text}</p>
                </li>
              );
            })}
          </ol>
        </Frame>
      );

    case "compare": {
      const topic = slide.rows.some((row) => row.topic);
      const columns = topic
        ? "@3xl:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,4fr)]"
        : "@3xl:grid-cols-2";
      return (
        <Frame slide={slide} footer={rule(slide.rule)}>
          <div className={cn(panel, "deck-rise bg-deck-card")} style={at(1)}>
            <div
              className={cn(
                "deck-small hidden gap-x-[1.2em] font-semibold uppercase tracking-[0.06em] @3xl:grid",
                columns,
              )}
            >
              {topic && <span />}
              <span className="flex items-center gap-[0.5em] text-deck-wrong">
                <X className="size-[1.1em]" strokeWidth={3} />
                {slide.labels[0]}
              </span>
              <span className="flex items-center gap-[0.5em] text-deck-right">
                <Check className="size-[1.1em]" strokeWidth={3} />
                {slide.labels[1]}
              </span>
            </div>
            <ul className="divide-y divide-deck-line @3xl:mt-[0.5em]">
              {slide.rows.map((row) => (
                <li
                  key={row.bad}
                  className={cn("deck-body grid gap-x-[1.2em] gap-y-[0.35em] py-[0.65em]", columns)}
                >
                  {topic && <span className="font-display font-semibold">{row.topic}</span>}
                  <span className="flex gap-[0.5em] text-deck-muted">
                    <X
                      aria-label={slide.labels[0]}
                      className="mt-[0.2em] size-[1em] shrink-0 text-deck-wrong @3xl:hidden"
                      strokeWidth={3}
                    />
                    {row.bad}
                  </span>
                  <span className="flex gap-[0.5em] font-medium">
                    <Check
                      aria-label={slide.labels[1]}
                      className="mt-[0.2em] size-[1em] shrink-0 text-deck-right @3xl:hidden"
                      strokeWidth={3}
                    />
                    {row.good}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Frame>
      );
    }

    case "formula":
      return (
        <Frame slide={slide} robot footer={rule(slide.rule)}>
          <p className="deck-body flex flex-wrap items-baseline gap-[0.5em]">
            <span className="font-semibold text-deck-wrong">{deck.wrong}</span>
            <span className="text-deck-muted line-through decoration-deck-wrong/60">
              {slide.idea}
            </span>
          </p>
          <ol className="deck-gap mt-[0.9em] grid @3xl:auto-cols-fr @3xl:grid-flow-col">
            {slide.parts.map((part, i) => (
              <li
                key={part.label}
                className={cn(panel, "deck-rise relative bg-deck-card")}
                style={at(i + 1)}
              >
                <p className="deck-small font-semibold uppercase tracking-[0.06em] text-deck-accent">
                  {part.label}
                </p>
                <p className="deck-body mt-[0.35em] font-medium">{part.value}</p>
                {i < slide.parts.length - 1 && (
                  <ArrowRight
                    aria-hidden
                    className="absolute -right-[1.05em] top-1/2 z-10 hidden size-[1.2em] -translate-y-1/2 rounded-full bg-deck-bg text-deck-accent @3xl:block"
                  />
                )}
              </li>
            ))}
          </ol>
        </Frame>
      );

    case "scores":
      return (
        <Frame slide={slide} footer={rule(slide.rule)}>
          <div className={cn(panel, "deck-rise overflow-x-auto bg-deck-card")} style={at(1)}>
            <table className="deck-small w-full min-w-[34rem] border-collapse text-left">
              <thead>
                <tr>
                  <th />
                  {slide.criteria.map((criterion) => (
                    <th
                      key={criterion}
                      className="px-[0.4em] pb-[0.6em] text-center font-semibold text-deck-muted"
                    >
                      {criterion}
                    </th>
                  ))}
                  <th className="pb-[0.6em] pl-[0.8em] font-semibold text-deck-muted">
                    {slide.total}
                  </th>
                </tr>
              </thead>
              <tbody>
                {slide.items.map((item) => (
                  <tr key={item.name} className="border-t border-deck-line">
                    <th className="py-[0.7em] pr-[0.8em] font-display font-semibold text-deck-ink">
                      {item.name}
                    </th>
                    {item.scores.map((score, j) => (
                      <td key={`${item.name}-${j}`} className="px-[0.4em] text-center">
                        <span
                          className={cn(
                            "inline-flex size-[1.9em] items-center justify-center rounded-full font-bold",
                            score === 2
                              ? "bg-deck-right/15 text-deck-right"
                              : score === 1
                                ? "bg-deck-accent/10 text-deck-accent"
                                : "bg-deck-wrong/10 text-deck-wrong",
                          )}
                        >
                          {score}
                        </span>
                      </td>
                    ))}
                    <td
                      className={cn(
                        "pl-[0.8em] font-semibold",
                        item.pass ? "text-deck-right" : "text-deck-muted",
                      )}
                    >
                      {item.verdict}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Frame>
      );

    case "timeline":
      return (
        <Frame slide={slide} robot footer={rule(slide.rule)}>
          <ol className="deck-gap grid @3xl:auto-cols-fr @3xl:grid-flow-col">
            {slide.items.map((item, i) => (
              <li
                key={item.time}
                className={cn(panel, "deck-rise flex flex-col bg-deck-card")}
                style={at(i + 1)}
              >
                <span className="deck-small w-fit rounded-full bg-deck-accent px-[0.7em] py-[0.15em] font-bold tabular-nums text-deck-accent-ink">
                  {item.time}
                </span>
                <p className="deck-body mt-[0.6em] font-display font-semibold">{item.title}</p>
                <p className="deck-small mt-[0.35em] text-deck-muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </Frame>
      );

    case "chain":
      return (
        <Frame
          slide={slide}
          footer={
            <p className="deck-body flex w-fit max-w-full items-start gap-[0.6em] rounded-2xl bg-deck-ink px-[1em] py-[0.7em] font-medium text-deck-bg">
              <Flag className="mt-[0.15em] size-[1.1em] shrink-0 text-deck-glow" />
              {slide.end}
            </p>
          }
        >
          <ol className="space-y-[calc(var(--u)*0.7)]">
            {slide.items.map((item, i) => (
              // Each answer leads one step deeper, so the chain steps to the right.
              <li
                key={item.q}
                className="deck-rise deck-body grid items-center gap-x-[1em] gap-y-[0.3em] @3xl:ml-[calc(var(--u)*var(--step))] @3xl:grid-cols-[minmax(0,5fr)_auto_minmax(0,6fr)]"
                style={{ ...at(i + 1), "--step": i * 2 } as CSSProperties}
              >
                <span className={cn(panel, "bg-deck-card font-semibold")}>{item.q}</span>
                <ArrowRight
                  aria-hidden
                  className="hidden size-[1.2em] text-deck-accent @3xl:block"
                />
                <span className="text-deck-muted">{item.a}</span>
              </li>
            ))}
          </ol>
        </Frame>
      );

    case "quote":
      return (
        <Frame
          slide={slide}
          robot
          footer={
            slide.note && (
              <p className="deck-body flex max-w-[70ch] items-start gap-[0.6em] text-deck-muted">
                <Lightbulb className="mt-[0.15em] size-[1.1em] shrink-0 text-deck-accent" />
                {slide.note}
              </p>
            )
          }
        >
          <p className="deck-body w-fit rounded-full border border-deck-line bg-deck-card px-[1em] py-[0.4em] font-semibold text-deck-accent">
            {slide.template}
          </p>
          <blockquote
            className="deck-rise deck-lead mt-[0.9em] max-w-[60ch] border-l-4 border-deck-accent bg-deck-card py-[0.8em] pl-[1em] pr-[0.8em] font-display font-semibold"
            style={at(1)}
          >
            {slide.quote}
          </blockquote>
        </Frame>
      );

    case "outcomes":
      return (
        <Frame slide={slide} robot footer={rule(slide.rule)}>
          <ul className="deck-gap grid @3xl:grid-cols-3">
            {slide.items.map((item, i) => (
              <li
                key={item.title}
                className={cn(panel, "deck-rise bg-deck-card")}
                style={at(i + 1)}
              >
                <span
                  aria-hidden
                  className={cn(
                    "block h-1.5 rounded-full",
                    item.tone === "go"
                      ? "bg-deck-right"
                      : item.tone === "change"
                        ? "bg-deck-accent"
                        : "bg-deck-muted",
                  )}
                />
                <p className="deck-body mt-[0.8em] font-display font-semibold">{item.title}</p>
                <p className="deck-small mt-[0.35em] text-deck-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </Frame>
      );

    case "tasks":
      return (
        <Frame slide={slide} robot footer={<Banner label={deck.result}>{slide.result}</Banner>}>
          <div className="deck-gap grid @3xl:grid-cols-2">
            {slide.groups.map((group, g) => (
              <section
                key={group.title}
                className={cn(panel, "deck-rise bg-deck-card")}
                style={at(g + 1)}
              >
                <PanelTitle Icon={g === 0 ? School : Home}>{group.title}</PanelTitle>
                <ol className="deck-body mt-[0.8em] space-y-[0.55em]">
                  {group.items.map((item, i) => (
                    <li key={item} className="flex gap-[0.6em]">
                      <span className={chip}>
                        <span className="text-[0.75em]">{i + 1}</span>
                      </span>
                      <span className="min-w-0">{item}</span>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </Frame>
      );

    case "summary":
      return (
        <div className="deck-slide deck-pad flex flex-1 flex-col justify-center">
          <div className="grid items-center gap-x-[calc(var(--u)*2)] gap-y-2 @3xl:grid-cols-[minmax(0,1fr)_auto]">
            <Robot
              robot={slide.robot}
              className="size-[clamp(7rem,calc(var(--u)*18),30rem)] @3xl:order-last"
            />
            <div className="min-w-0">
              <Eyebrow>{slide.eyebrow}</Eyebrow>
              <h3 className="deck-title mt-[0.35em] text-balance font-display font-bold">
                {slide.title}
              </h3>
              <ul className="deck-body mt-[0.9em] space-y-[0.5em]">
                {slide.points.map((point, i) => (
                  <li key={point} className="deck-rise flex gap-[0.6em]" style={at(i + 1)}>
                    <Check
                      aria-hidden
                      className="mt-[0.2em] size-[1.1em] shrink-0 text-deck-right"
                      strokeWidth={3}
                    />
                    <span className="min-w-0">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-[clamp(0.9rem,calc(var(--u)*1.4),2.5rem)]">
            <Banner label={deck.onward}>{slide.next}</Banner>
          </div>
        </div>
      );

    case "form":
      return (
        <Frame slide={slide} footer={rule(slide.rule)}>
          <dl
            className={cn(panel, "deck-rise divide-y divide-deck-line bg-deck-card")}
            style={at(1)}
          >
            {slide.fields.map((field, i) => (
              // The label column has one width on every row, so the values line up.
              <div
                key={field.label}
                className="deck-rise grid gap-x-[1.2em] gap-y-[0.25em] py-[0.4em] first:pt-0 last:pb-0 @3xl:grid-cols-[calc(var(--u)*17)_minmax(0,1fr)_auto] @3xl:items-baseline"
                style={at(i + 2)}
              >
                <dt className="deck-small font-semibold uppercase tracking-[0.06em] text-deck-accent">
                  {field.label}
                </dt>
                {/* A card holds more text than a slide, so its values may get a little smaller
                    than body text on a narrow deck. */}
                <dd className="text-[clamp(0.8rem,calc(var(--u)*1.3),1.9rem)] font-medium leading-[1.35]">
                  {field.value}
                </dd>
                {field.source && (
                  <dd className="deck-small w-fit whitespace-nowrap rounded-full bg-deck-accent/10 px-[0.7em] py-[0.1em] font-semibold text-deck-accent">
                    {field.source}
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </Frame>
      );

    case "equation":
      return (
        <Frame slide={slide} robot footer={rule(slide.rule)}>
          {/* On a phone the tiles stack, so the lines need a clear gap between them. */}
          <ol className="space-y-[max(1.5rem,calc(var(--u)*1.2))]">
            {slide.lines.map((line, l) => {
              // A result the next line starts from is a step on the way, not the answer.
              const carried = slide.lines[l + 1]?.factors.some(
                (factor) => factor.value === line.result.value,
              );
              const first = slide.lines
                .slice(0, l)
                .reduce((count, before) => count + before.factors.length + 1, 1);
              return (
                <li
                  key={`${line.result.value}-${line.result.label}`}
                  className="flex flex-col gap-[0.6em] @3xl:flex-row @3xl:items-stretch"
                >
                  {line.factors.map((factor, f) => (
                    <Fragment key={`${factor.value}-${factor.label}`}>
                      {f > 0 && <Operator>{line.op ?? "×"}</Operator>}
                      <Term {...factor} order={first + f} />
                    </Fragment>
                  ))}
                  <Operator>{line.eq ?? "="}</Operator>
                  <Term
                    {...line.result}
                    result
                    final={!carried}
                    order={first + line.factors.length}
                  />
                </li>
              );
            })}
          </ol>
        </Frame>
      );

    case "cards":
      return (
        <Frame slide={slide} robot footer={rule(slide.rule)}>
          {slide.lead && <p className="deck-body max-w-[70ch] text-deck-muted">{slide.lead}</p>}
          <ul
            className={cn(
              "deck-gap grid @3xl:auto-cols-fr @3xl:grid-flow-col",
              slide.lead && "mt-[0.9em]",
            )}
          >
            {slide.items.map((item, i) => (
              <li
                key={item.title}
                className={cn(panel, "deck-rise flex flex-col bg-deck-card")}
                style={at(i + 1)}
              >
                <p className="deck-body font-display font-semibold leading-tight">{item.title}</p>
                <p className="deck-small mt-[0.35em] text-deck-muted">{item.text}</p>
                {/* The notes of all cards line up at the bottom. */}
                <span aria-hidden className="min-h-[0.8em] flex-1" />
                <p className="deck-small border-t border-deck-line pt-[0.6em] font-semibold text-deck-accent">
                  {slide.noteLabel && (
                    <span className="font-normal text-deck-muted">{slide.noteLabel}: </span>
                  )}
                  {item.note}
                </p>
              </li>
            ))}
          </ul>
        </Frame>
      );

    case "funnel": {
      const narrowest = slide.steps.length - 1;
      return (
        <Frame slide={slide} footer={rule(slide.rule)}>
          {slide.lead && <p className="deck-body max-w-[70ch] text-deck-muted">{slide.lead}</p>}
          <div
            className={cn(
              "deck-gap grid items-center @3xl:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]",
              slide.lead && "mt-[0.9em]",
            )}
          >
            {/* Each step is narrower than the one above it, as in a funnel. */}
            <ol className="grid justify-items-center gap-[calc(var(--u)*0.6)]">
              {slide.steps.map((step, i) => (
                <li
                  key={step.label}
                  className={cn(
                    "deck-rise flex flex-wrap items-baseline justify-center gap-x-[0.5em] rounded-2xl px-[1em] py-[0.55em] text-center",
                    i === narrowest
                      ? "bg-deck-accent text-deck-accent-ink"
                      : "bg-deck-accent/10 text-deck-ink",
                  )}
                  style={{ ...at(i + 1), width: `${100 - i * 18}%` }}
                >
                  <span className="deck-stat font-display font-bold tabular-nums">
                    {step.value}
                  </span>
                  <span className="deck-small font-semibold">{step.label}</span>
                </li>
              ))}
            </ol>
            <div
              className={cn(panel, "deck-rise overflow-x-auto bg-deck-card")}
              style={at(slide.steps.length + 1)}
            >
              <table className="deck-small w-full border-collapse text-left">
                <thead>
                  <tr className="text-deck-muted">
                    <th className="pb-[0.6em] pr-[0.8em] font-semibold">{slide.head[0]}</th>
                    <th className="pb-[0.6em] pr-[0.8em] font-semibold">{slide.head[1]}</th>
                    <th className="pb-[0.6em] pr-[0.6em] text-right font-semibold">
                      {slide.head[2]}
                    </th>
                    <th className="pb-[0.6em] text-right font-semibold">{slide.head[3]}</th>
                  </tr>
                </thead>
                <tbody>
                  {slide.log.map((row) => (
                    <tr key={row.source} className="border-t border-deck-line">
                      <th className="py-[0.6em] pr-[0.8em] font-display font-semibold">
                        {row.source}
                      </th>
                      <td className="py-[0.6em] pr-[0.8em] text-deck-muted">{row.query}</td>
                      <td className="pr-[0.6em] text-right tabular-nums">{row.found}</td>
                      <td className="text-right font-bold tabular-nums text-deck-accent">
                        {row.fit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Frame>
      );
    }

    case "matrix": {
      const focus = new Set(slide.focus ?? []);
      // The highlighted columns read as one band from the head to the last row.
      const band = (j: number) => focus.has(j) && "bg-deck-accent/[0.07]";
      return (
        <Frame slide={slide} footer={rule(slide.rule)}>
          <div className={cn(panel, "deck-rise overflow-x-auto bg-deck-card")} style={at(1)}>
            {/* Names and criteria stay on one line, so every row is as low as its marks. */}
            <table className="deck-small w-full min-w-[34rem] border-collapse whitespace-nowrap text-left">
              <thead>
                <tr>
                  <th className="pb-[0.6em] pr-[0.8em] font-semibold text-deck-muted">
                    {slide.corner}
                  </th>
                  {slide.columns.map((column, j) => (
                    <th
                      key={column}
                      className={cn(
                        "px-[0.5em] pb-[0.6em] pt-[0.4em] text-center font-semibold",
                        focus.has(j) ? "rounded-t-xl text-deck-accent" : "text-deck-muted",
                        band(j),
                      )}
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {slide.rows.map((row, r) => (
                  <tr key={row.name} className="border-t border-deck-line">
                    <th className="py-[0.25em] pr-[0.8em] font-display font-semibold text-deck-ink">
                      {row.name}
                    </th>
                    {row.marks.map((mark, j) => (
                      <td
                        key={slide.columns[j]}
                        className={cn(
                          "px-[0.5em] py-[0.25em] text-center",
                          band(j),
                          r === slide.rows.length - 1 && focus.has(j) && "rounded-b-xl",
                        )}
                      >
                        <span
                          className={cn(
                            "inline-flex size-[1.55em] items-center justify-center rounded-full font-bold",
                            markClass[mark],
                          )}
                        >
                          {mark}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="deck-small mt-[0.8em] text-deck-muted">{slide.legend}</p>
          </div>
          {slide.finding && (
            <p
              className="deck-rise deck-body mt-[0.8em] flex max-w-[75ch] items-start gap-[0.6em] font-semibold text-deck-accent"
              style={at(2)}
            >
              <Target className="mt-[0.15em] size-[1.1em] shrink-0" />
              {slide.finding}
            </p>
          )}
        </Frame>
      );
    }

    case "venn":
      return (
        <Frame slide={slide} footer={rule(slide.rule)}>
          <div className="deck-gap grid items-center @3xl:grid-cols-[minmax(0,4fr)_minmax(0,5fr)]">
            {/* The picture repeats the list beside it, so screen readers get the list only. */}
            <div
              aria-hidden
              className="deck-rise relative mx-auto aspect-[40/38] w-full max-w-[clamp(15rem,calc(var(--u)*34),52rem)]"
              style={at(1)}
            >
              <svg
                viewBox="-0.5 -0.5 41 39"
                className="absolute inset-0 size-full overflow-visible"
              >
                {vennCircles.map((circle) => (
                  <circle
                    key={`${circle.cx}-${circle.cy}`}
                    cx={circle.cx}
                    cy={circle.cy}
                    r={12}
                    className="fill-deck-accent/[0.09] stroke-deck-accent"
                    strokeWidth={0.22}
                  />
                ))}
              </svg>
              {vennCircles.map((circle, i) => (
                <span
                  key={`chip-${circle.cx}-${circle.cy}`}
                  className={cn(chip, "deck-body absolute -translate-x-1/2 -translate-y-1/2")}
                  style={circle.chip}
                >
                  <span className="text-[0.75em]">{i + 1}</span>
                </span>
              ))}
              <span className="deck-small absolute left-1/2 top-[43.7%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-deck-ink px-[0.9em] py-[0.35em] font-semibold text-deck-bg">
                {slide.center}
              </span>
            </div>
            <ol className="deck-gap grid">
              {slide.items.map((item, i) => (
                <li
                  key={item.title}
                  className={cn(panel, "deck-rise deck-body flex gap-[0.8em] bg-deck-card")}
                  style={at(i + 2)}
                >
                  <span className={chip}>
                    <span className="text-[0.75em]">{i + 1}</span>
                  </span>
                  <div className="min-w-0">
                    <p className="font-display font-semibold">{item.title}</p>
                    <p className="mt-[0.25em] text-deck-muted">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Frame>
      );

    case "evidence":
      return (
        <Frame slide={slide} robot footer={rule(slide.rule)}>
          <div className="deck-gap grid @3xl:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
            <div className="deck-gap grid content-start">
              <section
                className={cn(panel, "deck-rise border-deck-accent bg-deck-accent/[0.07]")}
                style={at(1)}
              >
                <p className="deck-small font-semibold uppercase tracking-[0.06em] text-deck-accent">
                  {slide.claim.label}
                </p>
                <p className="deck-lead mt-[0.35em] font-display font-semibold">
                  {slide.claim.text}
                </p>
              </section>
              <section className={cn(panel, "deck-rise bg-deck-card")} style={at(2)}>
                <p className="deck-small font-semibold uppercase tracking-[0.06em] text-deck-muted">
                  {slide.basis.label}
                </p>
                <p className="deck-body mt-[0.35em]">{slide.basis.text}</p>
              </section>
            </div>
            <ul className="deck-gap grid content-start">
              {slide.quotes.map((quote, i) => (
                <li key={quote.text} className="deck-rise" style={at(i + 3)}>
                  <blockquote className="deck-body flex gap-[0.6em] rounded-r-2xl border-l-4 border-deck-accent bg-deck-card py-[0.7em] pl-[0.9em] pr-[0.9em] font-display font-semibold">
                    <Quote
                      aria-hidden
                      className="mt-[0.2em] size-[1em] shrink-0 text-deck-accent"
                    />
                    {quote.text}
                  </blockquote>
                  <p className="deck-small mt-[0.35em] pl-[1.2em] text-deck-muted">
                    {quote.source}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Frame>
      );

    case "bars":
      return (
        <Frame slide={slide} robot footer={rule(slide.rule)}>
          {slide.lead && <p className="deck-body max-w-[70ch] text-deck-muted">{slide.lead}</p>}
          <div
            className={cn(panel, "deck-rise bg-deck-card", slide.lead && "mt-[0.9em]")}
            style={at(1)}
          >
            <p className="deck-lead font-display font-semibold">{slide.prompt}</p>
            <ol className="mt-[0.9em] space-y-[0.8em]">
              {slide.bars.map((bar) => (
                // On a phone the bar goes under its label and number; on a wide deck it sits
                // between them.
                <li
                  key={bar.label}
                  className="deck-body grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-[1em] gap-y-[0.35em] @3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_auto]"
                >
                  <span
                    className={cn(
                      "col-start-1 row-start-1",
                      bar.accent ? "font-semibold" : "text-deck-muted",
                    )}
                  >
                    {bar.label}
                  </span>
                  <span
                    aria-hidden
                    className="col-span-2 row-start-2 h-[0.9em] overflow-hidden rounded-full bg-deck-line @3xl:col-span-1 @3xl:col-start-2 @3xl:row-start-1"
                  >
                    <span
                      className={cn(
                        "deck-draw block h-full rounded-full",
                        bar.accent ? "bg-deck-accent" : "bg-deck-accent/35",
                      )}
                      style={{ width: `${bar.value}%` }}
                    />
                  </span>
                  <span
                    className={cn(
                      "col-start-2 row-start-1 font-display font-bold tabular-nums @3xl:col-start-3",
                      bar.accent && "text-deck-accent",
                    )}
                  >
                    {bar.value}%
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Frame>
      );

    case "nest": {
      // Each idea is drawn inside the one before it; the innermost is the one the lesson is about.
      const innermost = slide.items.length - 1;
      const box = (i: number): ReactNode => {
        const item = slide.items[i];
        if (!item) return null;
        const inner = i === innermost;
        return (
          <div
            className={cn(
              "deck-rise rounded-2xl border px-[clamp(0.55rem,calc(var(--u)*1.3),2rem)] py-[clamp(0.4rem,calc(var(--u)*0.8),1.3rem)]",
              inner
                ? "border-deck-accent bg-deck-accent text-deck-accent-ink"
                : "border-deck-accent/40 bg-deck-accent/[0.05]",
            )}
            style={at(i + 1)}
          >
            <p
              className={cn(
                "flex flex-wrap items-baseline gap-x-[0.6em]",
                inner ? "deck-body" : "deck-small",
              )}
            >
              <span
                className={cn(
                  "font-display font-bold uppercase tracking-[0.06em]",
                  !inner && "text-deck-accent",
                )}
              >
                {item.label}
              </span>
              <span className={inner ? "text-deck-accent-ink/85" : "text-deck-muted"}>
                {item.value}
              </span>
            </p>
            {i < innermost && <div className="mt-[0.45em]">{box(i + 1)}</div>}
          </div>
        );
      };
      return (
        <Frame slide={slide} robot footer={rule(slide.rule)}>
          {box(0)}
        </Frame>
      );
    }
  }
}
