// /api/handin/file: the РК2 files (code ZIP, slides, video, report) go up and down here as raw bytes,
// outside the JSON rpc, so a 100 MB video is streamed instead of being encoded into a request.
//   POST   ?item=video            the body is the file; x-file-name, content-type, x-duration (seconds)
//   GET    ?item=video&user=<id>  the owner, a teacher of the owner's group or an admin; supports Range
//   DELETE ?item=video            the owner removes their file

import { fileAllowed, fileRules, handinFiles, type FileMeta, type HandinFile } from "../handin";
import { userBySessionToken } from "./api/auth";
import { randomToken } from "./crypto";
import { getDb, type Db } from "./db";
import { getStorage, type ByteRange } from "./storage";

export const HANDIN_FILE_PATH = "/api/handin/file";

type StoredMeta = FileMeta & { key: string };

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
const failure = (status: number, code: string) => json(status, { ok: false, code });

function cookie(request: Request, name: string) {
  for (const part of (request.headers.get("cookie") ?? "").split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return undefined;
}

export function parseStoredMeta(raw: string | null | undefined): StoredMeta | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredMeta;
  } catch {
    return null;
  }
}

export const publicMeta = (meta: StoredMeta | null): FileMeta | null =>
  meta
    ? {
        name: meta.name,
        size: meta.size,
        type: meta.type,
        uploadedAt: meta.uploadedAt,
        duration: meta.duration,
      }
    : null;

async function canRead(db: Db, viewer: { id: string; role: string }, ownerId: string) {
  if (viewer.id === ownerId || viewer.role === "admin") return true;
  if (viewer.role !== "faculty") return false;
  const row = await db.first(
    `SELECT 1 AS ok FROM memberships JOIN groups ON groups.id = memberships.group_id
     WHERE memberships.user_id = ? AND groups.teacher_id = ?`,
    ownerId,
    viewer.id,
  );
  return Boolean(row);
}

function parseRange(header: string | null, size: number): ByteRange | null {
  const match = header?.match(/^bytes=(\d*)-(\d*)$/);
  if (!match || size === 0) return null;
  const [, from, to] = match;
  if (!from && !to) return null;
  const start = from ? Number(from) : Math.max(0, size - Number(to));
  const end = from && to ? Math.min(Number(to), size - 1) : size - 1;
  return start <= end && start < size ? { start, end } : null;
}

// "Отчёт апробации.pdf" stays readable in the download dialog of every browser.
const disposition = (kind: "inline" | "attachment", name: string) =>
  `${kind}; filename="${name.replace(/[^\x20-\x7e]|["\\]/g, "_")}"; filename*=UTF-8''${encodeURIComponent(name)}`;

export async function handleHandinFile(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const item = url.searchParams.get("item") as HandinFile | null;
  if (!item || !handinFiles.includes(item)) return failure(400, "invalid");

  const db = await getDb();
  if (!db) return failure(503, "offline");
  const iso = new Date().toISOString();
  const user = await userBySessionToken({ db, iso }, cookie(request, "lms-session"));
  if (!user) return failure(401, "unauthorized");
  const storage = await getStorage();
  if (!storage) return failure(503, "storage_off");
  const column = `${item}_file`; // one of handinFiles, never user text

  const current = async (ownerId: string) =>
    parseStoredMeta(
      (
        await db.first<Record<string, string>>(
          `SELECT ${column} AS meta FROM handins WHERE user_id = ?`,
          ownerId,
        )
      )?.["meta"],
    );

  if (request.method === "GET" || request.method === "HEAD") {
    const ownerId = url.searchParams.get("user") || user.id;
    if (!(await canRead(db, user, ownerId))) return failure(403, "forbidden");
    const meta = await current(ownerId);
    if (!meta) return failure(404, "not_found");
    const total = (await storage.size(meta.key)) ?? 0;
    const range = parseRange(request.headers.get("range"), total);
    const stored = await storage.get(meta.key, range ?? undefined);
    if (!stored) return failure(404, "not_found");
    const isVideo = meta.type.startsWith("video/");
    const headers = new Headers({
      "content-type": isVideo ? meta.type : "application/octet-stream",
      "content-disposition": disposition(isVideo ? "inline" : "attachment", meta.name),
      "content-length": String(stored.size),
      "accept-ranges": "bytes",
      "cache-control": "private, no-store",
      "x-content-type-options": "nosniff",
    });
    if (range) headers.set("content-range", `bytes ${range.start}-${range.end}/${total}`);
    return new Response(request.method === "HEAD" ? null : stored.body, {
      status: range ? 206 : 200,
      headers,
    });
  }

  if (request.method === "DELETE") {
    const meta = await current(user.id);
    if (meta) {
      await storage.remove(meta.key);
      await db.run(
        `UPDATE handins SET ${column} = '', updated_at = ? WHERE user_id = ?`,
        iso,
        user.id,
      );
    }
    return json(200, { ok: true });
  }

  if (request.method !== "POST") return failure(405, "invalid");
  const name = decodeURIComponent(request.headers.get("x-file-name") ?? "")
    .trim()
    .slice(0, 160);
  const type = (request.headers.get("content-type") ?? "application/octet-stream").slice(0, 100);
  const size = Number(request.headers.get("content-length") ?? NaN);
  if (!name || !fileAllowed(item, name, type) || !request.body) return failure(400, "invalid");
  if (!Number.isFinite(size) || size <= 0 || size > fileRules[item].maxBytes)
    return failure(413, "too_large");
  const rawDuration = Number(request.headers.get("x-duration"));
  const duration =
    fileRules[item].video && Number.isFinite(rawDuration) && rawDuration > 0 && rawDuration < 86_400
      ? Math.round(rawDuration)
      : null;

  const key = `handin/${user.id}/${item}/${randomToken(12)}`;
  await storage.put(key, request.body, size, type);
  const previous = await current(user.id);
  const meta: StoredMeta = { key, name, size, type, uploadedAt: iso, duration };
  await db.run(
    `INSERT INTO handins (user_id, ${column}, updated_at) VALUES (?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET ${column} = excluded.${column}, updated_at = excluded.updated_at`,
    user.id,
    JSON.stringify(meta),
    iso,
  );
  if (previous) await storage.remove(previous.key);
  return json(200, { ok: true, file: publicMeta(meta) });
}
