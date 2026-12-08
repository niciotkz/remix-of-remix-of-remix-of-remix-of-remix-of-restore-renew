// Sign-in with Google: the browser gets an ID token from Google Identity Services and sends it
// here. The token is a JWT signed by Google; we check its signature against Google's public keys
// and its claims, so no client secret is needed. Works the same on Workers and on Node.

const CERTS_URL = "https://www.googleapis.com/oauth2/v3/certs";
const ISSUERS = new Set(["accounts.google.com", "https://accounts.google.com"]);
// A little slack for clocks that disagree.
const SKEW_SEC = 60;

export type GoogleIdentity = {
  sub: string;
  email: string;
  name: string;
};

type Jwk = JsonWebKey & { kid?: string };
type KeyCache = { keys: Jwk[]; until: number };

type GoogleGlobal = typeof globalThis & { __googleKeys__?: KeyCache };
const googleGlobal = globalThis as GoogleGlobal;

// Keys can be passed in by tests; otherwise they come from Google and are cached for an hour.
export type KeySource = () => Promise<Jwk[]>;

async function googleKeys(now: number): Promise<Jwk[]> {
  const cached = googleGlobal.__googleKeys__;
  if (cached && cached.until > now) return cached.keys;
  const response = await fetch(CERTS_URL);
  if (!response.ok) throw new Error(`Google keys: HTTP ${response.status}`);
  const { keys } = (await response.json()) as { keys: Jwk[] };
  googleGlobal.__googleKeys__ = { keys, until: now + 3_600_000 };
  return keys;
}

function decodePart(part: string): Uint8Array<ArrayBuffer> {
  const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(new ArrayBuffer(binary.length));
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function decodeJson<T>(part: string): T {
  return JSON.parse(new TextDecoder().decode(decodePart(part))) as T;
}

/** Returns the person behind a Google ID token, or null when the token is not valid for us. */
export async function verifyGoogleToken(
  token: string,
  clientId: string,
  now: Date,
  keys: KeySource = () => googleKeys(now.getTime()),
): Promise<GoogleIdentity | null> {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [headerPart, payloadPart, signaturePart] = parts as [string, string, string];

  let header: { alg?: string; kid?: string };
  let claims: {
    iss?: string;
    aud?: string;
    exp?: number;
    iat?: number;
    sub?: string;
    email?: string;
    email_verified?: boolean | string;
    name?: string;
  };
  try {
    header = decodeJson(headerPart);
    claims = decodeJson(payloadPart);
  } catch {
    return null;
  }
  if (header.alg !== "RS256" || !header.kid) return null;

  const jwk = (await keys()).find((key) => key.kid === header.kid);
  if (!jwk) return null;
  const key = await crypto.subtle.importKey(
    "jwk",
    { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: "RS256", ext: true } as JsonWebKey,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["verify"],
  );
  const signed = new TextEncoder().encode(`${headerPart}.${payloadPart}`);
  const valid = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5",
    key,
    decodePart(signaturePart),
    signed,
  );
  if (!valid) return null;

  const seconds = Math.floor(now.getTime() / 1000);
  if (!claims.iss || !ISSUERS.has(claims.iss)) return null;
  if (claims.aud !== clientId) return null;
  if (!claims.exp || claims.exp + SKEW_SEC < seconds) return null;
  if (claims.iat && claims.iat - SKEW_SEC > seconds) return null;
  const verified = claims.email_verified === true || claims.email_verified === "true";
  if (!claims.sub || !claims.email || !verified) return null;

  const email = claims.email.trim().toLowerCase();
  return { sub: claims.sub, email, name: (claims.name ?? "").trim() || email.split("@")[0]! };
}
