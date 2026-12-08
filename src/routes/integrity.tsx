import { createFileRoute } from "@tanstack/react-router";
import { Bot, Eye, FileSearch, Scale, ShieldCheck } from "lucide-react";

import { AiLevelBadge, ModeBadge } from "@/components/lms/campus-ui";
import { Empty, PageHeader, Panel } from "@/components/lms/ui";
import { useI18n } from "@/lib/i18n";
import { aiLevels } from "@/lms/campus";
import { formatDateTime } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/integrity")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: () => rpc("assistant.myLog"),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "integrity")} | Proto AI` }],
  }),
  component: IntegrityPage,
});

const icons = [Scale, Eye, Bot, FileSearch];

function IntegrityPage() {
  const { lms, locale } = useI18n();
  const t = lms.campus.integrity;
  const log = Route.useLoaderData();

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={lms.campus.nav.tools} title={t.title} subtitle={t.subtitle} />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {t.principles.map(([title, text], index) => {
          const Icon = icons[index] ?? ShieldCheck;
          return (
            <article
              key={title}
              className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-chart-5 text-white">
                <Icon className="size-5" />
              </span>
              <span>
                <span className="block font-display font-semibold text-foreground">{title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{text}</span>
              </span>
            </article>
          );
        })}
      </div>

      <Panel title={lms.campus.ai.scaleNote}>
        <ul className="grid grid-cols-1 gap-2 md:grid-cols-5">
          {aiLevels.map((level) => (
            <li key={level} className="rounded-xl border border-border p-3">
              <AiLevelBadge level={level} />
              <p className="mt-2 text-xs text-muted-foreground">
                {lms.campus.ai.levels[level]?.text}
              </p>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title={t.myLog}>
        <p className="mb-3 text-sm text-muted-foreground">{t.myLogHint}</p>
        {log.length === 0 ? (
          <Empty icon="🗒️">{t.noLog}</Empty>
        ) : (
          <ul className="space-y-2">
            {log.map((entry) => (
              <li key={entry.id} className="rounded-xl border border-border p-3 text-sm">
                <p className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  {formatDateTime(entry.at, locale)}
                  <span className="rounded-full bg-secondary px-2 py-0.5 font-mono text-[10px] text-secondary-foreground">
                    {entry.tool}
                  </span>
                  <ModeBadge mode={entry.mode} />
                </p>
                <p className="mt-1 line-clamp-2 font-medium text-foreground">{entry.input}</p>
                <p className="mt-1 line-clamp-3 whitespace-pre-wrap text-muted-foreground">
                  {entry.output}
                </p>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}
