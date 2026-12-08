import { useNavigate } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAction } from "@/lms/client";
import { eventAudiences, eventFormats, eventKinds, isEventLink } from "@/lms/events";
import { fromLocalParts, toLocalParts } from "@/lms/format";
import { rpc } from "@/lms/rpc";
import type { EventAudience, EventDetail, EventFormat, EventKind } from "@/lms/types";

type Form = {
  kind: EventKind;
  title: string;
  summary: string;
  body: string;
  startDay: string;
  startTime: string;
  endDay: string;
  endTime: string;
  applyDay: string;
  format: EventFormat;
  place: string;
  organizer: string;
  audience: EventAudience[];
  url: string;
};

const blank: Form = {
  kind: "hackathon",
  title: "",
  summary: "",
  body: "",
  startDay: "",
  startTime: "10:00",
  endDay: "",
  endTime: "18:00",
  applyDay: "",
  format: "offline",
  place: "",
  organizer: "",
  audience: ["student"],
  url: "",
};

function fromEvent(event: EventDetail): Form {
  const start = toLocalParts(event.startsAt);
  const end = event.endsAt ? toLocalParts(event.endsAt) : null;
  return {
    kind: event.kind,
    title: event.title,
    summary: event.summary,
    body: event.body,
    startDay: start.day,
    startTime: start.time,
    endDay: end?.day ?? "",
    endTime: end?.time ?? "18:00",
    applyDay: event.applyBy ? toLocalParts(event.applyBy).day : "",
    format: event.format,
    place: event.place,
    organizer: event.organizer,
    audience: event.audience,
    url: event.url,
  };
}

const input = "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm";

function Field({
  label,
  hint,
  error,
  children,
  className,
}: {
  label: string;
  hint?: string | undefined;
  error?: string | undefined;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block space-y-1.5", className)}>
      <span className="text-sm font-medium text-foreground">{label}</span>
      {children}
      {error ? (
        <span className="block text-xs font-medium text-destructive">{error}</span>
      ) : (
        hint && <span className="block text-xs text-muted-foreground">{hint}</span>
      )}
    </label>
  );
}

