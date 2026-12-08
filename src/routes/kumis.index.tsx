import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, RotateCcw, ShieldCheck } from "lucide-react";
import { useState } from "react";

import guardian from "@/assets/kumis/ai-guardian.jpg";
import { MessageChecker } from "@/components/kumis/checker";
import {
  CallButton,
  KumisEyebrow,
  KumisFooter,
  KumisHeader,
  kumisFrame,
  kumisOutline,
  kumisPrimary,
  scamIcons,
} from "@/components/kumis/kumis-chrome";
import { audiences, getKumis, type Audience } from "@/content/kumis";
import { useI18n } from "@/lib/i18n";
import { lmsStrings } from "@/lms/strings";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/kumis/")({
  staticData: { chrome: "bare" },
  head: ({ match }) => {
    const k = lmsStrings[match.context.locale].kumis;
    return {
      meta: [
        { title: k.metaTitle },
        { name: "description", content: k.metaDescription },
        { property: "og:title", content: k.metaTitle },
        { property: "og:description", content: k.metaDescription },
        { property: "og:type", content: "website" },
      ],
    };
  },
  component: KumisPage,
});

// The page is white throughout: sections are parted by hairlines and space, not by fills.
const section = "scroll-mt-20 border-t border-border";
const card = "rounded-2xl border border-border bg-card";
const cardLink = cn(card, "press transition-colors duration-150 hover:border-primary/50");

function KumisPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <KumisHeader anchors />
      <main>
        <Hero />
        <Authors />
        <MessageChecker />
        <Rules />
        <Types />
        <Quiz />
        <FirstAid />
      </main>
      <KumisFooter />
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  tone,
}: {
  eyebrow: string;
  title: string;
  tone?: "danger";
}) {
  return (
    <>
      <KumisEyebrow {...(tone ? { tone } : {})}>{eyebrow}</KumisEyebrow>
      <h2 className="type-title mt-3">{title}</h2>
    </>
  );
}

