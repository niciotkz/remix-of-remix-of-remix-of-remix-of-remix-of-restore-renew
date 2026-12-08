import { createFileRoute, Link } from "@tanstack/react-router";

import { CopyButton } from "@/components/copy-button";
import { SectionTitle } from "@/components/site-chrome";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/lib/i18n";
import { ui } from "@/lib/ui-strings";

export const Route = createFileRoute("/templates")({
  component: TemplatesPage,
  head: ({ match }) => {
    const t = ui[match.context.locale].templates;
    return {
      meta: [
        { title: t.metaTitle },
        { name: "description", content: t.metaDescription },
        { property: "og:title", content: t.ogTitle },
        { property: "og:description", content: t.ogDescription },
        { property: "og:type", content: "website" },
      ],
    };
  },
});

function TemplatesPage() {
  const { t, content } = useI18n();
  const { templates } = content;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <SectionTitle>{t.templates.title}</SectionTitle>
      <p className="mt-2 text-sm text-muted-foreground">{t.templates.intro(templates.length)}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {templates.map((template) => (
          <TemplateCard
            key={`${template.lessonId}-${template.name}`}
            name={template.name}
            body={template.body}
            code={template.code}
            lesson={template.lesson}
            lessonId={template.lessonId}
          />
        ))}
      </div>
    </div>
  );
}

function TemplateCard({
  name,
  body,
  code,
  lesson,
  lessonId,
}: {
  name: string;
  body: string;
  code: string;
  lesson: string;
  lessonId: string;
}) {
  return (
    <div className="flex flex-col rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="font-display text-sm font-semibold text-foreground">{name}</p>
        <Badge variant="secondary" className="shrink-0 text-xs">
          {code}
        </Badge>
      </div>
      <p className="mt-3 flex-1 whitespace-pre-wrap rounded-lg bg-secondary px-3 py-2.5 font-mono text-sm text-secondary-foreground">
        {body}
      </p>
      <div className="mt-3 flex items-center justify-between gap-2">
        <Link
          to="/lesson/$lessonId"
          params={{ lessonId }}
          className="truncate text-xs text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
        >
          {lesson}
        </Link>
        <CopyButton text={body} />
      </div>
    </div>
  );
}
