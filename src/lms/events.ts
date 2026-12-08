// Events: hackathons, conferences, seminars and the like (docs/research/2026-11-events.md).
// Shared by the server procedures and the pages.
import type { EventAudience, EventFormat, EventKind, EventStatus, Role } from "./types";

export const eventKinds = [
  "hackathon",
  "conference",
  "seminar",
  "workshop",
  "competition",
  "school",
  "lecture",
  "other",
] as const satisfies readonly EventKind[];

export const eventFormats = [
  "offline",
  "online",
  "hybrid",
] as const satisfies readonly EventFormat[];

export const eventAudiences = [
  "student",
  "faculty",
  "staff",
] as const satisfies readonly EventAudience[];

// "For me": students see events for students, faculty (ППС) those for faculty, and admins, who
// are the university staff on this platform, those for staff.
export const audienceOf = (role: Role): EventAudience =>
  role === "student" ? "student" : role === "faculty" ? "faculty" : "staff";

// The roles an event's audience reaches, for notifications.
export const rolesFor = (audience: readonly EventAudience[]): Role[] =>
  audience.map((item) =>
    item === "student" ? "student" : item === "faculty" ? "faculty" : "admin",
  );

// An event without an end stays "upcoming" for three hours after it starts.
export const OPEN_END_MS = 3 * 60 * 60 * 1000;

export const eventEnd = (event: { startsAt: string; endsAt: string | null }) =>
  event.endsAt ?? new Date(Date.parse(event.startsAt) + OPEN_END_MS).toISOString();

// A link must be a full https address.
export function isEventLink(value: string) {
  if (value === "") return true;
  try {
    return new URL(value).protocol === "https:" && !/\s/.test(value);
  } catch {
    return false;
  }
}

type IcsEvent = {
  id: string;
  title: string;
  summary: string;
  startsAt: string;
  endsAt: string | null;
  place: string;
  url: string;
  status: EventStatus;
};

const icsTime = (iso: string) => iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");

const icsText = (text: string) =>
  text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

// Lines longer than 75 bytes are folded: the rest goes on the next line after a space (RFC 5545).
function fold(line: string) {
  const encoder = new TextEncoder();
  const parts: string[] = [];
  let current = "";
  let size = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > (parts.length ? 74 : 75)) {
      parts.push(current);
      current = "";
      size = 0;
    }
    current += char;
    size += bytes;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

// An .ics file for the visitor's own calendar: Google Calendar, Outlook and Apple Calendar open it.
export function eventIcs(event: IcsEvent, page: string, now: string) {
  const description = [event.summary, event.url, page].filter(Boolean).join("\n");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Proto AI//Events//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}@proto-ai`,
    `DTSTAMP:${icsTime(now)}`,
    `DTSTART:${icsTime(event.startsAt)}`,
    `DTEND:${icsTime(eventEnd(event))}`,
    `SUMMARY:${icsText(event.title)}`,
    `DESCRIPTION:${icsText(description)}`,
    ...(event.place ? [`LOCATION:${icsText(event.place)}`] : []),
    `URL:${event.url || page}`,
    `STATUS:${event.status === "cancelled" ? "CANCELLED" : "CONFIRMED"}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return `${lines.map(fold).join("\r\n")}\r\n`;
}