function Hero() {
  const { lms, locale } = useI18n();
  const k = lms.kumis;
  const c = getKumis(locale);
  const facts: [number, string][] = [
    [c.scams.length, k.hero.facts.scams],
    [c.scams.filter((scam) => scam.author).length, k.hero.facts.authors],
    [c.rules.length, k.hero.facts.rules],
    [c.quiz.length, k.hero.facts.quiz],
  ];
  return (
    <section>
      <div
        className={cn(
          kumisFrame,
          "grid items-center gap-6 pt-10 md:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10",
        )}
      >
        <div>
          <KumisEyebrow>{k.hero.eyebrow}</KumisEyebrow>
          <h1 className="type-display mt-4">{k.hero.title}</h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted-foreground">
            {k.hero.lead}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#check" className={kumisPrimary}>
              {k.hero.check}
              <ArrowUpRight className="size-5" aria-hidden />
            </a>
            <Link to="/kumis/help" className={kumisOutline}>
              {k.hero.help}
              <ArrowRight className="size-5" aria-hidden />
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-base">
            {k.hero.trust.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="size-5 text-success" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
        {/* The picture has a white ground, so it sits on the page without a frame; the dark
            theme gives it rounded corners instead. */}
        <img
          src={guardian}
          alt={k.hero.image}
          width={1920}
          height={1024}
          className="aspect-[4/3] w-full object-cover object-[78%_center] [mask-image:linear-gradient(to_bottom,black_80%,transparent)] max-lg:max-h-80 dark:rounded-3xl"
        />
      </div>
      <dl className={cn(kumisFrame, "mt-6 grid grid-cols-2 md:grid-cols-4")}>
        {facts.map(([value, label]) => (
          <div
            key={label}
            className="flex flex-col-reverse border-t border-border py-6 md:border-l md:pl-6 md:first:border-l-0 md:first:pl-0"
          >
            <dt className="mt-1 text-base text-muted-foreground">{label}</dt>
            <dd className="font-display text-5xl font-extrabold text-primary">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Authors() {
  const { lms, locale } = useI18n();
  const k = lms.kumis.authors;
  const signed = getKumis(locale).scams.filter((scam) => scam.author);
  return (
    <section className={section}>
      <div
        className={cn(
          kumisFrame,
          "grid gap-8 py-14 md:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12",
        )}
      >
        <div>
          <SectionTitle eyebrow={k.eyebrow} title={k.title} />
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{k.text}</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {signed.map((scam) => (
            <li key={scam.id}>
              <Link
                to="/kumis/scam/$id"
                params={{ id: scam.id }}
                className={cn(cardLink, "flex h-full items-center gap-4 p-4")}
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-primary/30 font-display text-lg font-bold text-primary">
                  {scam.author?.charAt(0)}
                </span>
                <span>
                  <span className="block text-lg font-semibold">{scam.author}</span>
                  <span className="block text-base leading-snug text-muted-foreground">
                    {scam.title}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Rules() {
  const { lms, locale } = useI18n();
  const rules = getKumis(locale).rules;
  return (
    <section id="rules" className={section}>
      <div className={cn(kumisFrame, "py-14 md:py-20")}>
        <h2 className="type-title flex items-center gap-3">
          <ShieldCheck className="size-10 shrink-0 text-primary" aria-hidden />
          {lms.kumis.rules.title}
        </h2>
        <ol className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
          {rules.map((rule, index) => (
            <li key={rule} className="border-t-2 border-primary pt-4">
              <span className="font-display text-4xl font-extrabold text-primary">
                0{index + 1}
              </span>
              <p className="mt-2 text-lg font-medium leading-snug">{rule}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Types() {
  const { lms, locale } = useI18n();
  const k = lms.kumis.types;
  const c = getKumis(locale);
  const [audience, setAudience] = useState<Audience | "all">("all");
  const list =
    audience === "all" ? c.scams : c.scams.filter((scam) => scam.audience.includes(audience));
  const options: [Audience | "all", string][] = [
    ["all", k.all],
    ...audiences.map((id): [Audience, string] => [id, c.audiences[id]]),
  ];
  return (
    <section id="types" className={section}>
      <div className={cn(kumisFrame, "py-14 md:py-20")}>
        <SectionTitle eyebrow={k.eyebrow} title={k.title} />
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={k.filter}>
          {options.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={audience === id}
              onClick={() => setAudience(id)}
              className={cn(
                "press min-h-12 rounded-full border-2 px-5 text-base font-semibold",
                audience === id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-foreground hover:border-primary/50",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((scam) => {
            const Icon = scamIcons[scam.id] ?? ShieldCheck;
            return (
              <li key={scam.id}>
                <Link
                  to="/kumis/scam/$id"
                  params={{ id: scam.id }}
                  className={cn(cardLink, "group flex h-full flex-col p-6")}
                >
                  <span className="flex items-center justify-between">
                    <Icon className="size-8 text-primary" strokeWidth={1.75} aria-hidden />
                    <ArrowUpRight
                      className="size-5 text-muted-foreground transition-colors group-hover:text-primary"
                      aria-hidden
                    />
                  </span>
                  <span className="mt-5 block font-display text-xl font-bold leading-snug">
                    {scam.title}
                  </span>
                  <span className="mt-2 block text-base leading-relaxed text-muted-foreground">
                    {scam.short}
                  </span>
                  <span className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-6 text-base">
                    <span className="font-semibold text-primary">{k.more} →</span>
                    {scam.author && (
                      <span className="text-muted-foreground">{k.author(scam.author)}</span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Quiz() {
  const { lms, locale } = useI18n();
  const k = lms.kumis.quiz;
  const quiz = getKumis(locale).quiz;
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const answered = Object.keys(answers).length;
  const score = quiz.filter((question, index) => answers[index] === question.correct).length;
  return (
    <section id="quiz" className={section}>
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-8 md:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <SectionTitle eyebrow={k.eyebrow} title={k.title} />
          </div>
          <span className="shrink-0 font-display text-2xl font-bold tabular-nums text-primary">
            {answered} / {quiz.length}
          </span>
        </div>
        <ol className="mt-8 space-y-4">
          {quiz.map((question, index) => {
            const picked = answers[index];
            const shown = picked !== undefined;
            return (
              <li key={question.q} className={cn(card, "p-5 md:p-6")}>
                <p className="text-lg font-semibold">
                  {index + 1}. {question.q}
                </p>
                <div className="mt-4 grid gap-2">
                  {question.options.map((option, choice) => {
                    const right = shown && choice === question.correct;
                    const wrong = shown && picked === choice && !right;
                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={shown}
                        onClick={() => setAnswers({ ...answers, [index]: choice })}
                        className={cn(
                          "press flex min-h-12 items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-lg",
                          right
                            ? "border-success text-success"
                            : wrong
                              ? "border-destructive text-destructive"
                              : "border-border hover:border-primary/50 disabled:text-muted-foreground disabled:hover:border-border",
                        )}
                      >
                        {right && <Check className="size-5 shrink-0" aria-hidden />}
                        {option}
                      </button>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ol>
        {answered === quiz.length && (
          <div className="mt-6 border-t border-border pt-6" aria-live="polite">
            <p className="font-display text-2xl font-bold text-primary">
              {k.result(score, quiz.length)}
            </p>
            <p className="mt-2 text-lg text-muted-foreground">
              {score === quiz.length ? k.perfect : k.reread}
            </p>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className={cn(kumisOutline, "mt-4")}
            >
              <RotateCcw className="size-5" aria-hidden />
              {k.again}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function FirstAid() {
  const { lms, locale } = useI18n();
  const k = lms.kumis.firstAid;
  const steps = getKumis(locale).firstSteps;
  return (
    <section className={section}>
      <div className={cn(kumisFrame, "py-14 md:py-20")}>
        <SectionTitle eyebrow={k.eyebrow} title={k.title} tone="danger" />
        <ol className="mt-8 grid gap-6 sm:grid-cols-2">
          {steps.map((step, index) => (
            <li key={step} className="flex gap-4 text-lg leading-relaxed">
              <span className="font-display text-2xl font-extrabold text-destructive">
                0{index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/kumis/help" className={kumisPrimary}>
            {k.plan}
            <ArrowRight className="size-5" aria-hidden />
          </Link>
          <CallButton number="102" label={k.call102} />
          <CallButton number="112" label={k.call112} />
        </div>
      </div>
    </section>
  );
}
