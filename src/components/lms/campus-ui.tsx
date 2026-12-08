import { Link } from "@tanstack/react-router";
import { Bot, BookOpen, Cpu, GraduationCap, Sparkles, Users } from "lucide-react";
import type { ReactNode } from "react";

import { Avatar } from "@/components/lms/ui";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { AiLevel } from "@/lms/campus";

// The colour band of a course: every course gets its own hue so the catalog reads at a glance.
export function courseGradient(hue: number) {
  return `linear-gradient(135deg, oklch(0.55 0.19 ${hue}) 0%, oklch(0.42 0.17 ${(hue + 40) % 360}) 100%)`;
}

export function AiLevelBadge({
  level,
  className,
}: {
  level: AiLevel | number;
  className?: string;
}) {
  const { lms } = useI18n();
  const info = lms.campus.ai.levels[level];
  const tones = [
    "",
    "bg-slate-500/15 text-slate-700 dark:text-slate-200",
    "bg-sky-500/15 text-sky-700 dark:text-sky-200",
    "bg-violet-500/15 text-violet-700 dark:text-violet-200",
    "bg-amber-500/20 text-amber-800 dark:text-amber-200",
    "bg-emerald-500/15 text-emerald-700 dark:text-emerald-200",
  ];
  return (
    <span
      title={info?.text}
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
        tones[level] ?? tones[2],
        className,
      )}
    >
      <Cpu className="size-3" />
      {level} · {info?.short}
    </span>
  );
}

export function WorkStatusBadge({ status }: { status: string | null }) {
  const { lms } = useI18n();
  const tones: Record<string, string> = {
    draft: "bg-muted text-muted-foreground",
    submitted: "bg-chart-4/20 text-foreground",
    returned: "bg-destructive/15 text-destructive",
    graded: "bg-success/15 text-success",
  };
  if (!status) return null;
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[11px] font-medium",
        tones[status] ?? tones["draft"],
      )}
    >
      {lms.campus.work.status[status] ?? status}
    </span>
  );
}

export function LetterBadge({ letter, className }: { letter: string | null; className?: string }) {
  if (!letter) return <span className={cn("text-muted-foreground", className)}>—</span>;
  const tone = letter.startsWith("A")
    ? "bg-success/15 text-success"
    : letter.startsWith("B")
      ? "bg-primary/15 text-primary"
      : letter.startsWith("C") || letter.startsWith("D")
        ? "bg-chart-4/20 text-foreground"
        : "bg-destructive/15 text-destructive";
  return (
    <span
      className={cn(
        "inline-flex min-w-9 justify-center rounded-md px-1.5 py-0.5 font-mono text-xs font-bold",
        tone,
        className,
      )}
    >
      {letter}
    </span>
  );
}

export function ModeBadge({ mode }: { mode: "ai" | "offline" }) {
  const { lms } = useI18n();
  return (
    <span
      title={mode === "offline" ? lms.campus.ai.offlineHint : undefined}
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
        mode === "ai"
          ? "bg-gradient-to-r from-primary/15 to-chart-5/15 text-primary"
          : "bg-muted text-muted-foreground",
      )}
    >
      {mode === "ai" ? <Sparkles className="size-3" /> : <Bot className="size-3" />}
      {mode === "ai" ? lms.campus.ai.modeAi : lms.campus.ai.modeOffline}
    </span>
  );
}

export type CourseCardData = {
  id: string;
  code: string;
  title: string;
  summary: string;
  kind: "native" | "proto";
  hue: number;
  credits: number;
  level: string;
  language: string;
  status: string;
  unitName: string | null;
  ownerName: string;
  ownerHue: number;
  items: number;
  students: number;
  aiLevel: number;
};

export function CourseCard({
  course,
  footer,
  href,
}: {
  course: CourseCardData;
  footer?: ReactNode;
  href?: "teach" | "learn";
}) {
  const { lms } = useI18n();
  const c = lms.campus;
  const to =
    course.kind === "proto"
      ? "/course"
      : href === "teach"
        ? "/teach/courses/$courseId"
        : "/c/$courseId";
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg">
      <Link
        to={to}
        params={{ courseId: course.id }}
        className="relative block h-28 overflow-hidden"
        style={{ background: courseGradient(course.hue) }}
      >
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="relative flex h-full flex-col justify-between p-4 text-white">
          <span className="flex items-center gap-2 text-xs font-semibold tracking-wide text-white/85">
            <span className="rounded-md bg-white/20 px-1.5 py-0.5 font-mono">{course.code}</span>
            {course.kind === "proto" && (
              <span className="flex items-center gap-1 rounded-md bg-white/20 px-1.5 py-0.5">
                <Sparkles className="size-3" />
                {c.courses.flagship}
              </span>
            )}
            {course.status === "draft" && (
              <span className="rounded-md bg-black/25 px-1.5 py-0.5">{c.courses.draft}</span>
            )}
          </span>
          <span className="line-clamp-2 font-display text-lg font-bold leading-tight">
            {course.title}
          </span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <p className="line-clamp-2 text-sm text-muted-foreground">{course.summary}</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <GraduationCap className="size-3.5" />
            {c.levels[course.level] ?? course.level}
          </span>
          <span>{c.courses.credits(course.credits)}</span>
          <span className="flex items-center gap-1">
            <BookOpen className="size-3.5" />
            {c.courses.items(course.items)}
          </span>
          <span className="flex items-center gap-1">
            <Users className="size-3.5" />
            {c.courses.students(course.students)}
          </span>
          <span className="uppercase">{course.language}</span>
        </div>
        <div className="mt-auto flex items-center gap-2">
          <Avatar name={course.ownerName} hue={course.ownerHue} size={26} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-xs font-medium text-foreground">
              {course.ownerName}
            </span>
            <span className="block truncate text-[11px] text-muted-foreground">
              {course.unitName ?? ""}
            </span>
          </span>
          <AiLevelBadge level={course.aiLevel} />
        </div>
        {footer}
      </div>
    </div>
  );
}

export function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("h-1.5 overflow-hidden rounded-full bg-muted", className)}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-chart-2 via-primary to-chart-5"
        style={{ width: `${Math.round(Math.max(0, Math.min(1, value)) * 1000) / 10}%` }}
      />
    </div>
  );
}
