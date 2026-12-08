import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Program = ReturnType<typeof useI18n>["lms"]["landing"]["programs"]["items"][number];

const cta = "press min-h-11 whitespace-normal rounded-sm px-5 text-sm font-semibold shadow-none";

/**
 * The two courses after the hero: Proto AI leads to a prototype tested with people, and
 * Proto AI Engineering takes that prototype to production.
 */
export function Programs({ frame }: { frame: string }) {
  const { lms, content } = useI18n();
  const p = lms.landing.programs;
  // The strings always hold exactly the two programs.
  const [course, engineering] = p.items as [Program, Program];

  return (
    <section id="programs" className="border-t border-border">
      <div className={cn(frame, "py-12 lg:py-20")}>
        <p className="editorial-kicker">01 / {p.eyebrow}</p>
        <h2 className="editorial-title mt-5 text-foreground">{p.title}</h2>
        <p className="mt-5 max-w-[75ch] text-base leading-relaxed text-muted-foreground">
          {p.lead}
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Card
            program={course}
            className="border-t-2 border-primary"
            track={content.modules.map((mod) => mod.code)}
            action={
              <Button asChild className={cta}>
                <Link to="/course">
                  {course.cta}
                  <ArrowRight size={16} strokeWidth={2} />
                </Link>
              </Button>
            }
          />
          <Card
            program={engineering}
            className="border-t-2 border-foreground"
            track={lms.landing.path.steps.slice(1).map((step) => step.level)}
            action={
              <Button asChild variant="outline" className={cta}>
                <Link to="/engineering">
                  {engineering.cta}
                  <ArrowRight size={16} strokeWidth={2} />
                </Link>
              </Button>
            }
          />
        </div>
      </div>
    </section>
  );
}

function Card({
  program,
  className,
  track,
  action,
}: {
  program: Program;
  className: string;
  track: string[];
  action: ReactNode;
}) {
  return (
    <article className={cn("flex min-w-0 flex-col pt-6", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-sm font-semibold text-primary">{program.tag}</p>
        <p className="text-sm text-muted-foreground">{program.duration}</p>
      </div>
      <p className="mt-6 font-display text-2xl font-semibold leading-tight text-foreground">
        {program.name}
      </p>
      <h3 className="mt-3 text-base font-medium text-foreground">{program.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{program.text}</p>

      {/* The route at a glance: Proto AI's five modules, then the product's maturity levels. */}
      <ol className="mt-5 flex flex-wrap items-center gap-1.5 text-xs font-semibold">
        {track.map((step, i) => (
          <li key={step} className="flex items-center gap-1.5">
            {i > 0 && <ArrowRight aria-hidden size={12} className="text-muted-foreground" />}
            <span
              className={cn(
                "py-1",
                i === track.length - 1 ? "text-primary" : "text-muted-foreground",
              )}
            >
              {step}
            </span>
          </li>
        ))}
      </ol>

      <ol className="mt-6 space-y-2">
        {program.points.map((point, i) => (
          <li key={point} className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
            <span className="type-small text-foreground">{point}</span>
          </li>
        ))}
      </ol>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
        <p className="flex items-center gap-2 type-small font-semibold text-foreground">
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            className="size-4 shrink-0 text-approved"
          >
            <path
              d="M3 13 L9 19 L21 5"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {program.result}
        </p>
        {action}
      </div>
    </article>
  );
}
