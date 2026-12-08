import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, GitBranch, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";

import { LanguageMenu } from "@/components/language-menu";
import { NotebookDemo } from "@/components/lms/landing-notebook";
import { Programs } from "@/components/lms/landing-programs";
import { Button } from "@/components/ui/button";
import { twoCoursesDeck } from "@/content/two-courses-deck";
import { useI18n } from "@/lib/i18n";
import { getTheme, saveTheme, type Theme } from "@/lib/theme";
import { ui } from "@/lib/ui-strings";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  staticData: { chrome: "bare" },
  head: ({ match }) => {
    const t = ui[match.context.locale].home;
    return {
      meta: [
        { title: `Proto AI — ${t.title}` },
        { name: "description", content: t.metaDescription },
        { property: "og:title", content: t.metaTitle },
        { property: "og:description", content: t.ogDescription },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
      links: [
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap",
        },
      ],
    };
  },
  component: Landing,
});

const frame = "mx-auto w-full max-w-[76rem] px-5 sm:px-10 lg:px-12";

function Wordmark() {
  return (
    <Link to="/" aria-label="Proto AI" className="font-display text-2xl font-bold">
      Proto<span className="text-primary"> AI</span>
      <span aria-hidden className="text-primary">
        .
      </span>
    </Link>
  );
}

function StartLink() {
  const { lms } = useI18n();
  const status = Route.useRouteContext({ select: (context) => context.lms });
  return (
    <Button
      asChild
      size="lg"
      className="press min-h-12 whitespace-normal rounded-sm px-6 text-base shadow-none"
    >
      {status.user ? (
        <Link to="/dashboard">
          {lms.landing.primaryAuthed}
          <ArrowRight />
        </Link>
      ) : (
        <Link to={status.backend === "server" ? "/register" : "/course"} search={{}}>
          {lms.landing.primary}
          <ArrowRight />
        </Link>
      )}
    </Button>
  );
}

