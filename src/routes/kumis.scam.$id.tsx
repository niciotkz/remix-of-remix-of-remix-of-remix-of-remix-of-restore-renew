import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleHelp,
  FileText,
  MessageCircle,
  Phone,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import type { ReactNode } from "react";

import {
  CallButton,
  KumisEyebrow,
  KumisFooter,
  KumisHeader,
  scamIcons,
} from "@/components/kumis/kumis-chrome";
import { getKumis } from "@/content/kumis";
import { useI18n } from "@/lib/i18n";
import { lmsStrings } from "@/lms/strings";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/kumis/scam/$id")({
  staticData: { chrome: "bare" },
  beforeLoad: ({ params, context }) => {
    if (!getKumis(context.locale).scams.some((scam) => scam.id === params.id)) throw notFound();
  },
  head: ({ match, params }) => {
    const scam = getKumis(match.context.locale).scams.find((item) => item.id === params.id);
    const title = `${scam?.title ?? ""} — ${lmsStrings[match.context.locale].kumis.nav}`;
    return {
      meta: [
        { title },
        { name: "description", content: scam?.short ?? "" },
        { property: "og:title", content: title },
        { property: "og:description", content: scam?.short ?? "" },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: ScamPage,
});

function Picture({ src, alt, wide }: { src?: string | undefined; alt: string; wide?: boolean }) {
  if (!src) return null;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      width={wide ? 1024 : 1280}
      height={wide ? 1792 : 720}
      className="mt-5 w-full rounded-2xl border border-border bg-card object-cover"
    />
  );
}

