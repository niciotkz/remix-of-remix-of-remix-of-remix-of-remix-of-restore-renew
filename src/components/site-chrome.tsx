import { Link } from "@tanstack/react-router";

import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LanguageMenu } from "@/components/language-menu";

export function SiteHeader() {
  const { t, content } = useI18n();
  const nav = [
    { to: "/", label: t.chrome.nav.home },
    { to: "/glossary", label: t.chrome.nav.glossary },
    { to: "/templates", label: t.chrome.nav.templates },
    { to: "/progress", label: t.chrome.nav.progress },
  ] as const;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-2 md:h-14 md:flex-nowrap md:py-0">
        <Link to="/" className="flex shrink-0 items-baseline gap-2 whitespace-nowrap">
          <span className="font-display text-base font-bold tracking-tight text-primary">
            {t.brand}
          </span>
          <span className="hidden text-xs text-muted-foreground lg:inline">
            · {t.chrome.academicHours(content.totalHours)}
          </span>
        </Link>
        <nav className="order-last flex w-full min-w-0 items-center gap-0.5 overflow-x-auto md:order-none md:ml-auto md:w-auto md:gap-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="shrink-0 rounded-md px-1.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground md:px-3 [&.active]:bg-secondary [&.active]:font-medium [&.active]:text-primary"
              activeProps={{ className: "active" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  );
}

function LanguageSwitcher() {
  return <LanguageMenu />;
}

export function SiteFooter() {
  const { t, content } = useI18n();

  return (
    <footer className="mt-16 border-t border-border py-8">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 text-sm text-muted-foreground">
        <span>{t.chrome.footerCourse(content.modules.length, content.totalHours)}</span>
        <span>{t.chrome.footerProgress}</span>
      </div>
    </footer>
  );
}

export function SectionTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}
