// Links and phone numbers in a checked message (Күміс университет). Pure functions: the
// address is only read as text, never opened.

export const linkReasons = [
  "brand",
  "lookalike",
  "punycode",
  "mixedScript",
  "userinfo",
  "ip",
  "shortener",
  "zone",
  "insecure",
] as const;
export type LinkReason = (typeof linkReasons)[number];
export type LinkVerdict = "official" | "suspicious" | "unknown";
export type LinkReport = {
  url: string;
  host: string;
  verdict: LinkVerdict;
  reasons: LinkReason[];
  // The real site of the organisation the address pretends to be.
  real?: string;
};

// Sites the guide sends readers to. A subdomain of one counts as the same site.
const official = [
  "post.kz",
  "egov.kz",
  "gov.kz",
  "kaspi.kz",
  "halykbank.kz",
  "homebank.kz",
  "jusan.kz",
  "bcc.kz",
  "forte.kz",
  "berekebank.kz",
  "otbasybank.kz",
  "enpf.kz",
  "nationalbank.kz",
  "kcell.kz",
  "beeline.kz",
  "tele2.kz",
  "altel.kz",
  "activ.kz",
  "yandex.kz",
  "yandex.ru",
  "olx.kz",
  "kolesa.kz",
  "krisha.kz",
  "whatsapp.com",
  "telegram.org",
  "t.me",
  "instagram.com",
];

// A brand name inside someone else's address is the commonest fake.
const brands: [RegExp, string][] = [
  [/ka[zs]-?post|qaz-?post|kazpo[cс]hta|post-?kz|kz-?post/, "post.kz"],
  [/kaspi/, "kaspi.kz"],
  [/halyk|homebank/, "halykbank.kz"],
  [/e-?gov/, "egov.kz"],
  [/enpf/, "enpf.kz"],
  [/jusan/, "jusan.kz"],
  [/kcell/, "kcell.kz"],
  [/beeline/, "beeline.kz"],
  [/tele2/, "tele2.kz"],
  [/yandex/, "yandex.kz"],
  [/olx/, "olx.kz"],
  [/whatsapp/, "whatsapp.com"],
  [/telegram/, "telegram.org"],
];

const shorteners = [
  "bit.ly",
  "tinyurl.com",
  "clck.ru",
  "cutt.ly",
  "goo.su",
  "t.ly",
  "is.gd",
  "rb.gy",
  "shorturl.at",
  "u.to",
  "vk.cc",
  "tiny.cc",
  "ow.ly",
];

const riskyZones = new Set(
  "top xyz site online click link shop store live vip icu buzz cfd sbs rest fun monster cyou win bid loan tk ml ga cf gq".split(
    " ",
  ),
);

const zones =
  "kz|ru|com|net|org|info|top|xyz|site|online|click|link|shop|store|live|vip|icu|buzz|cfd|sbs|rest|fun|me|io|cc|biz|app|pro|ly|gl|gd|at|to|su|uz|kg|ua|by|tk|ml|ga|cf|gq|win|bid|loan|cyou|monster|рф|қаз";
const urlPattern = new RegExp(
  `(?:https?:\\/\\/|www\\.)[^\\s<>"'«»]+|(?<![\\p{L}\\d@./-])(?:[a-z0-9\\u0400-\\u04ff-]+\\.)+(?:${zones})(?![\\p{L}\\d-])(?:\\/[^\\s<>"'«»]*)?`,
  "giu",
);

export function findLinks(text: string): { url: string; index: number }[] {
  return [...text.matchAll(urlPattern)].map((match) => ({
    url: match[0].replace(/[.,;:!?)\]]+$/, ""),
    index: match.index,
  }));
}

function distance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0]!;
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const current = row[j]!;
      row[j] = Math.min(row[j]! + 1, row[j - 1]! + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
      previous = current;
    }
  }
  return row[b.length]!;
}

const strong: LinkReason[] = ["brand", "lookalike", "punycode", "mixedScript", "userinfo", "ip"];
const medium: LinkReason[] = ["shortener", "zone"];

export function analyzeLink(url: string): LinkReport {
  const scheme = /^(https?):\/\//i.exec(url)?.[1]?.toLowerCase();
  const authority = url.replace(/^https?:\/\//i, "").split(/[/?#]/)[0] ?? "";
  const reasons: LinkReason[] = [];
  if (authority.includes("@")) reasons.push("userinfo");
  const host = (authority.split("@").pop() ?? "")
    .replace(/:\d+$/, "")
    .toLowerCase()
    .replace(/^www\./, "");
  const cyrillic = /[Ѐ-ӿ]/.test(host);
  if (host.split(".").some((label) => label.startsWith("xn--"))) reasons.push("punycode");
  if (cyrillic && /[a-z]/.test(host)) reasons.push("mixedScript");
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) reasons.push("ip");

  const isOfficial = official.some((site) => host === site || host.endsWith(`.${site}`));
  let real: string | undefined;
  if (!isOfficial) {
    const brand = brands.find(([pattern]) => pattern.test(host));
    if (brand) {
      reasons.push("brand");
      real = brand[1];
    } else {
      const base = host.split(".").slice(-2, -1)[0] ?? "";
      const near = official.find((site) => {
        const name = site.split(".")[0]!;
        return name.length >= 4 && base !== name && distance(base, name) === 1;
      });
      if (near) {
        reasons.push("lookalike");
        real = near;
      }
    }
  }
  if (shorteners.some((site) => host === site)) reasons.push("shortener");
  if (riskyZones.has(host.split(".").pop() ?? "")) reasons.push("zone");
  if (scheme === "http") reasons.push("insecure");

  const verdict: LinkVerdict = reasons.some(
    (reason) => strong.includes(reason) || medium.includes(reason),
  )
    ? "suspicious"
    : isOfficial
      ? "official"
      : "unknown";
  return { url, host, verdict, reasons, ...(real ? { real } : {}) };
}

export type PhoneReport = { number: string; country: "kz" | "ru" | "foreign"; code?: string };

const phonePattern = /(?<![\d+])\+?\d[\d\s()-]{8,17}\d(?!\d)/g;

// Kazakhstan has +7 6xx and +7 7xx; the other +7 numbers are Russian.
export function findPhones(text: string): (PhoneReport & { index: number; length: number })[] {
  const found: (PhoneReport & { index: number; length: number })[] = [];
  for (const match of text.matchAll(phonePattern)) {
    const raw = match[0];
    const digits = raw.replace(/\D/g, "");
    let report: PhoneReport | null = null;
    if (
      digits.length === 11 &&
      /^[78]/.test(digits) &&
      (raw.startsWith("+7") || !raw.startsWith("+"))
    ) {
      report = { number: raw, country: /^[67]/.test(digits.slice(1)) ? "kz" : "ru" };
    } else if (digits.length === 10 && /^7/.test(digits) && !raw.startsWith("+")) {
      report = { number: raw, country: "kz" };
    } else if (
      raw.startsWith("+") &&
      !raw.startsWith("+7") &&
      digits.length >= 10 &&
      digits.length <= 15
    ) {
      const code =
        /^(1|2[07]|3[0-469]|4[013-9]|5[1-8]|6[0-6]|8[1246]|9[0-58]|\d{3})/.exec(digits)?.[0] ??
        digits.slice(0, 3);
      report = { number: raw, country: "foreign", code };
    }
    if (report) found.push({ ...report, index: match.index, length: raw.length });
  }
  return found;
}
