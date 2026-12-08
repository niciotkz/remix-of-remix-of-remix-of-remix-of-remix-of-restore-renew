import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, Plus, Search, WifiOff } from "lucide-react";
import { useMemo, useState } from "react";
import { z } from "zod";

import { EventCard } from "@/components/lms/events-ui";
import { Empty, PageHeader } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { eventAudiences, eventFormats, eventKinds } from "@/lms/events";
import { formatMonth, toLocalParts } from "@/lms/format";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";
import type { EventAudience, EventFormat, EventItem, EventKind } from "@/lms/types";

const tabs = ["upcoming", "mine", "past", "queue"] as const;
type Tab = (typeof tabs)[number];

export const Route = createFileRoute("/events/")({
  validateSearch: z.object({ tab: z.enum(tabs).optional() }),
  loaderDeps: ({ search }) => ({ tab: search.tab ?? "upcoming" }),
  loader: async ({ context, deps }) => {
    if (context.lms.backend === "offline") {
      return { offline: true, tab: "upcoming" as Tab, items: [] as EventItem[], queued: 0 };
    }
    const user = context.lms.user;
    const teacher = user?.role === "faculty" || user?.role === "admin";
    // A tab the visitor cannot open falls back to the upcoming events.
    const tab: Tab =
      (deps.tab === "mine" && !user) || (deps.tab === "queue" && !teacher) ? "upcoming" : deps.tab;
    const [items, queue] = await Promise.all([
      tab === "mine"
        ? rpc("events.mine")
        : tab === "queue"
          ? rpc("events.queue")
          : rpc("events.list", { when: tab }),
      teacher && tab !== "queue" ? rpc("events.queue") : Promise.resolve(null),
    ]);
    return {
      offline: false,
      tab,
      items,
      queued: tab === "queue" ? items.length : (queue?.length ?? 0),
    };
  },
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "events")} | Proto AI` }],
  }),
  component: EventsPage,
});

const field = "h-10 rounded-xl border border-input bg-background px-3 text-sm";

function EventsPage() {
  const { lms } = useI18n();
  const e = lms.events;
  const data = Route.useLoaderData();
  const user = Route.useRouteContext({ select: (context) => context.lms.user });
  const teacher = user?.role === "faculty" || user?.role === "admin";

  const tabLabel: Record<Tab, string> = e.tabs;
  const shownTabs = tabs.filter((tab) => (tab !== "mine" || user) && (tab !== "queue" || teacher));

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={lms.campus.nav.tools}
        title={e.title}
        subtitle={e.subtitle}
        actions={
          user && (
            <Button asChild className="press">
              <Link to="/events/new">
                <Plus className="size-4" aria-hidden />
                {teacher ? e.add : e.suggest}
              </Link>
            </Button>
          )
        }
      />
      {data.offline ? (
        <Empty icon={<WifiOff className="size-6" />}>{e.offline}</Empty>
      ) : (
        <>
          <nav className="flex flex-wrap gap-1 border-b border-border" aria-label={e.title}>
            {shownTabs.map((tab) => (
              <Link
                key={tab}
                to="/events"
                search={tab === "upcoming" ? {} : { tab }}
                className={cn(
                  "-mb-px inline-flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-medium transition-opacity duration-150",
                  data.tab === tab
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {tabLabel[tab]}
                {tab === "queue" && data.queued > 0 && (
                  <span className="rounded-full bg-primary px-1.5 text-[11px] font-semibold text-primary-foreground">
                    {data.queued}
                  </span>
                )}
              </Link>
            ))}
          </nav>
          <EventList key={data.tab} tab={data.tab} initial={data.items} teacher={teacher} />
        </>
      )}
    </div>
  );
}

function EventList({
  tab,
  initial,
  teacher,
}: {
  tab: Tab;
  initial: EventItem[];
  teacher: boolean;
}) {
  const { lms, locale } = useI18n();
  const e = lms.events;
  const user = Route.useRouteContext({ select: (context) => context.lms.user });
  const [items, setItems] = useState(initial);
  const [kind, setKind] = useState<EventKind | "all">("all");
  const [format, setFormat] = useState<EventFormat | "all">("all");
  const [audience, setAudience] = useState<EventAudience | "all">("all");
  const [query, setQuery] = useState("");
  const [now] = useState(() => Date.now());

  const shown = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return items.filter(
      (item) =>
        (kind === "all" || item.kind === kind) &&
        (format === "all" || item.format === format) &&
        (audience === "all" || item.audience.includes(audience)) &&
        (!needle ||
          [item.title, item.summary, item.place, item.organizer].some((text) =>
            text.toLocaleLowerCase().includes(needle),
          )),
    );
  }, [items, kind, format, audience, query]);

  // Cards under month headings: "December 2026".
  const months = useMemo(() => {
    const groups: { key: string; label: string; items: EventItem[] }[] = [];
    for (const item of shown) {
      const key = toLocalParts(item.startsAt).day.slice(0, 7);
      const last = groups.at(-1);
      if (last?.key === key) last.items.push(item);
      else groups.push({ key, label: formatMonth(item.startsAt, locale), items: [item] });
    }
    return groups;
  }, [shown, locale]);

  const update = (id: string, next: { going: number; mine: boolean }) =>
    setItems((list) => list.map((item) => (item.id === id ? { ...item, ...next } : item)));

  const chip = (active: boolean) =>
    cn(
      "press rounded-full border px-3 py-1.5 text-sm transition-colors",
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border bg-card text-muted-foreground hover:text-foreground",
    );

  if (items.length === 0) {
    return (
      <Empty icon={<CalendarDays className="size-6" />}>
        <span>{e.empty[tab]}</span>
        {tab === "upcoming" && user && (
          <span className="max-w-md">{teacher ? e.emptyTeacher : e.emptyStudent}</span>
        )}
      </Empty>
    );
  }

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          <button type="button" className={chip(kind === "all")} onClick={() => setKind("all")}>
            {e.allKinds}
          </button>
          {eventKinds
            .filter((value) => items.some((item) => item.kind === value))
            .map((value) => (
              <button
                key={value}
                type="button"
                className={chip(kind === value)}
                onClick={() => setKind(value)}
              >
                {e.kinds[value]}
              </button>
            ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="relative min-w-56 flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={e.search}
              aria-label={e.search}
              className={cn(field, "w-full pl-9")}
            />
          </label>
          <select
            value={format}
            onChange={(event) => setFormat(event.target.value as EventFormat | "all")}
            aria-label={e.form.format}
            className={field}
          >
            <option value="all">{e.anyFormat}</option>
            {eventFormats.map((value) => (
              <option key={value} value={value}>
                {e.formats[value]}
              </option>
            ))}
          </select>
          <select
            value={audience}
            onChange={(event) => setAudience(event.target.value as EventAudience | "all")}
            aria-label={e.audience}
            className={field}
          >
            <option value="all">{e.forAll}</option>
            {eventAudiences.map((value) => (
              <option key={value} value={value}>
                {e.audiences[value]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {months.length === 0 ? (
        <Empty icon={<Search className="size-6" />}>{e.empty.filtered}</Empty>
      ) : (
        months.map((month) => (
          <section key={month.key} className="space-y-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              {month.label}
            </h2>
            <div className="grid gap-3 lg:grid-cols-2">
              {month.items.map((item) => (
                <EventCard
                  key={item.id}
                  event={item}
                  now={now}
                  onChange={(next) => update(item.id, next)}
                />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