function Block({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <section className="border-t border-border py-8">
      <h2 className="flex items-center gap-3 font-display text-2xl font-bold">
        {icon}
        {title}
      </h2>
      {children}
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 list-disc space-y-3 ps-6 text-lg leading-relaxed marker:text-primary">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

// The author's infographic carries Russian text, so Kazakh readers and the other topics get
// this memo, drawn from the topic's own text in the reader's language.
function Memo({ title, signs, protect }: { title: string; signs: string[]; protect: string[] }) {
  const { lms } = useI18n();
  const k = lms.kumis.scam.memo;
  return (
    <section className="border-t border-border py-8">
      <h2 className="flex items-center gap-3 font-display text-2xl font-bold">
        <FileText className="size-7 text-primary" aria-hidden />
        {k.title}
      </h2>
      <p className="mt-3 text-lg text-muted-foreground">{k.text}</p>
      <figure className="mt-5 overflow-hidden rounded-3xl border-2 border-primary/25 bg-card">
        <figcaption className="border-b border-border px-6 py-5 font-display text-2xl font-extrabold text-primary">
          {title}
        </figcaption>
        <div className="grid sm:grid-cols-2">
          <div className="border-b border-border p-6 sm:border-r sm:border-b-0">
            <p className="flex items-center gap-2 text-lg font-bold text-destructive">
              <TriangleAlert className="size-6" aria-hidden />
              {k.signs}
            </p>
            <ul className="mt-4 space-y-3">
              {signs.map((item) => (
                <li key={item} className="flex gap-3 text-lg leading-snug">
                  <span aria-hidden className="w-5 shrink-0 text-center font-bold text-destructive">
                    !
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="p-6">
            <p className="flex items-center gap-2 text-lg font-bold text-success">
              <ShieldCheck className="size-6" aria-hidden />
              {k.protect}
            </p>
            <ul className="mt-4 space-y-3">
              {protect.map((item) => (
                <li key={item} className="flex gap-3 text-lg leading-snug">
                  <Check className="mt-1 size-5 shrink-0 text-success" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="flex items-center gap-3 border-t border-border px-6 py-4 text-lg font-bold">
          <Phone className="size-6 text-primary" aria-hidden />
          {k.call}
        </p>
      </figure>
    </section>
  );
}

function ScamPage() {
  const { id } = Route.useParams();
  const { lms, locale } = useI18n();
  const k = lms.kumis.scam;
  const c = getKumis(locale);
  const index = c.scams.findIndex((item) => item.id === id);
  const scam = c.scams[index];
  if (!scam) return null;
  const prev = c.scams[index - 1];
  const next = c.scams[index + 1];
  const Icon = scamIcons[scam.id] ?? ShieldCheck;
  const images = scam.sectionImages;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <KumisHeader />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-8 md:py-12">
        <Link
          to="/kumis"
          hash="types"
          className="press inline-flex min-h-12 items-center gap-2 text-base font-semibold text-primary"
        >
          <ArrowLeft className="size-5" aria-hidden />
          {k.back}
        </Link>
        <div className="mt-6 flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
            <Icon className="size-6" aria-hidden />
          </span>
          <KumisEyebrow>{k.eyebrow}</KumisEyebrow>
        </div>
        <h1 className="type-title mt-4">{scam.title}</h1>
        <p className="mt-3 text-base text-muted-foreground">
          {k.audience} {scam.audience.map((item) => c.audiences[item]).join(", ")}
        </p>
        <p className="mt-6 text-xl leading-relaxed">{scam.how}</p>
        <Picture src={scam.image} alt={k.illustration(scam.title)} />

        <div className="mt-10">
          <Block
            title={k.phrases}
            icon={<MessageCircle className="size-7 text-primary" aria-hidden />}
          >
            <Picture src={images?.phrases} alt={k.illustration(k.phrases)} />
            <div className="mt-5 space-y-3">
              {scam.phrases.map((phrase) => (
                <blockquote
                  key={phrase}
                  className="rounded-r-xl border-l-4 border-primary/40 bg-secondary px-5 py-4 text-lg"
                >
                  «{phrase}»
                </blockquote>
              ))}
            </div>
          </Block>
          <Block
            title={k.signs}
            icon={<TriangleAlert className="size-7 text-destructive" aria-hidden />}
          >
            <Picture src={images?.signs} alt={k.illustration(k.signs)} />
            <List items={scam.signs} />
          </Block>
          <Block
            title={k.protect}
            icon={<ShieldCheck className="size-7 text-success" aria-hidden />}
          >
            <Picture src={images?.protect} alt={k.illustration(k.protect)} />
            <List items={scam.protect} />
          </Block>
          <Block
            title={k.ifHappened}
            icon={<CircleHelp className="size-7 text-primary" aria-hidden />}
          >
            <Picture src={images?.ifHappened} alt={k.illustration(k.ifHappened)} />
            <List items={scam.ifHappened} />
          </Block>
          {scam.infographic && locale === "ru" ? (
            <Block
              title={k.infographic}
              icon={<FileText className="size-7 text-primary" aria-hidden />}
            >
              <p className="mt-3 text-lg text-muted-foreground">{k.infographicText}</p>
              <Picture src={scam.infographic} alt={k.illustration(scam.title)} wide />
            </Block>
          ) : (
            <Memo title={scam.title} signs={scam.signs} protect={scam.protect} />
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <CallButton number="102" label={k.call} primary />
        </div>
        {scam.author && (
          <p className="mt-8 text-lg text-muted-foreground">
            {k.author} <strong className="text-foreground">{scam.author}</strong>
          </p>
        )}

        <nav className="mt-10 grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
          {prev && (
            <Link
              to="/kumis/scam/$id"
              params={{ id: prev.id }}
              className="press surface flex flex-col rounded-2xl bg-card p-5 hover:shadow-[var(--shadow-card-hover)]"
            >
              <span className="flex items-center gap-2 text-base text-muted-foreground">
                <ArrowLeft className="size-4" aria-hidden />
                {k.prev}
              </span>
              <span className="mt-1 text-lg font-semibold">{prev.title}</span>
            </Link>
          )}
          {next && (
            <Link
              to="/kumis/scam/$id"
              params={{ id: next.id }}
              className={cn(
                "press surface flex flex-col rounded-2xl bg-card p-5 text-right hover:shadow-[var(--shadow-card-hover)]",
                !prev && "sm:col-start-2",
              )}
            >
              <span className="flex items-center justify-end gap-2 text-base text-muted-foreground">
                {k.next}
                <ArrowRight className="size-4" aria-hidden />
              </span>
              <span className="mt-1 text-lg font-semibold">{next.title}</span>
            </Link>
          )}
        </nav>
      </main>
      <KumisFooter />
    </div>
  );
}
