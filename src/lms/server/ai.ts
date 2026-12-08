// The assistant's connection to Claude. Without ANTHROPIC_API_KEY on the server every tool still
// answers, from templates and heuristics marked "offline", so the platform works anywhere.
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
// Structured outputs use the SDK zod helper, which expects zod 4 schemas ("zod/v4" in zod 3.25).
import type { z } from "zod/v4";

import { newId } from "./crypto";
import type { Ctx } from "./core";
import { envValue } from "./db";

export const AI_MODEL = "claude-opus-5-5";

export type Effort = "low" | "medium" | "high";
export type AiMode = "ai" | "offline";

let cached: { key: string; client: Anthropic } | null = null;

// The key comes from the worker's bindings on Cloudflare and from process.env on Node, so it is
// passed explicitly rather than left for the SDK to find.
export function aiClient(): Anthropic | null {
  const key = envValue("ANTHROPIC_API_KEY");
  if (!key) return null;
  if (cached?.key !== key) cached = { key, client: new Anthropic({ apiKey: key }) };
  return cached.client;
}

export const aiEnabled = () => aiClient() !== null;

export type ChatTurn = { role: "user" | "assistant"; text: string };

function describeError(error: unknown) {
  if (error instanceof Anthropic.AuthenticationError) return "auth";
  if (error instanceof Anthropic.RateLimitError) return "rate_limit";
  if (error instanceof Anthropic.APIConnectionError) return "connection";
  if (error instanceof Anthropic.APIError) return `api_${error.status ?? "error"}`;
  return "unknown";
}

// A plain-text answer, or null when the model is unavailable or declined; callers fall back.
export async function askText(options: {
  system: string;
  turns: readonly ChatTurn[];
  effort: Effort;
}): Promise<string | null> {
  const client = aiClient();
  if (!client) return null;
  try {
    const response = await client.beta.messages.create({
      model: AI_MODEL,
      max_tokens: 16000,
      // Re-runs a request on Anthropic's recommended model if a safety classifier declines it.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: [{ type: "text", text: options.system, cache_control: { type: "ephemeral" } }],
      output_config: { effort: options.effort },
      messages: options.turns.map((turn) => ({ role: turn.role, content: turn.text })),
    });
    if (response.stop_reason === "refusal") return null;
    const text = response.content
      .flatMap((block) => (block.type === "text" ? [block.text] : []))
      .join("\n")
      .trim();
    return text || null;
  } catch (error) {
    console.error("[lms] AI request failed:", describeError(error));
    return null;
  }
}

// A typed answer validated against a zod schema, or null.
export async function askJson<S extends z.ZodTypeAny>(options: {
  system: string;
  prompt: string;
  schema: S;
  effort: Effort;
}): Promise<z.infer<S> | null> {
  const client = aiClient();
  if (!client) return null;
  try {
    const response = await client.beta.messages.parse({
      model: AI_MODEL,
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: [{ type: "text", text: options.system, cache_control: { type: "ephemeral" } }],
      output_config: { effort: options.effort, format: betaZodOutputFormat(options.schema) },
      messages: [{ role: "user", content: options.prompt }],
    });
    if (response.stop_reason === "refusal") return null;
    const parsed = options.schema.safeParse(response.parsed_output);
    return parsed.success ? (parsed.data as z.infer<S>) : null;
  } catch (error) {
    console.error("[lms] AI request failed:", describeError(error));
    return null;
  }
}

// Every assistant answer is written down: students see their own log, and teachers see the log of
// a submission next to it, which is what makes declared AI use checkable.
export async function logAi(
  ctx: Ctx,
  entry: {
    userId: string;
    tool: string;
    input: string;
    output: string;
    mode: AiMode;
    courseId?: string | null;
    itemId?: string | null;
  },
) {
  await ctx.db.run(
    "INSERT INTO ai_logs (id, user_id, course_id, item_id, tool, input, output, mode, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    newId(),
    entry.userId,
    entry.courseId ?? null,
    entry.itemId ?? null,
    entry.tool,
    entry.input.slice(0, 4000),
    entry.output.slice(0, 8000),
    entry.mode,
    ctx.iso,
  );
}
