import { z } from "zod";

import {
  eventAudiences,
  eventFormats,
  eventKinds,
  isEventLink,
  OPEN_END_MS,
  rolesFor,
} from "../../events";
import type {
  EventAudience,
  EventDetail,
  EventFormat,
  EventItem,
  EventKind,
  EventStatus,
  Role,
  SessionUser,
} from "../../types";
import { newId } from "../crypto";
import {
  audit,
  fail,
  isTeacher,
  none,
  parseJson,
  publicProcedure,
  teacherProcedure,
  userProcedure,
  type Ctx,
} from "../core";

// Events: hackathons, conferences, seminars and the like (docs/research/2026-11-events.md).
// Students suggest an event and a teacher checks it; faculty and admins publish straight away.

type EventRow = {
  id: string;
  kind: EventKind;
  title: string;
  summary: string;
  body: string;
  starts_at: string;
  ends_at: string | null;
  apply_by: string | null;
  format: EventFormat;
  place: string;
  organizer: string;
  audience: string;
  url: string;
  status: EventStatus;
  author_id: string | null;
  reviewer_id: string | null;
  review_note: string;
  created_at: string;
  updated_at: string;
  going: number;
  mine: number;
};

const eventId = z.string().min(1).max(40);
const instant = z
  .string()
  .max(40)
  .refine((value) => !Number.isNaN(Date.parse(value)))
  .transform((value) => new Date(value).toISOString());

const draft = z
  .object({
    id: eventId.optional(),
    kind: z.enum(eventKinds),
    title: z.string().trim().min(3).max(160),
    summary: z.string().trim().max(280),
    body: z.string().trim().max(8000),
    startsAt: instant,
    endsAt: instant.nullable(),
    applyBy: instant.nullable(),
    format: z.enum(eventFormats),
    place: z.string().trim().max(200),
    organizer: z.string().trim().max(160),
    audience: z.array(z.enum(eventAudiences)).min(1).max(3),
    url: z.string().trim().max(500).refine(isEventLink),
  })
  .refine((event) => !event.endsAt || event.endsAt >= event.startsAt, { path: ["endsAt"] });

// The marks of the viewer and everyone else, read with each event.
const columns = (viewer: string) => ({
  sql: `events.*,
    (SELECT COUNT(*) FROM event_marks WHERE event_marks.event_id = events.id) AS going,
    EXISTS (SELECT 1 FROM event_marks WHERE event_marks.event_id = events.id AND event_marks.user_id = ?) AS mine`,
  params: [viewer],
});

function toItem(row: EventRow, viewer: SessionUser | null): EventItem {
  return {
    id: row.id,
    kind: row.kind,
    title: row.title,
    summary: row.summary,
    startsAt: row.starts_at,
    endsAt: row.ends_at,
    applyBy: row.apply_by,
    format: row.format,
    place: row.place,
    organizer: row.organizer,
    audience: parseJson<EventAudience[]>(row.audience, []),
    url: row.url,
    status: row.status,
    going: Number(row.going),
    mine: Boolean(row.mine),
    own: Boolean(viewer && row.author_id === viewer.id),
  };
}

async function load(ctx: Ctx, id: string) {
  const select = columns(ctx.user?.id ?? "");
  return ctx.db.first<EventRow>(
    `SELECT ${select.sql} FROM events WHERE id = ?`,
    ...select.params,
    id,
  );
}

const isAuthor = (row: EventRow, user: SessionUser | null) =>
  Boolean(user && row.author_id === user.id);

// Who may do what (the table in docs/research/2026-11-events.md).
function rights(row: EventRow, user: SessionUser | null) {
  const admin = user?.role === "admin";
  const author = isAuthor(row, user);
  const teacher = Boolean(user && isTeacher(user));
  const draftByStudent = row.status === "pending" || row.status === "rejected";
  return {
    view: row.status === "published" || row.status === "cancelled" || author || teacher,
    edit: admin || (author && (teacher || draftByStudent)),
    review: teacher && row.status === "pending",
    cancel: row.status === "published" && (admin || (author && teacher)),
    remove: admin || (author && (teacher || draftByStudent)),
    attendees: admin || author,
  };
}

// Writes one notification per recipient in a single statement, so a big audience stays cheap.
async function notifyRoles(
  ctx: Ctx,
  roles: readonly Role[],
  except: string | null,
  kind: string,
  params: Record<string, string | number>,
  link: string,
) {
  if (roles.length === 0) return;
  await ctx.db.run(
    `INSERT INTO notifications (id, user_id, kind, params, link, created_at)
     SELECT lower(hex(randomblob(9))), id, ?, ?, ?, ? FROM users
     WHERE blocked = 0 AND id <> ? AND role IN (${roles.map(() => "?").join(", ")})`,
    kind,
    JSON.stringify(params),
    link,
    ctx.iso,
    except ?? "",
    ...roles,
  );
}

