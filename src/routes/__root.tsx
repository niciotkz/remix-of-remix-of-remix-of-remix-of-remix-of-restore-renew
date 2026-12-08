import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useMatches,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CelebrationLayer } from "@/components/lms/celebration";
import { AppShell } from "@/components/lms/shell";
import { Toaster } from "@/components/ui/sonner";
import { useI18n } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { getTheme } from "@/lib/theme";
import { ui } from "@/lib/ui-strings";
import { getLmsStatus, LmsProvider } from "@/lms/client";

declare module "@tanstack/react-router" {
  interface StaticDataRouteOption {
    // "bare" pages draw their own full-screen layout: landing, sign-in, projector, check-in.
    chrome?: "bare";
  }
}

function NotFoundComponent() {
  const { t } = useI18n();

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-primary">404</h1>
        <h2 className="mt-4 font-display text-xl font-semibold text-foreground">
          {t.root.notFoundTitle}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">{t.root.notFoundText}</p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.root.toProgram}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const { t } = useI18n();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-semibold tracking-tight text-foreground">
          {t.root.errorTitle}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{t.root.errorText}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.root.retry}
          </button>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {t.root.toProgram}
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  beforeLoad: async () => ({ locale: getLocale(), theme: getTheme(), lms: await getLmsStatus() }),
  head: ({ match }) => {
    const t = ui[match.context.locale].root;
    const brand = ui[match.context.locale].brand;
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: t.metaTitle },
        { name: "description", content: t.metaDescription },
        { name: "author", content: brand },
        { property: "og:title", content: t.metaTitle },
        { property: "og:description", content: t.ogDescription },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        {
          rel: "stylesheet",
          href: appCss,
        },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&family=Golos+Text:wght@500;600;700;800&display=swap",
        },
        // The Proto AI mark: SVG for current browsers, ICO and PNG for the rest.
        { rel: "icon", href: "/favicon.svg?v=2", type: "image/svg+xml" },
        { rel: "icon", href: "/favicon.ico?v=2", sizes: "48x48" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=2" },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const { locale } = useI18n();
  const theme = Route.useRouteContext({ select: (context) => context.theme });

  return (
    <html lang={locale} className={theme === "dark" ? "dark" : undefined}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const bare = useMatches({
    select: (matches) => matches.some((match) => match.staticData?.chrome === "bare"),
  });

  return (
    <QueryClientProvider client={queryClient}>
      <LmsProvider>
        {/* Required: nested routes render in <Outlet />. Removing it breaks all child routes. */}
        {bare ? (
          <Outlet />
        ) : (
          <AppShell>
            <Outlet />
          </AppShell>
        )}
        <CelebrationLayer />
        <Toaster position="top-center" richColors />
      </LmsProvider>
    </QueryClientProvider>
  );
}
