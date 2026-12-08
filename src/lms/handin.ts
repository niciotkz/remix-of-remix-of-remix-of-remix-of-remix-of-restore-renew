// The project hand-in for the second rating (РК2): five steps a student collects in one place.
// Two are links (GitHub, Cloudflare); four are files (the code as a ZIP under the GitHub link,
// the prototype slides, the approbation video and report).
// Shared by the server (validation) and the pages (the same check before uploading).

export const handinLinks = ["github", "deploy"] as const;
export type HandinLink = (typeof handinLinks)[number];

export const handinFiles = ["code", "slides", "video", "report"] as const;
export type HandinFile = (typeof handinFiles)[number];

export type FileMeta = {
  name: string;
  size: number;
  type: string;
  uploadedAt: string;
  // Seconds, videos only; null when the browser could not read it and the student has not typed it.
  duration: number | null;
};

export type Handin = Record<HandinLink, string> &
  Record<HandinFile, FileMeta | null> & { updatedAt: string | null };

export const emptyHandin: Handin = {
  github: "",
  deploy: "",
  code: null,
  slides: null,
  video: null,
  report: null,
  updatedAt: null,
};

// The five steps on the page; the first holds the GitHub link and the ZIP below it.
export const handinSteps = [
  { id: "github", parts: ["github", "code"] },
  { id: "deploy", parts: ["deploy"] },
  { id: "slides", parts: ["slides"] },
  { id: "video", parts: ["video"] },
  { id: "report", parts: ["report"] },
] as const;
export type HandinStep = (typeof handinSteps)[number]["id"];

const MB = 1024 * 1024;

// Cloudflare's free plan accepts request bodies up to 100 MB, which caps every upload.
export const fileRules: Record<HandinFile, { extensions: readonly string[]; maxBytes: number; video?: true }> = {
  code: { extensions: ["zip"], maxBytes: 100 * MB },
  slides: { extensions: ["pptx", "ppt", "pdf", "docx", "doc"], maxBytes: 50 * MB },
  video: {
    extensions: ["mp4", "mov", "m4v", "webm", "mkv", "avi", "wmv", "mpg", "mpeg", "3gp", "flv", "ogv", "ts"],
    maxBytes: 100 * MB,
    video: true,
  },
  report: { extensions: ["pdf", "docx", "doc"], maxBytes: 25 * MB },
};

export const extensionOf = (name: string) => name.split(".").pop()?.toLowerCase() ?? "";

export function fileAllowed(item: HandinFile, name: string, type: string) {
  const rule = fileRules[item];
  return rule.extensions.includes(extensionOf(name)) || (rule.video === true && type.startsWith("video/"));
}

// The accept attribute for the file picker: extensions, plus any video for the video step.
export const acceptFor = (item: HandinFile) =>
  [...fileRules[item].extensions.map((ext) => `.${ext}`), ...(fileRules[item].video ? ["video/*"] : [])].join(",");

const githubRepo = /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/;
const httpsLink = /^https:\/\/[^\s/?#]+\.[^\s/?#]+(?:[/?#]\S*)?$/;

// GitHub must point at a repository; the Cloudflare link may be any https address (custom domains too).
export function handinUrlOk(item: HandinLink, url: string) {
  if (url.length > 300) return false;
  return item === "github" ? githubRepo.test(url) : httpsLink.test(url);
}

const partDone = (handin: Handin, part: HandinLink | HandinFile) => Boolean(handin[part]);

export const stepDone = (handin: Handin, step: (typeof handinSteps)[number]) =>
  step.parts.every((part) => partDone(handin, part));

export const handinCount = (handin: Handin) => handinSteps.filter((step) => stepDone(handin, step)).length;

export const handinFileUrl = (item: HandinFile, userId?: string) =>
  `/api/handin/file?item=${item}${userId ? `&user=${encodeURIComponent(userId)}` : ""}`;

export function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${Math.round((bytes / 1024 / 1024) * 10) / 10} MB`;
}

// 272 → "4:32", 3725 → "1:02:05".
export function formatDuration(seconds: number) {
  const total = Math.round(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = String(total % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}

// "4:32" or "1:02:05" → seconds; null when it does not read as a duration.
export function parseDuration(text: string) {
  const parts = text.trim().split(":");
  if (parts.length < 2 || parts.length > 3 || parts.some((part) => !/^\d{1,3}$/.test(part))) return null;
  const seconds = parts.map(Number).reduce((sum, part) => sum * 60 + part, 0);
  return seconds > 0 && seconds < 24 * 3600 ? seconds : null;
}
