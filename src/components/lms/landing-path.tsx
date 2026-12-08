import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Path = ReturnType<typeof useI18n>["lms"]["landing"]["path"];
type Stage = Path["stages"][number];
type Step = Path["steps"][number];

/**
 * One product across two courses: Proto AI builds the prototype, Proto AI Engineering takes it to
 * production module by module. Wide screens put each stage over the steps it covers; mobile reads
 * stage I and its step, then stage II and its five modules.
 */
export function ProjectPath({ frame }: { frame: string }) {
  const { lms } = useI18n();
  const p = lms.landing.path;
  // The strings always hold the two stages, and the steps start with Proto AI's prototype.
  const [first, second] = p.stages as [Stage, Stage];
  const [prototype, ...modules] = p.steps as [Step, ...Step[]];
  // Each step piles its layers on top of the earlier steps' ones.
  const below = (index: number) =>
    p.steps.slice(0, index).reduce((sum, step) => sum + step.layers.length, 0);

  return (
    <section id="path" className={cn(frame, "py-20 lg:py-28")}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
        <div>
          <p className="text-sm font-semibold text-primary">{p.eyebrow}</p>
          <h2 className="type-title mt-2 text-foreground">{p.title}</h2>
          <p className="type-lead mt-5 max-w-[60ch] text-muted-foreground">{p.lead}</p>
        </div>
        <ol className="space-y-3">
          {p.principles.map((line, i) => (
            <li key={line} className="flex items-baseline gap-3">
              <span className="font-hand text-[1.5rem] font-bold leading-none text-pen">
                {i + 1})
              </span>
              <span className="type-body font-medium text-foreground">{line}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-14 grid gap-x-5 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-y-8">
        <Link
          to="/course"
          className="surface-sheet bg-squared group press relative flex flex-col rounded-[14px] bg-paper p-6 [--paper-line:var(--paper-line-soft)] lg:col-start-1 lg:row-start-1"
        >
          <StageHead mark={first.mark} span={first.span} />
          <h3 className="type-heading mt-3 text-foreground">{first.title}</h3>
          <p className="type-small mt-3 text-muted-foreground">{first.text}</p>
          <p className="type-small mt-4 font-semibold text-foreground">{first.result}</p>
          <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
            {first.link}
            <ArrowRight
              size={16}
              strokeWidth={2}
              className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
            />
          </span>
        </Link>

        <StepCard step={prototype} below={0} className="lg:col-start-1 lg:row-start-2" />

        <Link
          to="/engineering"
          className="surface group press flex flex-col rounded-[14px] bg-card p-6 lg:col-start-2 lg:row-start-1"
        >
          <StageHead mark={second.mark} span={second.span} />
          <h3 className="type-heading mt-3 text-foreground">{second.title}</h3>
          <p className="type-small mt-3 max-w-[70ch] text-muted-foreground">{second.text}</p>
          <p className="type-small mt-4 font-semibold text-foreground">{second.result}</p>
          <p className="mt-auto flex flex-wrap items-center gap-2 pt-5 text-sm font-semibold text-primary">
            {p.steps.map((step, i) => (
              <span key={step.mark} className="flex items-center gap-2">
                {i > 0 && <ArrowRight aria-hidden size={14} strokeWidth={2} />}
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1",
                    i === 0 ? "text-muted-foreground" : "bg-secondary text-secondary-foreground",
                  )}
                >
                  {step.level}
                </span>
              </span>
            ))}
          </p>
          <span className="flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary">
            {second.link}
            <ArrowRight
              size={16}
              strokeWidth={2}
              className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
            />
          </span>
        </Link>

        <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:col-start-2 lg:row-start-2 lg:grid-cols-5">
          {modules.map((step, i) => (
            <StepCard
              key={step.mark}
              step={step}
              below={below(i + 1)}
              last={i === modules.length - 1}
            />
          ))}
        </div>
      </div>

      <p className="type-small mt-10 max-w-[80ch] text-muted-foreground">{p.note}</p>
    </section>
  );
}

function StepCard({
  step,
  below,
  last = false,
  className,
}: {
  step: Step;
  below: number;
  last?: boolean;
  className?: string;
}) {
  const { lms } = useI18n();
  const p = lms.landing.path;
  return (
    <article className={className}>
      {/* The maturity line runs through every step; its dot marks this one. */}
      <div className="relative flex items-center gap-3">
        {!last && (
          <span
            aria-hidden
            className="absolute left-1.5 right-[-1.25rem] top-1/2 hidden h-0.5 -translate-y-1/2 bg-primary/25 lg:block"
          />
        )}
        <span className="relative size-3 shrink-0 rounded-full bg-primary ring-4 ring-background" />
        <span className="relative bg-background pr-2 font-hand text-[1.5rem] font-bold leading-none text-pen">
          {step.mark}
        </span>
      </div>
      <p className="mt-3">
        <span className="inline-block rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
          {step.level}
        </span>
      </p>

      {/* Layers pile up: earlier steps stay underneath, this step's land on top. */}
      <div aria-hidden className="mt-4 flex h-[6.25rem] flex-col-reverse gap-[2px]">
        {Array.from({ length: below + step.layers.length }, (_, n) => (
          <span
            key={n}
            className={cn(
              "h-[3px] shrink-0 rounded-full",
              n < below ? "bg-primary/20" : "bg-primary",
            )}
          />
        ))}
      </div>

      <p className="type-small mt-4 font-semibold text-muted-foreground">{p.layers}</p>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {step.layers.map((layer) => (
          <li
            key={layer}
            className="rounded-md bg-primary/[0.07] px-2 py-1 text-[0.8125rem] font-medium leading-snug text-foreground"
          >
            {layer}
          </li>
        ))}
      </ul>

      <p className="type-small mt-4 font-semibold text-muted-foreground">{p.artifact}</p>
      <p className="type-small mt-0.5 text-foreground">{step.artifact}</p>
    </article>
  );
}

function StageHead({ mark, span }: { mark: string; span: string }) {
  return (
    <p className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <span className="font-hand text-[1.75rem] font-bold leading-none text-pen">{mark}</span>
      <span className="text-sm font-semibold text-primary">{span}</span>
    </p>
  );
}
