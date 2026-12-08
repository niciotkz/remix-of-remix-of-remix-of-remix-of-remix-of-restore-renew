// Header and footer shared by the Күміс университет pages. They run without the app shell:
// the readers are older people, so text is larger and every control is at least 48px tall.
import { Link } from "@tanstack/react-router";
import {
  Briefcase,
  Car,
  CreditCard,
  DoorOpen,
  Globe,
  Landmark,
  MessageCircle,
  Package,
  Phone,
  PhoneCall,
  ShoppingBag,
  Stethoscope,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { LogoMark } from "@/components/lms/brand";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LanguageMenu } from "@/components/language-menu";

export const kumisFrame = "mx-auto max-w-6xl px-4 sm:px-8";
export const kumisButton =
  "press inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-base font-semibold";
export const kumisPrimary = cn(
  kumisButton,
  "bg-primary text-primary-foreground hover:bg-primary/90",
);
export const kumisOutline = cn(
  kumisButton,
  "border border-border bg-card text-foreground hover:bg-secondary",
);

export const scamIcons: Record<string, LucideIcon> = {
  "bank-call": Phone,
  relative: Users,
  social: Landmark,
  "online-shop": ShoppingBag,
  messenger: MessageCircle,
  investment: TrendingUp,
  door: DoorOpen,
  loan: CreditCard,
  post: Package,
  medicine: Stethoscope,
  yandex: Car,
  "phone-number": PhoneCall,
  vacancies: Briefcase,
  "social-media": Globe,
};

export function KumisEyebrow({
  children,
  tone = "primary",
}: {
  children: ReactNode;
  tone?: "primary" | "danger";
}) {
  return (
    <p
      className={cn(
        "text-sm font-bold uppercase tracking-[0.08em]",
        tone === "danger" ? "text-destructive" : "text-primary",
      )}
    >
      {children}
    </p>
  );
}

export function CallButton({
  number,
  label,
  primary,
}: {
  number: "102" | "112";
  label: string;
  primary?: boolean;
}) {
  return (
    <a href={`tel:${number}`} className={primary ? kumisPrimary : kumisOutline}>
      <Phone className="size-5" aria-hidden />
      {label}
    </a>
  );
}

export function KumisHeader({ anchors }: { anchors?: boolean }) {
  const { lms, locale, setLocale } = useI18n();
  const k = lms.kumis;
  const links = Object.entries(k.header.links) as [keyof typeof k.header.links, string][];
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className={cn(kumisFrame, "flex min-h-16 items-center gap-3")}>
        <Link to="/" aria-label={k.header.home} className="press shrink-0 rounded-xl">
          <LogoMark />
        </Link>
        <Link
          to="/kumis"
          className="font-display text-lg font-extrabold tracking-tight text-foreground max-[25rem]:hidden"
        >
          {k.nav}
        </Link>
        {anchors && (
          <nav className="ml-6 hidden items-center gap-5 text-[0.9375rem] font-medium text-muted-foreground xl:flex">
            {links.map(([id, text]) =>
              id === "help" ? (
                <Link key={id} to="/kumis/help" className="py-2 hover:text-foreground">
                  {text}
                </Link>
              ) : (
                <a key={id} href={`#${id}`} className="py-2 hover:text-foreground">
                  {text}
                </a>
              ),
            )}
          </nav>
        )}
        <div className="ml-auto flex items-center gap-2">
          <LanguageMenu full className="min-h-11 px-3 text-base" />
          <a
            href="tel:102"
            className="press hidden min-h-11 items-center gap-2 rounded-xl border border-border px-4 text-sm font-semibold text-foreground hover:bg-secondary sm:inline-flex"
          >
            <Phone className="size-4" aria-hidden />
            {k.header.call102}
          </a>
        </div>
      </div>
    </header>
  );
}

export function KumisFooter() {
  const { lms } = useI18n();
  return (
    <footer className="border-t border-border">
      <div
        className={cn(
          kumisFrame,
          "flex flex-wrap items-center justify-between gap-4 py-8 text-base",
        )}
      >
        <Link to="/" className="flex items-center gap-2.5 font-semibold text-foreground">
          <LogoMark className="size-7" />
          {lms.kumis.footer.madeBy}
        </Link>
        <p className="text-muted-foreground">{lms.kumis.footer.share}</p>
      </div>
    </footer>
  );
}
