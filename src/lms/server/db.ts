import { migrations } from "./schema";

export type SqlValue = string | number | null;
export type Statement = { sql: string; params?: readonly SqlValue[] };

// The small part of Cloudflare D1's API the LMS needs, so the same queries run on D1 and SQLite.
export interface Db {
  all<T>(sql: string, ...params: SqlValue[]): Promise<T[]>;
  first<T>(sql: string, ...params: SqlValue[]): Promise<T | null>;
  run(sql: string, ...params: SqlValue[]): Promise<{ changes: number }>;
  // All or nothing.
  batch(statements: readonly Statement[]): Promise<void>;
  readonly driver: "d1" | "sqlite";
}

type D1Like = {
  prepare(sql: string): {
    bind(...values: unknown[]): {
      all(): Promise<{ results?: unknown[] }>;
      first(): Promise<unknown>;
      run(): Promise<{ meta?: { changes?: number } }>;
    };
  };
  batch(statements: unknown[]): Promise<unknown>;
};

function d1Driver(binding: D1Like): Db {
  const bound = (sql: string, params: readonly SqlValue[]) => binding.prepare(sql).bind(...params);
  return {
    driver: "d1",
    async all<T>(sql: string, ...params: SqlValue[]) {
      return ((await bound(sql, params).all()).results ?? []) as T[];
    },
    async first<T>(sql: string, ...params: SqlValue[]) {
      return ((await bound(sql, params).first()) ?? null) as T | null;
    },
    async run(sql: string, ...params: SqlValue[]) {
      return { changes: (await bound(sql, params).run()).meta?.changes ?? 0 };
    },
    async batch(statements) {
      if (statements.length === 0) return;
      await binding.batch(
        statements.map((statement) => bound(statement.sql, statement.params ?? [])),
      );
    },
  };
}

type SqliteDatabase = {
  exec(sql: string): void;
  prepare(sql: string): {
    all(...params: SqlValue[]): unknown[];
    get(...params: SqlValue[]): unknown;
    run(...params: SqlValue[]): { changes: number | bigint };
  };
};

// node:sqlite hands back null-prototype rows; plain objects serialize everywhere.
const plain = <T>(row: unknown) => (row ? { ...(row as object) } : null) as T | null;

function sqliteDriver(database: SqliteDatabase): Db {
  return {
    driver: "sqlite",
    async all<T>(sql: string, ...params: SqlValue[]) {
      return database
        .prepare(sql)
        .all(...params)
        .map((row) => plain<T>(row) as T);
    },
    async first<T>(sql: string, ...params: SqlValue[]) {
      return plain<T>(database.prepare(sql).get(...params));
    },
    async run(sql: string, ...params: SqlValue[]) {
      return { changes: Number(database.prepare(sql).run(...params).changes) };
    },
    async batch(statements) {
      database.exec("BEGIN");
      try {
        for (const statement of statements)
          database.prepare(statement.sql).run(...(statement.params ?? []));
        database.exec("COMMIT");
      } catch (error) {
        database.exec("ROLLBACK");
        throw error;
      }
    },
  };
}

type LmsGlobal = typeof globalThis & {
  __env__?: Record<string, unknown>;
  __lmsDb__?: Promise<Db | null>;
  __lmsSchema__?: Promise<void> | undefined;
};

const lmsGlobal = globalThis as LmsGlobal;

export function envValue(name: string): string | undefined {
  const fromWorker = lmsGlobal.__env__?.[name];
  if (typeof fromWorker === "string") return fromWorker;
  return typeof process !== "undefined" ? process.env[name] : undefined;
}

async function openDb(): Promise<Db | null> {
  // Cloudflare: nitro puts the worker's bindings on globalThis.__env__.
  const binding = lmsGlobal.__env__?.["DB"];
  if (binding && typeof binding === "object" && "prepare" in binding)
    return d1Driver(binding as D1Like);

  // Node (local development or a self-hosted server): the built-in SQLite, one file on disk.
  if (typeof process === "undefined" || !process.versions?.node) return null;
  try {
    const sqliteModule = "node:sqlite";
    const fsModule = "node:fs";
    const pathModule = "node:path";
    const { DatabaseSync } = (await import(/* @vite-ignore */ sqliteModule)) as {
      DatabaseSync: new (path: string) => SqliteDatabase;
    };
    const fs = (await import(/* @vite-ignore */ fsModule)) as typeof import("node:fs");
    const path = (await import(/* @vite-ignore */ pathModule)) as typeof import("node:path");
    const file = envValue("LMS_DB_PATH") ?? path.join(process.cwd(), ".data", "lms.sqlite");
    if (file !== ":memory:") fs.mkdirSync(path.dirname(file), { recursive: true });
    const database = new DatabaseSync(file);
    database.exec(
      "PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 4000;",
    );
    return sqliteDriver(database);
  } catch (error) {
    console.error("[lms] SQLite is unavailable:", error);
    return null;
  }
}

async function migrate(db: Db) {
  await db.run(
    "CREATE TABLE IF NOT EXISTS schema_migrations (version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL)",
  );
  const applied = await db.first<{ version: number | null }>(
    "SELECT MAX(version) AS version FROM schema_migrations",
  );
  for (let version = (applied?.version ?? 0) + 1; version <= migrations.length; version++) {
    const statements = migrations[version - 1] ?? [];
    await db.batch([
      ...statements.map((sql) => ({ sql })),
      {
        sql: "INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?)",
        params: [version, new Date().toISOString()],
      },
    ]);
  }
}

// One connection and one migration run per process (or worker isolate).
export async function getDb(): Promise<Db | null> {
  if (!lmsGlobal.__lmsDb__) lmsGlobal.__lmsDb__ = openDb();
  const db = await lmsGlobal.__lmsDb__;
  if (!db) return null;
  if (!lmsGlobal.__lmsSchema__) {
    lmsGlobal.__lmsSchema__ = migrate(db).catch((error) => {
      lmsGlobal.__lmsSchema__ = undefined;
      throw error;
    });
  }
  await lmsGlobal.__lmsSchema__;
  return db;
}

// For tests: a fresh in-memory database with the schema applied.
export async function memoryDb(): Promise<Db> {
  const sqliteModule = "node:sqlite";
  const { DatabaseSync } = (await import(/* @vite-ignore */ sqliteModule)) as {
    DatabaseSync: new (path: string) => SqliteDatabase;
  };
  const database = new DatabaseSync(":memory:");
  database.exec("PRAGMA foreign_keys = ON;");
  const db = sqliteDriver(database);
  await migrate(db);
  return db;
}
