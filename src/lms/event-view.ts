// How an event reads on the pages: its icon, its time span and the calendar file download.
import {
  BookOpen,
  CalendarDays,
  Code2,
  GraduationCap,
  Mic2,
  Presentation,
  Trophy,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import type { Locale } from "@/lib/locale";
import { eventEnd, eventIcs } from "@/lms/events";
import { formatDay, formatTime, toLocalParts } from "@/lms/format";
import type { EventItem, EventKind } from "@/lms/types";

export const kindIcons: Record<EventKind, LucideIcon> = {
  hackathon: Code2,
  conference: Mic2,
  seminar: Presentation,
  workshop: Wrench,
  competition: Trophy,
  school: GraduationCap,
  lecture: BookOpen,
  other: CalendarDays,
};

type When = Pick<EventItem, "startsAt" | "endsAt">;

// "12 Dec, 10:00–18:00" or "12 Dec, 10:00 – 14 Dec, 18:00", in UTC+5 like every date here.
export function eventWhen(event: When, locale: Locale) {
  const start = `${formatDay(event.startsAt, locale)}, ${formatTime(event.startsAt)}`;
  if (!event.endsAt) return start;
  const sameDay = toLocalParts(event.startsAt).day === toLocalParts(event.endsAt).day;
  return sameDay
    ? `${start}–${formatTime(event.endsAt)}`
    : `${start} – ${formatDay(event.endsAt, locale)}, ${formatTime(event.endsAt)}`;
}

export const isLive = (event: When, now: number) =>
  Date.parse(event.startsAt) <= now && now < Date.parse(eventEnd(event));

export function downloadIcs(event: EventItem) {
  const page = `${window.location.origin}/events/${event.id}`;
  const text = eventIcs(event, page, new Date().toISOString());
  const url = URL.createObjectURL(new Blob([text], { type: "text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.title.replace(/[^\p{L}\p{N}]+/gu, "-").slice(0, 60) || "event"}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}
