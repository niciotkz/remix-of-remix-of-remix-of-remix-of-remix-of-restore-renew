// The platform's own courses in the catalog: Proto AI, stage I, from a professional problem to an
// innovative prototype, and Proto AI Engineering, stage II, from the prototype to production. Their
// content is static data in src/content/*, not rows of the campus database, so the cards show on
// every installation and open each course whole at its root page: /course and /engineering.
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenCheck,
  Clock,
  GraduationCap,
  Languages,
  Layers3,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { AIE_CREDITS, AIE_LESSONS } from "@/lib/engineering-marks";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useLms } from "@/lms/client";
import { protoCourseCode } from "@/lms/course";

import { AiLevelBadge, courseGradient } from "./campus-ui";

type Fact = { icon: LucideIcon; label: string };

function PlatformCard({
  to,
  hue,
  code,
  chip,
  title,
  lead,
  text,
  facts,
  badge,
  children,
}: {
  to: "/course" | "/engineering";
  hue: number;
  code?: string;
  chip: string;
  title: string;
  lead: string;
  text: string;
  facts: Fact[];
  badge?: ReactNode;
  children?: ReactNode;
}) {
  const { lms } = useI18n();
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg">
      <Link
        to={to}
        className="relative block h-28 overflow-hidden"
        style={{ background: courseGradient(hue) }}
      >
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="relative flex h-full flex-col justify-between p-4 text-white">
          <span className="flex items-center gap-2 text-xs font-semibold tracking-wide text-white/85">
            {code && <span className="rounded-md bg-white/20 px-1.5 py-0.5 font-mono">{code}</span>}
            <span className="flex min-w-0 items-center gap-1 rounded-md bg-white/20 px-1.5 py-0.5">
              <Sparkles className="size-3 shrink-0" />
              <span className="truncate">{chip}</span>
            </span>
          </span>
          <span className="line-clamp-2 font-display text-lg font-bold leading-tight">{title}</span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-1">
          <p className="text-pretty text-sm font-semibold leading-snug text-foreground">{lead}</p>
          <p className="line-clamp-3 text-sm text-muted-foreground">{text}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {facts.map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-1">
              <Icon className="size-3.5" />
              {label}
            </span>
          ))}
        </div>
        {children}
        <div className="mt-auto flex items-center justify-between gap-2">
          <Link
            to={to}
            className="press inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {lms.campus.courses.openCourse}
            <ArrowRight className="size-4" />
          </Link>
          {badge}
        </div>
      </div>
    </div>
  );
}

// Proto AI opens at /course. The strip is the course to scale, as on that page: one block per
// lesson, filled once done, hatched outside the reader's track.
export function ProtoCourseCard() {
  const { t, lms, content } = useI18n();
  const { progress, hydrated, status } = useLms();
  const c = lms.campus;
  const program = lms.landing.programs.items[0];
  const trackId = status.user?.trackId ?? "full";
  const track = content.tracks.find((item) => item.id === trackId) ?? content.tracks[0];
  const inTrack = new Set<string>(track?.moduleIds ?? []);
  const lessons = content.modules
    .filter((mod) => inTrack.has(mod.id))
    .flatMap((mod) => mod.lessons);
  const isDone = (lessonId: string) => hydrated && Boolean(progress.completed[lessonId]);
  const done = lessons.filter((lesson) => isDone(lesson.id)).length;

  return (
    <PlatformCard
      to="/course"
      hue={232}
      code={protoCourseCode}
      chip={c.nav.protoAi}
      title={t.brand}
      lead={program?.title ?? ""}
      text={program?.text ?? ""}
      facts={[
        { icon: GraduationCap, label: c.levels["open"] ?? "" },
        { icon: Clock, label: lms.course.hours(content.totalHours) },
        { icon: Languages, label: c.courses.languages },
      ]}
      badge={<AiLevelBadge level={4} />}
    >
      <div className="space-y-1.5 border-t border-border pt-3">
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>{lms.dashboard.progress}</span>
          <span
            className={cn(
              "tabular-nums transition-opacity duration-150",
              hydrated ? "opacity-100" : "opacity-0",
            )}
          >
            {lms.dashboard.lessonsOf(done, lessons.length)}
          </span>
        </div>
        <div
          role="img"
          aria-label={lms.dashboard.lessonsOf(done, lessons.length)}
          className="flex gap-1.5"
        >
          {content.modules.map((mod) => {
            const active = inTrack.has(mod.id);
            return (
              <div
                key={mod.id}
                className="min-w-[1.125rem]"
                style={{ flexGrow: mod.hours, flexBasis: 0 }}
              >
                <p
                  className={cn(
                    "mb-1 whitespace-nowrap text-[10px] font-semibold",
                    active ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {mod.code}
                </p>
                <div className="flex gap-[2px]">
                  {mod.lessons.map((lesson) => (
                    <span
                      key={lesson.id}
                      style={{ flexGrow: lesson.hours, flexBasis: 0 }}
                      className={cn(
                        "h-1.5 rounded-[2px] transition-colors duration-150",
                        !active
                          ? "bg-[repeating-linear-gradient(135deg,var(--border)_0_2px,transparent_2px_5px)]"
                          : isDone(lesson.id)
                            ? "bg-primary"
                            : "bg-secondary",
                      )}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PlatformCard>
  );
}

// Proto AI Engineering opens at /engineering: 30 weekly lessons of AI engineering after Proto AI.
export function EngineeringCourseCard() {
  const { lms } = useI18n();
  const c = lms.campus;
  const program = lms.landing.programs.items[1];
  return (
    <PlatformCard
      to="/engineering"
      hue={205}
      chip={program?.name ?? lms.engineering.nav.section}
      title={program?.title ?? ""}
      lead={program?.duration ?? ""}
      text={program?.text ?? ""}
      facts={[
        { icon: GraduationCap, label: c.levels["bachelor"] ?? "" },
        { icon: BookOpenCheck, label: c.courses.credits(AIE_CREDITS) },
        { icon: Layers3, label: lms.engineering.catalog.count(AIE_LESSONS.length) },
        { icon: Languages, label: c.courses.languages },
      ]}
    />
  );
}
