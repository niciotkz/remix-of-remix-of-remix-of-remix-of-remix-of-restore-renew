// Where uploaded files live: the R2 bucket bound as FILES on Cloudflare, a folder on disk on Node
// (.data/files, override with LMS_FILES_PATH). Files are streamed both ways, never held whole in memory.

type R2ObjectLike = { body: ReadableStream; size: number };
type R2Like = {
  put(
    key: string,
    value: ReadableStream | ArrayBuffer,
    options?: { httpMetadata?: { contentType?: string } },
  ): Promise<unknown>;
  get(
    key: string,
    options?: { range?: { offset: number; length: number } },
  ): Promise<R2ObjectLike | null>;
  head(key: string): Promise<{ size: number } | null>;
  delete(key: string): Promise<void>;
};

export type Stored = { body: ReadableStream; size: number };
export type ByteRange = { start: number; end: number };

export type Storage = {
  put(key: string, body: ReadableStream, size: number, type: string): Promise<void>;
  // The whole file, or the bytes start..end (inclusive) when a range is given.
  get(key: string, range?: ByteRange): Promise<Stored | null>;
  size(key: string): Promise<number | null>;
  remove(key: string): Promise<void>;
};

const envOf = () => (globalThis as { __env__?: Record<string, unknown> }).__env__;

function r2Storage(bucket: R2Like): Storage {
  return {
    async put(key, body, _size, type) {
      await bucket.put(key, body, { httpMetadata: { contentType: type } });
    },
    async get(key, range) {
      const object = await bucket.get(
        key,
        range ? { range: { offset: range.start, length: range.end - range.start + 1 } } : undefined,
      );
      return object ? { body: object.body, size: object.size } : null;
    },
    async size(key) {
      return (await bucket.head(key))?.size ?? null;
    },
    async remove(key) {
      await bucket.delete(key);
    },
  };
}

async function diskStorage(): Promise<Storage | null> {
  if (typeof process === "undefined" || !process.versions?.node) return null;
  const fsName = "node:fs";
  const pathName = "node:path";
  const streamName = "node:stream";
  const pipeName = "node:stream/promises";
  const fs = (await import(/* @vite-ignore */ fsName)) as typeof import("node:fs");
  const path = (await import(/* @vite-ignore */ pathName)) as typeof import("node:path");
  const { Readable } = (await import(
    /* @vite-ignore */ streamName
  )) as typeof import("node:stream");
  const { pipeline } = (await import(
    /* @vite-ignore */ pipeName
  )) as typeof import("node:stream/promises");
  const root = process.env["LMS_FILES_PATH"] ?? path.join(process.cwd(), ".data", "files");
  // Keys are made by the server ("handin/<user>/<item>/<id>"), never by the client.
  const fileOf = (key: string) => path.join(root, ...key.split("/"));

  return {
    async put(key, body) {
      const file = fileOf(key);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      await pipeline(Readable.fromWeb(body as never), fs.createWriteStream(file));
    },
    async get(key, range) {
      const file = fileOf(key);
      if (!fs.existsSync(file)) return null;
      const size = range ? range.end - range.start + 1 : fs.statSync(file).size;
      const stream = fs.createReadStream(
        file,
        range ? { start: range.start, end: range.end } : undefined,
      );
      return { body: Readable.toWeb(stream) as unknown as ReadableStream, size };
    },
    async size(key) {
      const file = fileOf(key);
      return fs.existsSync(file) ? fs.statSync(file).size : null;
    },
    async remove(key) {
      fs.rmSync(fileOf(key), { force: true });
    },
  };
}

// null when neither is available (a worker without the FILES binding): uploads are then switched off.
export async function getStorage(): Promise<Storage | null> {
  const bucket = envOf()?.["FILES"];
  if (bucket && typeof bucket === "object" && "put" in bucket) return r2Storage(bucket as R2Like);
  if (envOf()?.["DB"]) return null; // a worker: no disk to fall back to
  return diskStorage();
}
