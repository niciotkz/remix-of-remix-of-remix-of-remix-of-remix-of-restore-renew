// Rotating attendance codes. The QR on the projector changes every ROTATE_SEC seconds and a photo
// of it stops working soon after, so only people in the room can check in.
import { hmac, toBase64Url } from "./crypto";

export const ROTATE_SEC = 20;
const CODE_SEC = 60;
const CLAIM_MS = 5 * 60_000;

const stepOf = (ms: number, seconds: number) => Math.floor(ms / (seconds * 1000));

async function signature(secret: string, text: string, length: number) {
  return toBase64Url(await hmac(secret, text)).slice(0, length);
}

export async function qrToken(sessionId: string, secret: string, nowMs: number) {
  const step = stepOf(nowMs, ROTATE_SEC);
  const token = `${sessionId}.${step.toString(36)}.${await signature(secret, `${sessionId}:${step}`, 10)}`;
  const rotatesInMs = (step + 1) * ROTATE_SEC * 1000 - nowMs;
  return { token, rotatesInMs };
}

export function parseToken(token: string) {
  const [sessionId, step36, sig] = token.split(".");
  if (!sessionId || !step36 || !sig) return null;
  const step = parseInt(step36, 36);
  return Number.isFinite(step) ? { sessionId, step, sig } : null;
}

// The current code and the one before it are both accepted: a scan at the very end still counts.
export async function tokenIsFresh(token: string, secret: string, nowMs: number) {
  const parsed = parseToken(token);
  if (!parsed) return false;
  const current = stepOf(nowMs, ROTATE_SEC);
  if (parsed.step !== current && parsed.step !== current - 1) return false;
  return parsed.sig === (await signature(secret, `${parsed.sessionId}:${parsed.step}`, 10));
}

export async function manualCode(secret: string, nowMs: number, back = 0) {
  const bytes = await hmac(secret, `code:${stepOf(nowMs, CODE_SEC) - back}`);
  const value = (((bytes[0] ?? 0) << 16) | ((bytes[1] ?? 0) << 8) | (bytes[2] ?? 0)) % 1_000_000;
  return value.toString().padStart(6, "0");
}

export async function codeMatches(code: string, secret: string, nowMs: number) {
  return (
    code === (await manualCode(secret, nowMs)) || code === (await manualCode(secret, nowMs, 1))
  );
}

// A scan by someone not yet signed in: proof that the QR was fresh, good for a few minutes of login.
export async function makeClaim(sessionId: string, secret: string, nowMs: number) {
  const expires = (nowMs + CLAIM_MS).toString(36);
  return `${sessionId}.${expires}.${await signature(secret, `claim:${sessionId}:${expires}`, 16)}`;
}

export async function claimIsValid(claim: string, secret: string, nowMs: number) {
  const [sessionId, expires36, sig] = claim.split(".");
  if (!sessionId || !expires36 || !sig) return false;
  if (parseInt(expires36, 36) < nowMs) return false;
  return sig === (await signature(secret, `claim:${sessionId}:${expires36}`, 16));
}
