import { Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "@/components/lms/brand";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LanguageMenu } from "@/components/language-menu";

export function AuthLayout({ children }: { children: ReactNode }) {
  const { lms, locale, setLocale } = useI18n();
  return (
    <div className="grid grid-cols-1 min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <aside className="bg-mesh relative hidden overflow-hidden p-10 text-white lg:flex lg:flex-col">
        <div className="bg-grid absolute inset-0 opacity-60" />
        <div className="relative">
          <Logo inverted />
        </div>
        <div className="relative mt-auto max-w-lg">
          <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight">
            <span className="text-gradient">{lms.auth.sidePitch}</span>
          </h2>
          <ul className="mt-8 space-y-3 text-white/85">
            {lms.auth.sidePoints.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-chart-2" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mt-12 flex gap-3">
          {["🎯", "📲", "🏆"].map((emoji, i) => (
            <span
              key={emoji}
              className="animate-float flex size-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-2xl backdrop-blur"
              style={{ animationDelay: `${i * 0.6}s` }}
            >
              {emoji}
            </span>
          ))}
        </div>
      </aside>
      <main className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <div className="lg:invisible">
            <Logo />
          </div>
          <LanguageMenu />
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          {children}
        </div>
        <Link to="/course" className="mx-auto text-sm text-muted-foreground hover:text-primary">
          {lms.auth.readCourse} →
        </Link>
      </main>
    </div>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <div className="mt-1.5">{children}</div>
      {hint && <span className="mt-1 block text-xs text-muted-foreground">{hint}</span>}
    </label>
  );
}

export const inputClass =
  "h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20";