function Header() {
  const { lms } = useI18n();
  const status = Route.useRouteContext({ select: (context) => context.lms });
  const [theme, setTheme] = useState<Theme>(() => getTheme());
  const [open, setOpen] = useState(false);
  const links = (
    <>
      <a href="#programs" onClick={() => setOpen(false)}>
        {lms.landing.programs.nav}
      </a>
      <a href="#method" onClick={() => setOpen(false)}>
        {lms.landing.methodEyebrow}
      </a>
      <Link to="/kumis">{lms.kumis.nav}</Link>
    </>
  );
  return (
    <header className="relative z-40 border-b border-border bg-background">
      <div className={cn(frame, "flex min-h-20 items-center gap-5")}>
        <Wordmark />
        <nav
          aria-label={lms.landing.programs.nav}
          className="editorial-nav ml-8 hidden items-center gap-6 text-sm text-muted-foreground xl:flex"
        >
          {links}
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:gap-3">
          <LanguageMenu />
          <Button
            variant="ghost"
            size="icon"
            className="press"
            title={lms.nav.theme}
            aria-label={lms.nav.theme}
            onClick={() => {
              const next = theme === "dark" ? "light" : "dark";
              saveTheme(next);
              setTheme(next);
            }}
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </Button>
          {status.user ? (
            <Button asChild variant="outline" className="hidden shadow-none sm:inline-flex">
              <Link to="/dashboard">{lms.nav.dashboard}</Link>
            </Button>
          ) : (
            status.backend === "server" && (
              <Button asChild variant="outline" className="hidden shadow-none sm:inline-flex">
                <Link to="/login" search={{}}>
                  {lms.nav.signIn}
                  <ArrowUpRight />
                </Link>
              </Button>
            )
          )}
          <Button
            size="icon"
            variant="ghost"
            aria-label={lms.landing.programs.nav}
            aria-expanded={open}
            aria-controls="landing-menu"
            className="xl:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav
          id="landing-menu"
          className={cn(
            frame,
            "editorial-nav flex flex-col gap-5 border-t border-border py-6 text-sm xl:hidden",
          )}
        >
          {links}
          {!status.user && status.backend === "server" && (
            <Link to="/login" search={{}}>
              {lms.nav.signIn}
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const { lms, locale, content } = useI18n();
  const l = lms.landing;
  return (
    <section className={cn(frame, "editorial-hero pb-7 pt-8 lg:pt-12")}>
      <p className="flex items-center gap-3 text-xs font-semibold text-muted-foreground">
        <span aria-hidden className="h-px w-8 bg-primary" />
        {l.eyebrow}
      </p>
      <h1 className="editorial-brand mt-6 font-display font-semibold">
        Proto AI<span className="text-primary">.</span>
      </h1>
      <div className="mt-5 grid gap-5 md:grid-cols-[1fr_1.2fr] md:gap-10 lg:gap-16">
        <p className="editorial-statement font-display text-2xl font-medium leading-tight sm:text-3xl">
          {l.heroTitle.join("")}
        </p>
        <div>
          <p className="max-w-[62ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
            {l.heroLead}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <StartLink />
            <Button asChild variant="link" className="h-auto whitespace-normal px-0 py-2 text-sm">
              <Link to="/presentation" search={{ slide: 1 }}>
                {twoCoursesDeck[locale].button}
                <ArrowUpRight />
              </Link>
            </Button>
            <Button
              asChild
              variant="link"
              className="press h-auto whitespace-normal px-0 py-2 text-sm"
            >
              <Link to="/roadmap">
                <GitBranch />
                Roadmap
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
      <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-5 text-sm sm:gap-x-12">
        {[
          [content.modules.length, l.stats.modules],
          [content.allLessons.length, l.stats.lessons],
          [content.totalHours, l.stats.hours],
        ].map(([value, name]) => (
          <div key={name} className="flex items-baseline gap-2">
            <dd className="font-semibold tabular-nums text-foreground">{value}</dd>
            <dt className="text-muted-foreground">{name}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Method() {
  const { t, lms, content } = useI18n();
  const l = lms.landing;
  return (
    <section id="method" className="border-t border-border">
      <div className={cn(frame, "grid gap-10 py-16 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:py-24")}>
        <div>
          <p className="editorial-kicker">02 / {l.methodEyebrow}</p>
          <h2 className="editorial-title mt-5">{l.methodTitle}</h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">{l.methodText}</p>
          <Button asChild variant="link" className="mt-6 h-auto whitespace-normal px-0">
            <Link to="/course">
              {l.secondary}
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <ol className="divide-y divide-border border-t border-border">
          {content.modules.map((mod, i) => (
            <li key={mod.id}>
              <Link
                to="/module/$moduleId"
                params={{ moduleId: mod.id }}
                className="group grid grid-cols-[2rem_minmax(0,1fr)_auto] gap-4 py-6"
              >
                <span className="pt-1 font-mono text-xs text-muted-foreground">0{i + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold group-hover:text-primary">{mod.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {mod.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed">
                    <span className="font-medium">{t.home.resultLabel}</span> {mod.result}
                  </p>
                </div>
                <ArrowUpRight
                  size={18}
                  className="mt-1 text-muted-foreground group-hover:text-primary"
                />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CaseStudy() {
  const { lms } = useI18n();
  const l = lms.landing;
  return (
    <section id="example" className="border-t border-border py-16 lg:py-24">
      <div className={frame}>
        <p className="editorial-kicker">03 / {l.notebook.examples}</p>
        <div className="mt-5 grid gap-4 lg:grid-cols-2 lg:gap-16">
          <h2 className="editorial-title">{l.notebook.agent}</h2>
          <p className="text-base leading-relaxed text-muted-foreground">{l.notebook.caption}</p>
        </div>
      </div>
      <div className="editorial-example">
        <NotebookDemo opening={0} />
      </div>
    </section>
  );
}

function Path() {
  const { lms } = useI18n();
  const p = lms.landing.path;
  return (
    <section className="border-t border-border">
      <div className={cn(frame, "py-16 lg:py-24")}>
        <p className="editorial-kicker">04 / {p.eyebrow}</p>
        <h2 className="editorial-title mt-5 max-w-3xl">{p.title}</h2>
        <ol className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {p.steps.map((step, i) => (
            <li key={step.mark} className="border-t border-border pt-5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-xs text-muted-foreground">
                  0{i + 1} / {step.mark}
                </span>
                <ArrowRight size={16} className="text-primary" />
              </div>
              <h3 className="mt-4 text-xl font-semibold">{step.level}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {step.layers.join(" · ")}
              </p>
              <p className="mt-4 text-sm leading-relaxed">{step.artifact}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">{p.note}</p>
      </div>
    </section>
  );
}

function Platform() {
  const { lms, content } = useI18n();
  const l = lms.landing;
  return (
    <section id="features" className="border-t border-border">
      <div className={cn(frame, "grid gap-12 py-16 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:py-24")}>
        <div>
          <p className="editorial-kicker">05 / {l.featuresEyebrow}</p>
          <h2 className="editorial-title mt-5">{l.featuresTitle}</h2>
          <div className="mt-8 space-y-5">
            {Object.entries(l.roles).map(([role, [title, text]]) => (
              <div key={role}>
                <h3 className="text-sm font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {Object.entries(l.features).map(([key, [title, text]]) => (
              <div key={key} className="border-t border-border pt-5">
                <h3 className="text-base font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 border-t border-border pt-6">
            <h3 className="text-lg font-semibold">{l.tracksTitle}</h3>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {content.tracks.map((track) => (
                <Link
                  key={track.id}
                  to="/tracks"
                  className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                >
                  {track.title}
                  <ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t, lms, content } = useI18n();
  const l = lms.landing;
  const first = content.allLessons[0];
  return (
    <footer className="border-t border-border">
      <div className={cn(frame, "py-14 lg:py-20")}>
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="editorial-kicker">{l.ctaHand}</p>
            <h2 className="editorial-title mt-4">{l.ctaTitle}</h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{l.ctaText}</p>
            <div className="mt-7">
              <StartLink />
            </div>
          </div>
          {first && (
            <Link
              to="/lesson/$lessonId"
              params={{ lessonId: first.id }}
              className="group border-y border-border py-6"
            >
              <span className="flex items-center justify-between text-xs font-semibold text-primary">
                {t.home.startLesson}
                <ArrowUpRight size={18} />
              </span>
              <h3 className="mt-4 text-xl font-semibold group-hover:text-primary">
                {t.lesson.numbered(first.num, first.title)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{first.goal}</p>
            </Link>
          )}
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-7">
          <Wordmark />
          <p className="text-xs text-muted-foreground">{l.footer}</p>
        </div>
      </div>
    </footer>
  );
}

function Landing() {
  const { lms } = useI18n();
  return (
    <div className="editorial-landing bg-background text-foreground antialiased">
      <a
        href="#content"
        className="sr-only bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50"
      >
        {lms.landing.skip}
      </a>
      <Header />
      <main id="content" tabIndex={-1}>
        <Hero />
        <Programs frame={frame} />
        <Method />
        <CaseStudy />
        <Path />
        <Platform />
      </main>
      <Footer />
    </div>
  );
}
