// The language menu of every header. Five languages no longer fit a row of buttons, so the
// trigger shows the current one and the menu lists each language in its own words.
import { Check, ChevronDown, Globe } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useI18n } from "@/lib/i18n";
import { localeNames, localeTitles, locales } from "@/lib/locale";
import { cn } from "@/lib/utils";

export function LanguageMenu({
  className,
  tone = "light",
  full = false,
}: {
  className?: string;
  // "dark" for the deep-ink sidebar.
  tone?: "light" | "dark";
  // The full name on the trigger (wide headers); otherwise the short one.
  full?: boolean;
}) {
  const { locale, setLocale, t } = useI18n();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`${t.chrome.languageLabel}: ${localeTitles[locale]}`}
        className={cn(
          "press inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring",
          tone === "dark"
            ? "border border-white/15 text-sidebar-foreground/85 hover:bg-white/10 hover:text-white"
            : "border border-border text-foreground hover:bg-secondary",
          className,
        )}
      >
        <Globe className="size-4 opacity-70" aria-hidden />
        <span lang={locale}>{full ? localeTitles[locale] : localeNames[locale]}</span>
        <ChevronDown className="size-3.5 opacity-60" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        {locales.map((item) => (
          <DropdownMenuItem
            key={item}
            lang={item}
            onSelect={() => setLocale(item)}
            className="min-h-10 justify-between gap-6 text-base"
          >
            {localeTitles[item]}
            {item === locale && <Check className="size-4 text-primary" aria-hidden />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