// Adding, suggesting and editing an event. A student's event goes for review; faculty and
// admins publish straight away.
export function EventForm({ event, teacher }: { event?: EventDetail; teacher: boolean }) {
  const { lms } = useI18n();
  const e = lms.events;
  const f = e.form;
  const run = useAction();
  const navigate = useNavigate();
  const [form, setForm] = useState<Form>(() => (event ? fromEvent(event) : blank));
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const set = <K extends keyof Form>(key: K, value: Form[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const startsAt =
    form.startDay && form.startTime ? fromLocalParts(form.startDay, form.startTime) : null;
  const endsAt = form.endDay ? fromLocalParts(form.endDay, form.endTime || "23:59") : null;
  const errors = {
    title: form.title.trim().length < 3 ? f.needTitle : undefined,
    start: startsAt ? undefined : f.needStart,
    end: startsAt && endsAt && endsAt < startsAt ? f.badEnd : undefined,
    audience: form.audience.length === 0 ? f.needAudience : undefined,
    url: isEventLink(form.url.trim()) ? undefined : f.badUrl,
  };
  const valid = Object.values(errors).every((value) => !value);
  const shown = (key: keyof typeof errors) => (tried ? errors[key] : undefined);

  const submit = async () => {
    setTried(true);
    if (!valid || !startsAt) return;
    setBusy(true);
    const result = await run(() =>
      rpc("events.save", {
        ...(event ? { id: event.id } : {}),
        kind: form.kind,
        title: form.title.trim(),
        summary: form.summary.trim(),
        body: form.body.trim(),
        startsAt,
        endsAt,
        applyBy: form.applyDay ? fromLocalParts(form.applyDay, "23:59") : null,
        format: form.format,
        place: form.place.trim(),
        organizer: form.organizer.trim(),
        audience: form.audience,
        url: form.url.trim(),
      }),
    );
    setBusy(false);
    if (!result) return;
    toast.success(result.status === "pending" ? f.sent : event ? f.saved : f.published);
    await navigate({ to: "/events/$eventId", params: { eventId: result.id } });
  };

  const toggleAudience = (value: EventAudience) =>
    set(
      "audience",
      form.audience.includes(value)
        ? form.audience.filter((item) => item !== value)
        : eventAudiences.filter((item) => item === value || form.audience.includes(item)),
    );

  return (
    <form
      noValidate
      onSubmit={(submitEvent) => {
        submitEvent.preventDefault();
        void submit();
      }}
      className="space-y-6"
    >
      {!teacher && (
        <p className="flex items-start gap-2 rounded-2xl border border-chart-4/40 bg-chart-4/10 px-4 py-3 text-sm text-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-chart-4" aria-hidden />
          {f.suggestNote}
        </p>
      )}

      <section className="grid gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm sm:grid-cols-2">
        <Field label={f.kind}>
          <select
            value={form.kind}
            onChange={(change) => set("kind", change.target.value as EventKind)}
            className={input}
          >
            {eventKinds.map((value) => (
              <option key={value} value={value}>
                {e.kinds[value]}
              </option>
            ))}
          </select>
        </Field>
        <Field label={f.name} error={shown("title")} className="sm:col-span-2">
          <input
            value={form.title}
            maxLength={160}
            onChange={(change) => set("title", change.target.value)}
            placeholder={f.namePlaceholder}
            className={input}
          />
        </Field>
        <Field label={f.summary} hint={f.summaryHint} className="sm:col-span-2">
          <input
            value={form.summary}
            maxLength={280}
            onChange={(change) => set("summary", change.target.value)}
            className={input}
          />
        </Field>
        <Field label={f.body} hint={f.bodyHint} className="sm:col-span-2">
          <textarea
            value={form.body}
            maxLength={8000}
            rows={7}
            onChange={(change) => set("body", change.target.value)}
            className={cn(input, "h-auto py-2 leading-relaxed")}
          />
        </Field>
      </section>

      <section className="grid gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm sm:grid-cols-2">
        <p className="text-xs text-muted-foreground sm:col-span-2">{f.timeZone}</p>
        <Field label={f.starts} error={shown("start")}>
          <div className="flex gap-2">
            <input
              type="date"
              value={form.startDay}
              onChange={(change) => set("startDay", change.target.value)}
              className={input}
            />
            <input
              type="time"
              value={form.startTime}
              onChange={(change) => set("startTime", change.target.value)}
              className={cn(input, "w-32")}
            />
          </div>
        </Field>
        <Field label={`${f.ends} (${f.optional})`} error={shown("end")}>
          <div className="flex gap-2">
            <input
              type="date"
              value={form.endDay}
              onChange={(change) => set("endDay", change.target.value)}
              className={input}
            />
            <input
              type="time"
              value={form.endTime}
              onChange={(change) => set("endTime", change.target.value)}
              className={cn(input, "w-32")}
            />
          </div>
        </Field>
        <Field label={`${f.applyBy} (${f.optional})`}>
          <input
            type="date"
            value={form.applyDay}
            onChange={(change) => set("applyDay", change.target.value)}
            className={input}
          />
        </Field>
        <Field label={f.format}>
          <div className="flex flex-wrap gap-1.5">
            {eventFormats.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={form.format === value}
                onClick={() => set("format", value)}
                className={cn(
                  "press rounded-full border px-3 py-1.5 text-sm transition-colors",
                  form.format === value
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground",
                )}
              >
                {e.formats[value]}
              </button>
            ))}
          </div>
        </Field>
        <Field label={f.place} hint={f.placeHint}>
          <input
            value={form.place}
            maxLength={200}
            onChange={(change) => set("place", change.target.value)}
            className={input}
          />
        </Field>
        <Field label={f.organizer}>
          <input
            value={form.organizer}
            maxLength={160}
            onChange={(change) => set("organizer", change.target.value)}
            placeholder={f.organizerPlaceholder}
            className={input}
          />
        </Field>
        <Field label={f.audience} error={shown("audience")}>
          <div className="flex flex-wrap gap-1.5">
            {eventAudiences.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={form.audience.includes(value)}
                onClick={() => toggleAudience(value)}
                className={cn(
                  "press rounded-full border px-3 py-1.5 text-sm transition-colors",
                  form.audience.includes(value)
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground",
                )}
              >
                {e.audiences[value]}
              </button>
            ))}
          </div>
        </Field>
        <Field label={f.url} hint={f.urlHint} error={shown("url")}>
          <input
            type="url"
            inputMode="url"
            value={form.url}
            maxLength={500}
            onChange={(change) => set("url", change.target.value)}
            placeholder="https://"
            className={input}
          />
        </Field>
      </section>

      <div className="flex flex-wrap justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          className="press"
          onClick={() =>
            void navigate(
              event ? { to: "/events/$eventId", params: { eventId: event.id } } : { to: "/events" },
            )
          }
        >
          {f.cancel}
        </Button>
        <Button type="submit" className="press" disabled={busy}>
          {event ? f.save : teacher ? f.publish : f.send}
        </Button>
      </div>
    </form>
  );
}
