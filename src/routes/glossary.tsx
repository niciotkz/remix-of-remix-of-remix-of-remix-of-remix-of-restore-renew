import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { SectionTitle } from "@/components/site-chrome";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { glossaryKey } from "@/content";
import { useI18n } from "@/lib/i18n";
import { ui } from "@/lib/ui-strings";

export const Route = createFileRoute("/glossary")({
  component: GlossaryPage,
  head: ({ match }) => {
    const t = ui[match.context.locale].glossary;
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

function GlossaryPage() {
  const { t, content, locale } = useI18n();
  const { glossary } = content;
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      glossary.filter(
        (entry) => !q || entry.t.toLowerCase().includes(q) || entry.d.toLowerCase().includes(q),
      ),
    [q, glossary],
  );

  const groups = useMemo(() => {
    const map = new Map<string, typeof glossary>();
    for (const entry of filtered) {
      // Uzbek oʻ, gʻ, sh and ch are letters of their own and head their own group.
      const key = glossaryKey(entry.t);
      const pair = locale === "uz" ? /^(oʻ|gʻ|sh|ch)/i.exec(key)?.[0] : undefined;
      const letter = pair
        ? `${pair[0]?.toUpperCase()}${pair.slice(1).toLowerCase()}`
        : (key[0] ?? "").toUpperCase();
      const list = map.get(letter);
      if (list) list.push(entry);
      else map.set(letter, [entry]);
    }
    return [...map.entries()];
  }, [filtered, locale]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <SectionTitle>{t.glossary.title}</SectionTitle>
      <p className="mt-2 text-sm text-muted-foreground">{t.glossary.intro(glossary.length)}</p>

      <div className="relative mt-6 max-w-md">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.glossary.placeholder}
          className="pl-9"
          aria-label={t.glossary.searchLabel}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-sm text-muted-foreground">{t.glossary.empty}</p>
      ) : (
        <div className="mt-8 space-y-8">
          {groups.map(([letter, entries]) => (
            <section key={letter}>
              <h2 className="font-display text-lg font-bold text-primary">{letter}</h2>
              <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                {entries.map((entry) => (
                  <div
                    key={`${entry.t}-${entry.lessonId}`}
                    className="rounded-xl border border-border bg-card p-4"
                  >
                    <dt className="flex items-start justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-foreground">
                        {entry.t}
                      </span>
                      <Badge variant="secondary" className="shrink-0 text-xs">
                        {entry.code}
                      </Badge>
                    </dt>
                    <dd className="mt-1.5 text-sm text-muted-foreground">{entry.d}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
