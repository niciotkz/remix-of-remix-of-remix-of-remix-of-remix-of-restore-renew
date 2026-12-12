import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  MessageSquare,
  Server,
  ChevronLeft,
  ChevronRight,
  Compass,
  Expand,
  Layers,
  Rocket,
  Sparkles,
  Code2,
  BrainCircuit,
  ShieldCheck,
  Megaphone,
  FlaskConical,
  Trophy,
  Check,
  Users,
  CalendarDays,
  GraduationCap,
  Download,
} from "lucide-react";
import { useCallback, useEffect, useRef, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Certificate } from "@/components/lms/certificate";
import { certificateKk } from "@/content/kk/certificate";
import studentArtLid from "@/assets/presentation-students-robot-lid.asset.json";
import engineeringArt from "@/assets/presentation-engineering-robot.asset.json";
import openAiLogo from "@/assets/logo-openai.svg.asset.json";
import anthropicLogo from "@/assets/logo-anthropic.svg.asset.json";
import pythonLogo from "@/assets/logo-python.svg.asset.json";
import githubLogo from "@/assets/logo-github.svg.asset.json";
import fastApiLogo from "@/assets/logo-fastapi.svg.asset.json";
import postgresLogo from "@/assets/logo-postgresql.svg.asset.json";
import dockerLogo from "@/assets/logo-docker.svg.asset.json";
import cloudflareLogo from "@/assets/logo-cloudflare.svg.asset.json";
import huggingFaceLogo from "@/assets/logo-huggingface.svg";
import ollamaLogo from "@/assets/logo-ollama.svg";
import pytorchLogo from "@/assets/logo-pytorch.svg";
import scikitLearnLogo from "@/assets/logo-scikitlearn.svg";
import sentryLogo from "@/assets/logo-sentry.svg";
import vercelLogo from "@/assets/logo-vercel.svg";
import { twoCoursesDeck, type TwoCoursesDeck } from "@/content/two-courses-deck";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/presentation")({
  staticData: { chrome: "bare" },
  validateSearch: (search: Record<string, unknown>) => {
    const n = Number(search["slide"]);
    return { slide: Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1 };
  },
  head: ({ match }) => {
    const d = twoCoursesDeck[match.context.locale];
    const pageTitle = `Proto AI — ${d.cover.title}`;
    return {
      meta: [
        { title: pageTitle },
        { name: "description", content: d.cover.lead },
        { property: "og:title", content: pageTitle },
        { property: "og:description", content: d.cover.lead },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: Presentation,
});

// All slide dimensions use the existing 16:9 container coordinate system.
const kicker = "presentation-kicker";
const title = "presentation-title";
const lead = "presentation-lead";

function Frame({ children, k }: { children: ReactNode; k: string }) {
  return <div className="presentation-frame"><div className="presentation-slide-brand" aria-hidden="true">PROTO<span>AI</span></div><p className={kicker}>{k}</p>{children}</div>;
}

function slides(d: TwoCoursesDeck): ReactNode[] {
  const icons = [GraduationCap, CalendarDays, Users];
  return [
    <Frame key="cover" k={d.cover.kicker}>
      <img className="presentation-cover-image" src={studentArtLid.url} alt="" />
      <div className="presentation-cover">
        <div className="presentation-cover-copy">
          <p className="presentation-cover-brand">Proto AI</p>
          <h1 className="presentation-title presentation-title-cover">{d.cover.title}</h1>
          <p className="presentation-cover-subtitle">{d.cover.subtitle}</p>
          <p className={lead}>{d.cover.lead}</p>
          <div className="presentation-cover-stages">
            <span><Bot />{d.cover.stage1}</span>
            <span><Rocket />{d.cover.stage2}</span>
          </div>
        </div>
      </div>
    </Frame>,

    <Frame key="why" k={d.why.kicker}>
      <h2 className={title}>{d.why.title}</h2>
      <p className={cn(lead, "mt-[1.4cqw] max-w-[86cqw]")}>{d.why.lead}</p>
      <div className="presentation-bottom presentation-rollout">
        {[
          { label: d.why.done, items: d.why.items.slice(0, 1), offset: 0 },
          { label: d.why.next, items: d.why.items.slice(1), offset: 1 },
        ].map(group => <section key={group.label} className="presentation-rollout-group">
          <p className="presentation-reason-note">{group.label}</p>
          <div className="presentation-reason-grid">
            {group.items.map((item, i) => {
              const n = i + group.offset;
              const Icon = icons[n] ?? Sparkles;
              return <div key={item.title} className="presentation-panel presentation-reason">
                <div className="flex items-center justify-between"><span className="presentation-number">0{n + 1}</span><Icon className="size-[2.4cqw] text-deck-accent" /></div>
                <h3 className="presentation-card-title mt-[2cqw]">{item.title}</h3>
                {n === 0 ? <>
                  <div className="presentation-stats">
                    {d.why.stats.map(st => <div key={st.label}><b>{st.value}</b><span>{st.label}</span></div>)}
                  </div>
                  <div className="presentation-shift">
                    <div><b>95%</b><span>{d.why.shift.before}</span><i style={{ width: "95%" }} data-tone="muted" /></div>
                    <div><b>100%</b><span>{d.why.shift.after}</span><i style={{ width: "100%" }} /></div>
                  </div>
                </> : <>
                  <p className="presentation-body mt-[1cqw]">{item.text}</p>
                  {item.impact && <p className="presentation-body presentation-reason-impact">{item.impact}</p>}
                </>}
              </div>;
            })}
          </div>
        </section>)}
      </div>
    </Frame>,

    <Frame key="s1" k={d.stage1.kicker}>
      <div className="presentation-merged-stage">
        <div className="flex flex-col">
          <h2 className="presentation-merged-title">{d.stage1.title}</h2>
          <p className="presentation-merged-copy mt-[1cqw]">{d.stage1.lead}</p>
          <div className="flex flex-wrap gap-[0.7cqw] pt-[1.2cqw]">
            {d.stage1.facts.map(f => <span key={f} className="presentation-pill">{f}</span>)}
          </div>
        </div>
      </div>
      <div className="presentation-merged-topics presentation-combined-topics">
        <div className="presentation-combined-curriculum">
          <h3 className="presentation-merged-subtitle">{d.skills.title}</h3>
          <div className="presentation-curriculum-grid presentation-combined-grid">
            {d.skills.groups.map((group, i) => {
              const Icon = [MessageSquare, Compass, Bot, ShieldCheck, Server, Rocket][i] ?? Layers;
              return <section key={group.title} className="presentation-curriculum-card">
                <div className="presentation-curriculum-card-top">
                  <Icon aria-hidden="true" />
                  <span className="presentation-curriculum-number">0{i + 1}</span>
                </div>
                <h4 className="presentation-curriculum-card-title">{group.title}</h4>
                <ul className="presentation-curriculum-items">{group.items.map(item => <li key={item}>{item}</li>)}</ul>
              </section>;
            })}
          </div>
        </div>
        <div className="presentation-topic-art">
          <img src={engineeringArt.url} alt="" />
          <span className="presentation-art-stage">I</span>
        </div>
      </div>
      <ol className="presentation-combined-outcomes">
        {d.stage1.points.map((point, i) => <li key={point}>
          <span className="presentation-merged-action-number">0{i + 1}</span>
          <span>{point}</span>
        </li>)}
      </ol>
    </Frame>,

    <Frame key="s2" k={d.stage2.kicker}>
      <h2 className="presentation-engineering-title">{d.stage2.title}</h2>
      <p className="presentation-engineering-lead">{d.stage2.lead}</p>
      <div className="presentation-engineering-years">
        {d.stage2.years.map((year, i) => <section key={year.year} className="presentation-engineering-year">
          <div className="presentation-engineering-year-head">
            <h3>{year.year}</h3><ArrowRight aria-hidden="true" />
          </div>
          {[d.topics2.groups[i], d.topics2.groups[[4, 3, 5][i] ?? 5], year.disciplines].map((group, j) => {
            if (!group) return null;
            const Icon = [Code2, BrainCircuit, ShieldCheck, FlaskConical, Megaphone, Rocket, GraduationCap, GraduationCap, GraduationCap][i + j * 3] ?? Layers;
            return <div key={group.title} className="presentation-engineering-topic">
              <h4><Icon aria-hidden="true" />{group.title}</h4>
              <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>;
          })}
        </section>)}
      </div>
    </Frame>,

    <Frame key="path" k={d.path.kicker}>
      <div className="presentation-path-journey">
        <div className="presentation-path-hero">
          <div className="presentation-path-heading">
            <h2 className={cn(title, "presentation-path-title")}>{d.path.title}</h2>
            <div className="presentation-path-signature" aria-hidden="true">
              <span>PROTO AI</span><ArrowRight /><span>PROTO AI ENGINEERING</span>
            </div>
          </div>
          <div className="presentation-path-visual" aria-hidden="true">
            <img className="presentation-path-robot" src={engineeringArt.url} alt="" />
          </div>
        </div>
        <div className="presentation-path-track">
          {d.path.steps.map((s, i) => {
            const StepIcon = [Sparkles, Trophy, Code2, Rocket][i] ?? Layers;
            const tools = [
              [
                { src: openAiLogo.url, name: "Codex" },
                { src: anthropicLogo.url, name: "Claude Code" },
              ],
              [],
              [
                { src: pythonLogo.url, name: "Python" },
                { src: fastApiLogo.url, name: "FastAPI" },
                { src: postgresLogo.url, name: "PostgreSQL" },
                { src: dockerLogo.url, name: "Docker" },
                { src: pytorchLogo, name: "PyTorch" },
                { src: scikitLearnLogo, name: "scikit-learn" },
                { src: huggingFaceLogo, name: "Hugging Face" },
                { src: ollamaLogo, name: "Ollama" },
              ],
              [
                { src: cloudflareLogo.url, name: "Cloudflare" },
                { src: githubLogo.url, name: "GitHub" },
                { src: vercelLogo, name: "Vercel" },
                { src: sentryLogo, name: "Sentry" },
              ],
            ][i] ?? [];
            return <article key={s.label} className={cn("presentation-path-card", i === 1 && "presentation-path-selection", i === 3 && "presentation-path-final")}>
              <div className="presentation-path-card-head"><span>0{i + 1}</span><StepIcon /></div>
              <div className="presentation-path-card-copy">
                <h3>{s.label}</h3>
                <p>{s.text}</p>
              </div>
              {i === 1 ? <div className="presentation-path-selection-seal"><span><Trophy /></span><p><Check />{d.selection.steps[2]}</p></div> : <div className={cn("presentation-path-tools", i === 2 && "presentation-path-tools-four")}>
                {tools.map(tool => <span className="presentation-path-tool" key={tool.name}><img src={tool.src} alt="" /><span>{tool.name}</span></span>)}
              </div>}
              {s.note && <p className="presentation-path-note">{s.note}</p>}
            </article>;
          })}
        </div>
      </div>
    </Frame>,

    <Frame key="certificate" k={d.certificate.kicker}>
      <div className="mt-[1cqw] flex items-start gap-[2cqw]">
        <div className="w-[57cqw] shrink-0 overflow-hidden rounded-[0.6cqw] shadow-[var(--shadow-card)]"><Certificate /></div>
        <div className="flex min-w-0 flex-col gap-[1.2cqw] pt-[1cqw]">
          <h2 className="font-display text-[2.4cqw] font-bold leading-tight">{certificateKk.label}</h2>
          <p className="text-[1.3cqw] text-muted-foreground">{d.certificate.awarded}</p>
          <Button asChild className="press presentation-cta"><a href="/certificate" target="_blank" rel="noreferrer"><Download className="size-[1.6cqw]" />{certificateKk.download}</a></Button>
        </div>
      </div>
    </Frame>,
  ];
}

function Presentation() {
  const { locale } = useI18n();
  const d = twoCoursesDeck[locale];
  const list = slides(d);
  const total = list.length;
  const { slide } = Route.useSearch();
  const index = Math.min(Math.max(slide, 1), total) - 1;
  const navigate = useNavigate({ from: "/presentation" });
  const stage = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);

  const go = useCallback(
    (next: number) => {
      const n = Math.min(Math.max(next, 0), total - 1);
      void navigate({ search: { slide: n + 1 }, replace: true });
    },
    [navigate, total],
  );

  useEffect(() => {
    const heading = stage.current?.querySelector("h1, h2")?.textContent;
    document.title = `${index + 1}/${total} — ${heading ?? "Proto AI"}`;
  }, [index, total, locale]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); go(index + 1); }
      if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go(index - 1); }
      if (e.key === "Home") go(0);
      if (e.key === "End") go(total - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index, total]);

  const fullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void stage.current?.requestFullscreen();
  };

  const btn = "press presentation-nav-button";

  return (
    <div className="presentation-viewer flex min-h-dvh flex-col">
      <header className="mx-auto flex w-full max-w-[110rem] items-center justify-between px-4 py-4 sm:px-8">
        <Link to="/" className="press inline-flex items-center gap-2 text-sm font-semibold text-deck-muted hover:text-deck-accent">
          <ArrowLeft size={16} /> {d.ui.back}
        </Link>
        <span className="presentation-toolbar-brand">Proto AI <span> / </span> Engineering</span>
        <Button variant="ghost" type="button" title={d.ui.fullscreen} aria-label={d.ui.fullscreen} onClick={fullscreen} className="press inline-flex items-center gap-2 text-sm font-semibold text-deck-muted hover:text-deck-accent">
          <Expand size={16} /> <span className="hidden sm:inline">{d.ui.fullscreen}</span>
        </Button>
      </header>

      <main className="flex flex-1 items-center justify-center px-3 sm:px-8">
        <div
          ref={stage}
          className="grid w-full max-w-[min(110rem,calc((100dvh-10rem)*16/9))] place-items-center [&:fullscreen]:max-w-none [&:fullscreen]:bg-deck-bg"
          onTouchStart={(e) => { touch.current = e.touches[0]?.clientX ?? null; }}
          onTouchEnd={(e) => {
            const start = touch.current;
            const end = e.changedTouches[0]?.clientX;
            if (start == null || end == null) return;
            if (end - start < -40) go(index + 1);
            if (end - start > 40) go(index - 1);
          }}
        >
          <div className="presentation-canvas @container relative aspect-video w-full max-w-[calc(100dvh*16/9)] overflow-hidden">
            <div key={index} className="presentation-slide h-full">{list[index]}</div>
            <div className="presentation-slide-footer"><span>Proto AI / Proto AI Engineering</span><span className="presentation-page">
              {index + 1} {d.ui.of} {total}
            </span></div>
          </div>
        </div>
      </main>

      <footer className="flex items-center justify-center gap-4 py-5">
        <Button variant="ghost" size="icon" type="button" title={d.ui.prev} aria-label={d.ui.prev} className={btn} disabled={index === 0} onClick={() => go(index - 1)}>
          <ChevronLeft size={20} />
        </Button>
        <div className="presentation-dots">
          {list.map((_, i) => (
            <Button
              variant="ghost"
              size="icon"
              key={i}
              type="button"
              aria-label={`${i + 1}`}
              onClick={() => go(i)}
              aria-current={i === index ? "step" : undefined}
              className={cn("presentation-dot press", i === index && "presentation-dot-active")}
            />
          ))}
        </div>
        <Button variant="ghost" size="icon" type="button" title={d.ui.next} aria-label={d.ui.next} className={btn} disabled={index === total - 1} onClick={() => go(index + 1)}>
          <ChevronRight size={20} />
        </Button>
      </footer>
    </div>
  );
}