async function notifyUser(
  ctx: Ctx,
  userId: string | null,
  kind: string,
  params: Record<string, string | number>,
  link: string,
) {
  if (!userId) return;
  await ctx.db.run(
    "INSERT INTO notifications (id, user_id, kind, params, link, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    newId(),
    userId,
    kind,
    JSON.stringify(params),
    link,
    ctx.iso,
  );
}

const announce = (ctx: Ctx, row: Pick<EventRow, "id" | "title" | "audience" | "author_id">) =>
  notifyRoles(
    ctx,
    rolesFor(parseJson<EventAudience[]>(row.audience, [])),
    row.author_id,
    "event_new",
    { title: row.title },
    `/events/${row.id}`,
  );

export const eventsApi = {
  // Published and cancelled events: the ones still ahead, or the past ones, newest first.
  list: publicProcedure(z.object({ when: z.enum(["upcoming", "past"]) }), async (ctx, input) => {
    const select = columns(ctx.user?.id ?? "");
    // An event is ahead until its end; one without an end, for three hours after it starts.
    const ahead = `((ends_at IS NOT NULL AND ends_at >= ?) OR (ends_at IS NULL AND starts_at >= ?))`;
    const upcoming = input.when === "upcoming";
    const rows = await ctx.db.all<EventRow>(
      `SELECT ${select.sql} FROM events
       WHERE status IN ('published', 'cancelled') AND ${upcoming ? ahead : `NOT ${ahead}`}
       ORDER BY starts_at ${upcoming ? "ASC" : "DESC"} LIMIT ${upcoming ? 300 : 100}`,
      ...select.params,
      ctx.iso,
      new Date(ctx.now.getTime() - OPEN_END_MS).toISOString(),
    );
    return rows.map((row) => toItem(row, ctx.user));
  }),

  get: publicProcedure(z.object({ id: eventId }), async (ctx, input) => {
    const row = await load(ctx, input.id);
    if (!row) return fail("not_found");
    const can = rights(row, ctx.user);
    if (!can.view) return fail("not_found");
    const author = row.author_id
      ? await ctx.db.first<{ name: string }>("SELECT name FROM users WHERE id = ?", row.author_id)
      : null;
    const attendees = can.attendees
      ? await ctx.db.all<{ id: string; name: string; hue: number; role: Role }>(
          `SELECT users.id, users.name, users.hue, users.role FROM event_marks
           JOIN users ON users.id = event_marks.user_id
           WHERE event_marks.event_id = ? ORDER BY event_marks.created_at`,
          row.id,
        )
      : null;
    return {
      ...toItem(row, ctx.user),
      body: row.body,
      authorName: ctx.user ? (author?.name ?? null) : null,
      reviewNote: can.edit || can.review ? row.review_note : "",
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      canEdit: can.edit,
      canReview: can.review,
      canCancel: can.cancel,
      canRemove: can.remove,
      attendees,
    } satisfies EventDetail;
  }),

  // The events I marked and the ones I added or suggested.
  mine: userProcedure(none, async (ctx) => {
    const select = columns(ctx.user.id);
    const rows = await ctx.db.all<EventRow>(
      `SELECT ${select.sql} FROM events
       WHERE author_id = ?
          OR (status IN ('published', 'cancelled')
              AND id IN (SELECT event_id FROM event_marks WHERE user_id = ?))
       ORDER BY starts_at DESC LIMIT 200`,
      ...select.params,
      ctx.user.id,
      ctx.user.id,
    );
    return rows.map((row) => toItem(row, ctx.user));
  }),

  // Suggestions waiting for a teacher, oldest first.
  queue: teacherProcedure(none, async (ctx) => {
    const select = columns(ctx.user.id);
    const rows = await ctx.db.all<EventRow>(
      `SELECT ${select.sql} FROM events WHERE status = 'pending' ORDER BY created_at LIMIT 200`,
      ...select.params,
    );
    return rows.map((row) => toItem(row, ctx.user));
  }),

  save: userProcedure(draft, async (ctx, input) => {
    const audience = JSON.stringify([...new Set(input.audience)]);
    const fields = [
      input.kind,
      input.title,
      input.summary,
      input.body,
      input.startsAt,
      input.endsAt,
      input.applyBy,
      input.format,
      input.place,
      input.organizer,
      audience,
      input.url,
    ];
    const teacher = isTeacher(ctx.user);

    if (input.id) {
      const row = await load(ctx, input.id);
      if (!row) return fail("not_found");
      if (!rights(row, ctx.user).edit) return fail("forbidden");
      // A student's suggestion goes back for checking after every change.
      const status: EventStatus = teacher ? row.status : "pending";
      await ctx.db.run(
        `UPDATE events SET kind = ?, title = ?, summary = ?, body = ?, starts_at = ?, ends_at = ?,
           apply_by = ?, format = ?, place = ?, organizer = ?, audience = ?, url = ?, status = ?,
           review_note = ?, updated_at = ?
         WHERE id = ?`,
        ...fields,
        status,
        status === "pending" ? "" : row.review_note,
        ctx.iso,
        row.id,
      );
      if (!isAuthor(row, ctx.user)) await audit(ctx, "event.edit", row.id);
      return { id: row.id, status };
    }

    const id = newId();
    const status: EventStatus = teacher ? "published" : "pending";
    await ctx.db.run(
      `INSERT INTO events (kind, title, summary, body, starts_at, ends_at, apply_by, format, place,
         organizer, audience, url, id, status, author_id, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      ...fields,
      id,
      status,
      ctx.user.id,
      ctx.iso,
      ctx.iso,
    );
    if (status === "published") {
      await announce(ctx, { id, title: input.title, audience, author_id: ctx.user.id });
    } else {
      await notifyRoles(
        ctx,
        ["admin"],
        ctx.user.id,
        "event_suggested",
        { title: input.title },
        `/events/${id}`,
      );
    }
    return { id, status };
  }),

  review: teacherProcedure(
    z
      .object({ id: eventId, approve: z.boolean(), note: z.string().trim().max(500) })
      .refine((input) => input.approve || input.note.length >= 3, { path: ["note"] }),
    async (ctx, input) => {
      const row = await load(ctx, input.id);
      if (!row) return fail("not_found");
      if (row.status !== "pending") return fail("conflict");
      const status: EventStatus = input.approve ? "published" : "rejected";
      await ctx.db.run(
        "UPDATE events SET status = ?, reviewer_id = ?, review_note = ?, updated_at = ? WHERE id = ?",
        status,
        ctx.user.id,
        input.approve ? "" : input.note,
        ctx.iso,
        row.id,
      );
      const link = `/events/${row.id}`;
      if (input.approve) {
        await notifyUser(ctx, row.author_id, "event_approved", { title: row.title }, link);
        await announce(ctx, row);
      } else {
        await notifyUser(
          ctx,
          row.author_id,
          "event_rejected",
          { title: row.title, note: input.note },
          link,
        );
      }
      await audit(ctx, input.approve ? "event.approve" : "event.reject", row.id);
      return { status };
    },
  ),

  mark: userProcedure(z.object({ id: eventId, going: z.boolean() }), async (ctx, input) => {
    const row = await load(ctx, input.id);
    if (!row || !rights(row, ctx.user).view) return fail("not_found");
    if (row.status !== "published") return fail("conflict");
    if (input.going) {
      await ctx.db.run(
        "INSERT OR IGNORE INTO event_marks (event_id, user_id, created_at) VALUES (?, ?, ?)",
        row.id,
        ctx.user.id,
        ctx.iso,
      );
    } else {
      await ctx.db.run(
        "DELETE FROM event_marks WHERE event_id = ? AND user_id = ?",
        row.id,
        ctx.user.id,
      );
    }
    const after = await load(ctx, row.id);
    return { going: Number(after?.going ?? 0), mine: Boolean(after?.mine) };
  }),

  // Cancelled events stay in the list, marked, so nobody comes in vain; those going are told.
  cancel: userProcedure(z.object({ id: eventId }), async (ctx, input) => {
    const row = await load(ctx, input.id);
    if (!row) return fail("not_found");
    if (!rights(row, ctx.user).cancel) return fail("forbidden");
    await ctx.db.run(
      "UPDATE events SET status = 'cancelled', updated_at = ? WHERE id = ?",
      ctx.iso,
      row.id,
    );
    await ctx.db.run(
      `INSERT INTO notifications (id, user_id, kind, params, link, created_at)
       SELECT lower(hex(randomblob(9))), user_id, 'event_cancelled', ?, ?, ? FROM event_marks
       WHERE event_id = ? AND user_id <> ?`,
      JSON.stringify({ title: row.title }),
      `/events/${row.id}`,
      ctx.iso,
      row.id,
      ctx.user.id,
    );
    if (!isAuthor(row, ctx.user)) await audit(ctx, "event.cancel", row.id);
    return { status: "cancelled" as const };
  }),

  remove: userProcedure(z.object({ id: eventId }), async (ctx, input) => {
    const row = await load(ctx, input.id);
    if (!row) return fail("not_found");
    if (!rights(row, ctx.user).remove) return fail("forbidden");
    await ctx.db.batch([
      { sql: "DELETE FROM event_marks WHERE event_id = ?", params: [row.id] },
      { sql: "DELETE FROM events WHERE id = ?", params: [row.id] },
    ]);
    if (!isAuthor(row, ctx.user)) await audit(ctx, "event.remove", row.id, { title: row.title });
    return { ok: true };
  }),
};
