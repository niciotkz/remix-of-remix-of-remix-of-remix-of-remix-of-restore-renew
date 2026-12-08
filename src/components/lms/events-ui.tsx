import { Link } from "@tanstack/react-router";
import { CalendarPlus, Check, Clock, Globe2, MapPin } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAction, useLms } from "@/lms/client";
import { downloadIcs, eventWhen, isLive, kindIcons } from "@/lms/event-view";
import { formatDay } from "@/lms/format";
import { rpc } from "@/lms/rpc";
import type { EventItem, EventKind } from "@/lms/types";

export function KindBadge({ kind }: { kind: EventKind }) {
  const { lms } = useI18n();
  const Icon = kindIcons[kind];
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
      <Icon className="size-3.5" aria-hidden />
      {lms.events.kinds[kind]}
    </span>
  );
}

// The day on a card: a large number over the month, like a tear-off calendar.
function DateTile({ iso }: { iso: string }) {
  const { locale } = useI18n();
  const [day, month] = formatDay(iso, locale).split(" ");
  return (
    <div className="flex w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-border bg-background py-2 text-center">
      <span className="font-display text-2xl font-bold leading-none text-foreground">{day}</span>
      <span className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {month}
      </span>
    </div>
  );
}

export function GoingButton({
  event,
  onChange,
  className,
}: {
  event: EventItem;
  onChange: (next: { going: number; mine: boolean }) => void;
  className?: string;
}) {
  const { lms } = useI18n();
  const e = lms.events;
  const { status } = useLms();
  const run = useAction();
  const [busy, setBusy] = useState(false);
  if (event.status !== "published") return null;
  if (!status.user) {
    return (
      <Button asChild variant="outline" size="sm" className={className}>
        <Link to="/login" search={{ next: `/events/${event.id}` }}>
          {e.signInToGo}
        </Link>
      </Button>
    );
  }
  const toggle = async () => {
    setBusy(true);
    const result = await run(
      () => rpc("events.mark", { id: event.id, going: !event.mine }),
      event.mine ? e.goingRemoved : e.goingSaved,
    );
    setBusy(false);
    if (result) onChange(result);
  };
  return (
    <Button
      type="button"
      size="sm"
      variant={event.mine ? "secondary" : "default"}
      disabled={busy}
      aria-pressed={event.mine}
      onClick={toggle}
      className={cn("press", className)}
    >
      {event.mine && <Check className="size-4" aria-hidden />}
      {event.mine ? e.goingOn : e.goingButton}
    </Button>
  );
}

export function EventCard({
  event,
  now,
  onChange,
}: {
  event: EventItem;
  now: number;
  onChange: (next: { going: number; mine: boolean }) => void;
}) {
  const { lms, locale } = useI18n();
  const e = lms.events;
  const cancelled = event.status === "cancelled";
  const deadline = event.applyBy && Date.parse(event.applyBy) > now ? event.applyBy : null;
  return (
    <article
      className={cn(
        "flex gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm transition-colors hover:border-primary/40",
        cancelled && "opacity-70",
      )}
    >
      <DateTile iso={event.startsAt} />
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <KindBadge kind={event.kind} />
          {event.status !== "published" && (
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-xs font-semibold",
                event.status === "pending"
                  ? "bg-chart-4/20 text-[oklch(0.5_0.12_70)] dark:text-chart-4"
                  : "bg-destructive/10 text-destructive",
              )}
            >
              {e.statuses[event.status]}
            </span>
          )}
          {!cancelled && isLive(event, now) && (
            <span className="rounded-full bg-success/15 px-2 py-0.5 text-xs font-semibold text-success">
              {e.live}
            </span>
          )}
        </div>
        <h3 className="font-display text-base font-semibold leading-snug text-foreground">
          <Link
            to="/events/$eventId"
            params={{ eventId: event.id }}
            className={cn("hover:text-primary", cancelled && "line-through")}
          >
            {event.title}
          </Link>
        </h3>
        {event.summary && <p className="text-sm text-muted-foreground">{event.summary}</p>}
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" aria-hidden />
            {eventWhen(event, locale)}
          </span>
          <span className="inline-flex items-center gap-1">
            {event.format === "online" ? (
              <Globe2 className="size-3.5" aria-hidden />
            ) : (
              <MapPin className="size-3.5" aria-hidden />
            )}
            {[e.formats[event.format], event.place].filter(Boolean).join(" · ")}
          </span>
          {event.organizer && <span>{event.organizer}</span>}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {event.audience.map((item) => (
              <span
                key={item}
                className="rounded-full border border-border px-2 py-0.5 text-muted-foreground"
              >
                {e.audiences[item]}
              </span>
            ))}
            {deadline && (
              <span className="rounded-full bg-chart-4/15 px-2 py-0.5 font-medium text-[oklch(0.5_0.12_70)] dark:text-chart-4">
                {e.applyBy(formatDay(deadline, locale))}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {event.going > 0 && (
              <span className="text-xs text-muted-foreground">{e.going(event.going)}</span>
            )}
            <GoingButton event={event} onChange={onChange} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function CalendarButton({ event }: { event: EventItem }) {
  const { lms } = useI18n();
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="press"
      onClick={() => downloadIcs(event)}
    >
      <CalendarPlus className="size-4" aria-hidden />
      {lms.events.calendar}
    </Button>
  );
}
