import { createServerFn } from "@tanstack/react-start";
import type { z } from "zod";

import type { Api } from "./server/api";

type Area = keyof Api;
export type Method = { [A in Area]: `${A}.${keyof Api[A] & string}` }[Area];

type ProcedureOf<M extends Method> = M extends `${infer A}.${infer N}`
  ? A extends Area
    ? N extends keyof Api[A]
      ? Api[A][N]
      : never
    : never
  : never;

export type RpcInput<M extends Method> =
  ProcedureOf<M> extends { schema: infer S extends z.ZodTypeAny } ? z.input<S> : never;
export type RpcOutput<M extends Method> =
  ProcedureOf<M> extends { run: (...args: never[]) => Promise<infer O> } ? O : never;

export class RpcError extends Error {
  constructor(readonly code: string) {
    super(code);
  }
}

// One server function carries every call; the server checks who may make it. JSON keeps the
// payload plain whatever the database driver returns.
const call = createServerFn({ method: "POST" })
  .validator((data: { method: string; input: string }) => data)
  .handler(async ({ data }) => {
    const { dispatch } = await import("./server/dispatch");
    return JSON.stringify(
      await dispatch(data.method, data.input ? JSON.parse(data.input) : undefined),
    );
  });

export async function rpc<M extends Method>(
  method: M,
  ...args: undefined extends RpcInput<M> ? [input?: RpcInput<M>] : [input: RpcInput<M>]
): Promise<RpcOutput<M>> {
  const input = args[0];
  const raw = await call({
    data: { method, input: input === undefined ? "" : JSON.stringify(input) },
  });
  const result = JSON.parse(raw) as { ok: true; data: RpcOutput<M> } | { ok: false; code: string };
  if (!result.ok) throw new RpcError(result.code);
  return result.data;
}
