import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ExternalLink, Info, Loader2, Rocket, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { PageHeader } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAction } from "@/lms/client";
import { requireUser } from "@/lms/guards";
import type { Audience, Opportunity } from "@/lms/opportunities";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/opportunities")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: () => rpc("library.opportunities"),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "opportunities")} | Proto AI` }],
  }),
  component: OpportunitiesPage,
});

const field = "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm";

function OpportunitiesPage() {
  const { lms, locale } = useI18n();
  const o = lms.campus.opportunities;
  const items = Route.useLoaderData();
  const user = Route.useRouteContext({ select: (context) => context.lms.user });
  const [audience, setAudience] = useState<Audience | "all">(
    user?.role === "student" ? "student" : "all",
  );
  const [selected, setSelected] = useState<Opportunity | null>(null);
  const shown = items.filter((item) => audience === "all" || item.audience.includes(audience));

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={lms.campus.nav.tools} title={o.title} subtitle={o.subtitle} />
      <p className="flex items-start gap-2 rounded-2xl border border-chart-4/40 bg-chart-4/10 px-4 py-3 text-sm text-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-chart-4" />
        {o.verify}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {(["all", "faculty", "young", "student"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setAudience(value)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm transition-colors",
              audience === value
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            {value === "all" ? o.all : o.audience[value]}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((item) => (
          <article
            key={item.id}
            className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm"
          >
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-chart-5 text-white">
                <Rocket className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium text-primary">
                  {o.kinds[item.kind]} · {item.org}
                </span>
                <span className="block font-display font-semibold leading-snug text-foreground">
                  {item.title[locale]}
                </span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{item.summary[locale]}</p>
            {item.amount && (
              <p className="text-sm font-semibold text-foreground">{item.amount[locale]}</p>
            )}
            <div className="flex flex-wrap gap-1">
              {item.audience.map((value) => (
                <span
                  key={value}
                  className="rounded-full bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground"
                >
                  {o.audience[value]}
                </span>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap gap-2 pt-1">
              <Button size="sm" onClick={() => setSelected(item)}>
                <Sparkles />
                {o.prepare}
              </Button>
              <Button asChild size="sm" variant="outline">
                <a href={item.url} target="_blank" rel="noreferrer">
                  <ExternalLink />
                  {o.site}
                </a>
              </Button>
            </div>
          </article>
        ))}
      </div>
      {selected && (
        <ApplicationForm
          key={selected.id}
          opportunity={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

function ApplicationForm({
  opportunity,
  onClose,
}: {
  opportunity: Opportunity;
  onClose: () => void;
}) {
  const { lms, locale } = useI18n();
  const o = lms.campus.opportunities;
  const navigate = useNavigate();
  const run = useAction();
  const [fields, setFields] = useState({
    title: "",
    problem: "",
    solution: "",
    results: "",
    team: "",
  });
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLElement>(null);
  // The form opens below the cards, so bring it into view.
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <section
      ref={ref}
      className="scroll-mt-20 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/5 to-chart-5/5 p-5 shadow-sm"
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-primary">{o.formTitle}</p>
          <h2 className="font-display text-xl font-semibold text-foreground">
            {opportunity.title[locale]}
          </h2>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} aria-label={lms.actions.cancel}>
          <X />
        </Button>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_16rem]">
        <form
          className="space-y-3"
          onSubmit={async (event) => {
            event.preventDefault();
            setBusy(true);
            const made = await run(
              () => rpc("assistant.application", { opportunityId: opportunity.id, locale, fields }),
              o.ready,
            );
            setBusy(false);
            if (made) await navigate({ to: "/documents/$docId", params: { docId: made.id } });
          }}
        >
          <label className="block text-sm">
            {o.fields.title}
            <input
              required
              minLength={3}
              value={fields.title}
              onChange={(event) => setFields({ ...fields, title: event.target.value })}
              className={`mt-1 ${field}`}
            />
          </label>
          {(["problem", "solution", "results", "team"] as const).map((key) => (
            <label key={key} className="block text-sm">
              {o.fields[key]}
              <textarea
                value={fields[key]}
                onChange={(event) => setFields({ ...fields, [key]: event.target.value })}
                rows={key === "team" ? 2 : 3}
                className="mt-1 w-full rounded-xl border border-input bg-background p-3 text-sm"
              />
            </label>
          ))}
          <Button type="submit" disabled={busy}>
            {busy ? <Loader2 className="animate-spin" /> : <Sparkles />}
            {o.generate}
          </Button>
        </form>
        <div className="rounded-xl bg-background/70 p-3">
          <p className="text-xs font-medium text-muted-foreground">{o.sections}</p>
          <ol className="mt-2 list-decimal space-y-1 pl-4 text-sm text-foreground/90">
            {opportunity.sections[locale].map((section) => (
              <li key={section}>{section}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
