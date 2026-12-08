import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  Ban,
  Clock,
  ExternalLink,
  Globe2,
  Link2,
  MapPin,
  Pencil,
  Trash2,
  Users,
  WifiOff,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";

import { CalendarButton, GoingButton, KindBadge } from "@/components/lms/events-ui";
import { Markdown } from "@/components/lms/markdown";
import { Avatar, Empty, Panel } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAction } from "@/lms/client";
import { eventWhen, isLive } from "@/lms/event-view";
import { formatDay, formatFullDate } from "@/lms/format";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/events/$eventId")({
  loader: async ({ context, params }) =>
    context.lms.backend === "offline" ? null : rpc("events.get", { id: params.eventId }),
  head: ({ loaderData, match }) => ({
    meta: [
      {
        title: `${loaderData?.title ?? titleWord(match.context.locale, "events")} | Proto AI`,
      },
    ],
  }),
  component: EventPage,
});

function Fact({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 text-primary">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
        <div className="text-sm text-foreground">{children}</div>
      </div>
    </div>
  );
}

function EventPage() {
  const { lms, locale } = useI18n();
  const e = lms.events;
  const loaded = Route.useLoaderData();
  const router = useRouter();
  const navigate = useNavigate();
  const run = useAction();
  const [marks, setMarks] = useState<{ going: number; mine: boolean } | null>(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [now] = useState(() => Date.now());

  if (!loaded) {
    return <Empty icon={<WifiOff className="size-6" />}>{e.offline}</Empty>;
  }
  const event = marks ? { ...loaded, ...marks } : loaded;
  const cancelled = event.status === "cancelled";
  const deadline = event.applyBy;

  const act = async (task: () => Promise<unknown>, success: string) => {
    setBusy(true);
    const result = await run(task, success);
    setBusy(false);
    if (result) {
      setMarks(null);
      await router.invalidate();
    }
    return result;
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    toast.success(e.copied);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        to="/events"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {e.back}
      </Link>

      {event.status === "pending" && (
        <p className="rounded-2xl border border-chart-4/40 bg-chart-4/10 px-4 py-3 text-sm text-foreground">
          {e.pendingBanner}
        </p>
      )}
      {event.status === "rejected" && (
        <p className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {e.rejectedBanner(event.reviewNote)}
        </p>
      )}
      {cancelled && (
        <p className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
          {e.cancelledBanner}
        </p>
      )}

      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <KindBadge kind={event.kind} />
          {!cancelled && isLive(event, now) && (
            <span className="rounded-full bg-success/15 px-2 py-0.5 text-xs font-semibold text-success">
              {e.live}
            </span>
          )}
        </div>
        <h1
          className={cn(
            "font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl",
            cancelled && "line-through",
          )}
        >
          {event.title}
        </h1>
        {event.summary && (
          <p className="max-w-2xl text-base text-muted-foreground">{event.summary}</p>
        )}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <GoingButton
            event={event}
            onChange={(next) => {
              setMarks(next);
              // The author and admins also see the list of who is going update.
              if (event.attendees) void router.invalidate();
            }}
          />
          {event.url && (
            <Button asChild variant="outline" size="sm" className="press">
              <a href={event.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="size-4" aria-hidden />
                {e.register}
              </a>
            </Button>
          )}
          {event.status !== "pending" && event.status !== "rejected" && (
            <CalendarButton event={event} />
          )}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="press"
            onClick={() => void copyLink()}
          >
            <Link2 className="size-4" aria-hidden />
            {e.copyLink}
          </Button>
          {event.going > 0 && (
            <span className="text-sm text-muted-foreground">{e.going(event.going)}</span>
          )}
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
        <div className="space-y-6">
          {event.canReview && (
            <Panel title={e.review.title}>
              <p className="text-sm text-muted-foreground">{e.review.text}</p>
              <label className="mt-3 block space-y-1.5">
                <span className="text-sm font-medium text-foreground">{e.review.note}</span>
                <input
                  value={note}
                  maxLength={500}
                  onChange={(change) => setNote(change.target.value)}
                  placeholder={e.review.notePlaceholder}
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                />
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  type="button"
                  className="press"
                  disabled={busy}
                  onClick={() =>
                    void act(
                      () => rpc("events.review", { id: event.id, approve: true, note: "" }),
                      e.review.approved,
                    )
                  }
                >
                  {e.review.approve}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="press"
                  disabled={busy || note.trim().length < 3}
                  onClick={() =>
                    void act(
                      () =>
                        rpc("events.review", { id: event.id, approve: false, note: note.trim() }),
                      e.review.rejected,
                    )
                  }
                >
                  {e.review.reject}
                </Button>
              </div>
            </Panel>
          )}

          {event.body ? (
            <Panel>
              <Markdown text={event.body} />
            </Panel>
          ) : null}

          {event.attendees && (
            <Panel title={`${e.attendees} · ${event.attendees.length}`}>
              {event.attendees.length === 0 ? (
                <p className="text-sm text-muted-foreground">{e.noAttendees}</p>
              ) : (
                <ul className="grid gap-2 sm:grid-cols-2">
                  {event.attendees.map((person) => (
                    <li key={person.id} className="flex items-center gap-2 text-sm">
                      <Avatar name={person.name} hue={person.hue} size={28} />
                      <span className="min-w-0 truncate">{person.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {lms.roles[person.role]}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          )}
        </div>

        <aside className="space-y-4">
          <Panel>
            <div className="space-y-4">
              <Fact icon={<Clock className="size-4" />} label={e.when}>
                <p>{eventWhen(event, locale)}</p>
                <p className="text-xs text-muted-foreground">
                  {formatFullDate(event.startsAt, locale)} · {e.form.timeZone}
                </p>
              </Fact>
              <Fact
                icon={
                  event.format === "online" ? (
                    <Globe2 className="size-4" />
                  ) : (
                    <MapPin className="size-4" />
                  )
                }
                label={e.where}
              >
                <p>{e.formats[event.format]}</p>
                {event.place && <p className="text-muted-foreground">{event.place}</p>}
              </Fact>
              {event.organizer && (
                <Fact icon={<Users className="size-4" />} label={e.organizer}>
                  {event.organizer}
                </Fact>
              )}
              <Fact icon={<Users className="size-4" />} label={e.audience}>
                {event.audience.map((item) => e.audiences[item]).join(", ")}
              </Fact>
              {deadline && (
                <p
                  className={cn(
                    "rounded-xl px-3 py-2 text-sm font-medium",
                    Date.parse(deadline) > now
                      ? "bg-chart-4/15 text-[oklch(0.5_0.12_70)] dark:text-chart-4"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  {Date.parse(deadline) > now
                    ? e.applyBy(formatDay(deadline, locale))
                    : e.applyClosed}
                </p>
              )}
              {event.authorName && (
                <p className="text-xs text-muted-foreground">{e.addedBy(event.authorName)}</p>
              )}
            </div>
          </Panel>

          {(event.canEdit || event.canCancel || event.canRemove) && (
            <div className="flex flex-wrap gap-2">
              {event.canEdit && (
                <Button asChild variant="outline" size="sm" className="press">
                  <Link to="/events/edit/$eventId" params={{ eventId: event.id }}>
                    <Pencil className="size-4" aria-hidden />
                    {e.edit}
                  </Link>
                </Button>
              )}
              {event.canCancel && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="press"
                  disabled={busy}
                  onClick={() => {
                    if (!window.confirm(e.cancelConfirm)) return;
                    void act(() => rpc("events.cancel", { id: event.id }), e.cancelled);
                  }}
                >
                  <Ban className="size-4" aria-hidden />
                  {e.cancelEvent}
                </Button>
              )}
              {event.canRemove && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="press text-destructive hover:text-destructive"
                  disabled={busy}
                  onClick={async () => {
                    if (!window.confirm(e.removeConfirm)) return;
                    setBusy(true);
                    const result = await run(
                      () => rpc("events.remove", { id: event.id }),
                      e.removed,
                    );
                    setBusy(false);
                    if (result) await navigate({ to: "/events" });
                  }}
                >
                  <Trash2 className="size-4" aria-hidden />
                  {e.remove}
                </Button>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
