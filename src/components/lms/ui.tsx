import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";
import type { AttendanceStatus, Role, SubmissionStatus } from "@/lms/types";

export function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase() || "?";
}

export function Avatar({
  name,
  hue,
  size = 36,
  className,
}: {
  name: string;
  hue: number;
  size?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center rounded-full font-semibold text-white shadow-sm",
        className,
      )}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(10, size * 0.38),
        background: `linear-gradient(135deg, oklch(0.68 0.16 ${hue}), oklch(0.5 0.19 ${(hue + 45) % 360}))`,
      }}
    >
      {initials(name)}
    </span>
  );
}

export function Ring({
  value,
  size = 120,
  stroke = 10,
  children,
  className,
  tone = "var(--primary)",
}: {
  value: number;
  size?: number;
  stroke?: number;
  children?: ReactNode;
  className?: string;
  tone?: string;
}) {
  const radius = (size - stroke) / 2;
  const length = 2 * Math.PI * radius;
  const shown = Math.max(0, Math.min(1, value));
  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--muted)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={tone}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={length}
          strokeDashoffset={length * (1 - shown)}
          className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-1000"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {children}
      </div>
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  actions,
  eyebrow,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  eyebrow?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>
        )}
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground sm:text-base">{subtitle}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({
  title,
  action,
  children,
  className,
}: {
  title?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-2xl border border-border bg-card p-5 shadow-sm", className)}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && (
            <h2 className="font-display text-base font-semibold text-foreground">{title}</h2>
          )}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Stat({
  label,
  value,
  hint,
  icon,
  className,
}: {
  label: ReactNode;
  value: ReactNode;
  hint?: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-2xl border border-border bg-card p-4 shadow-sm", className)}>
      <div className="flex items-center justify-between gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        <span>{label}</span>
        {icon && <span className="text-primary">{icon}</span>}
      </div>
      <p className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground">{value}</p>
      {hint && <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function Empty({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
      {icon && <span className="text-2xl">{icon}</span>}
      {children}
    </div>
  );
}

const submissionTone: Record<SubmissionStatus | "none", string> = {
  none: "bg-muted text-muted-foreground",
  draft: "bg-muted text-foreground",
  submitted: "bg-chart-4/20 text-[oklch(0.5_0.12_70)] dark:text-chart-4",
  returned: "bg-destructive/10 text-destructive",
  accepted: "bg-success/15 text-success",
};

const attendanceTone: Record<AttendanceStatus, string> = {
  present: "bg-success/15 text-success",
  late: "bg-chart-4/20 text-[oklch(0.5_0.12_70)] dark:text-chart-4",
  excused: "bg-primary/10 text-primary",
  absent: "bg-destructive/10 text-destructive",
};

export function StatusBadge({ status }: { status: SubmissionStatus | AttendanceStatus | null }) {
  const { lms } = useI18n();
  const key = status ?? "none";
  const tone =
    (submissionTone as Record<string, string>)[key] ??
    (attendanceTone as Record<string, string>)[key] ??
    "";
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium",
        tone,
      )}
    >
      {lms.status[key]}
    </span>
  );
}

export function RoleBadge({ role }: { role: Role }) {
  const { lms } = useI18n();
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold",
        role === "admin"
          ? "bg-chart-5/15 text-chart-5"
          : role === "faculty"
            ? "bg-primary/10 text-primary"
            : "bg-muted text-muted-foreground",
      )}
    >
      {lms.roles[role]}
    </span>
  );
}

// Horizontal bars, 0–100.
export function Bars({ rows }: { rows: { label: ReactNode; value: number; hint?: ReactNode }[] }) {
  return (
    <div className="space-y-2">
      {rows.map((row, i) => (
        <div
          key={i}
          className="grid grid-cols-[minmax(0,9rem)_1fr_3rem] items-center gap-3 text-sm"
        >
          <span className="truncate text-muted-foreground">{row.label}</span>
          <span className="h-2.5 overflow-hidden rounded-full bg-muted">
            <span
              className="block h-full origin-left rounded-full bg-gradient-to-r from-primary to-chart-2 motion-safe:transition-transform motion-safe:duration-700"
              style={{ transform: `scaleX(${Math.max(0, Math.min(100, row.value)) / 100})` }}
            />
          </span>
          <span className="text-right font-mono text-xs text-foreground">
            {row.hint ?? `${Math.round(row.value)}%`}
          </span>
        </div>
      ))}
    </div>
  );
}

// Columns over time, scaled to the largest value.
export function Columns({
  values,
  labels,
  height = 96,
}: {
  values: number[];
  labels?: string[];
  height?: number;
}) {
  const top = Math.max(1, ...values);
  return (
    <div className="flex items-end gap-1" style={{ height }}>
      {values.map((value, i) => (
        <div key={i} className="group relative flex h-full flex-1 items-end">
          <div
            className="w-full rounded-t bg-gradient-to-t from-primary/70 to-chart-2/80 motion-safe:transition-all motion-safe:duration-700"
            style={{ height: `${Math.max(value > 0 ? 4 : 0, (value / top) * 100)}%` }}
            title={labels?.[i] ? `${labels[i]}: ${value}` : String(value)}
          />
        </div>
      ))}
    </div>
  );
}
