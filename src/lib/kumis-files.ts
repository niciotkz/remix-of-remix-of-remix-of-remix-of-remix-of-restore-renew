// Reads the text out of a file for the Күміс университет message check. Everything happens on
// the reader's device: the file is never uploaded. Photos and scanned PDFs go through OCR
// (tesseract.js); its program and language data come from the jsDelivr CDN the first time and
// the browser keeps them. The parsers below the browser part are pure, so tests cover them.
import { strFromU8, unzipSync } from "fflate";

export const MAX_FILE = 15 * 1024 * 1024;

export type FileKind = "image" | "pdf" | "office" | "text" | "email" | "html";
export type FileError = "tooBig" | "unsupported" | "heic" | "oldOffice" | "empty" | "failed";
export type Progress = { stage: "load" | "ocr" | "read"; percent: number };
export type Extracted = { text: string; links: string[]; kind: FileKind };

const extension = (name: string) => name.toLowerCase().split(".").pop() ?? "";

export const acceptImages = "image/png,image/jpeg,image/webp,image/gif,image/bmp";
export const acceptDocuments =
  ".pdf,.docx,.odt,.xlsx,.ods,.pptx,.odp,.txt,.csv,.md,.eml,.html,.htm";

export function fileKind(file: { name: string; type: string }): FileKind | FileError {
  const ext = extension(file.name);
  if (ext === "heic" || ext === "heif" || file.type === "image/heic") return "heic";
  if (["doc", "xls", "ppt", "rtf"].includes(ext)) return "oldOffice";
  if (file.type.startsWith("image/") || ["png", "jpg", "jpeg", "webp", "gif", "bmp"].includes(ext))
    return "image";
  if (ext === "pdf" || file.type === "application/pdf") return "pdf";
  if (["docx", "odt", "xlsx", "ods", "pptx", "odp"].includes(ext)) return "office";
  if (ext === "eml" || file.type === "message/rfc822") return "email";
  if (ext === "html" || ext === "htm" || file.type === "text/html") return "html";
  if (["txt", "csv", "md"].includes(ext) || file.type.startsWith("text/")) return "text";
  return "unsupported";
}

export class FileReadError extends Error {
  constructor(readonly code: FileError) {
    super(code);
  }
}

// ---- Browser part ----

type OcrImage = File | Blob | HTMLCanvasElement;

async function ocr(images: OcrImage[], onProgress: (progress: Progress) => void) {
  const { createWorker } = await import("tesseract.js");
  onProgress({ stage: "load", percent: 0 });
  const worker = await createWorker(["rus", "kaz", "eng"], 1, {
    logger: (message) => {
      const percent = Math.round(message.progress * 100);
      onProgress({ stage: message.status === "recognizing text" ? "ocr" : "load", percent });
    },
  });
  try {
    const parts: string[] = [];
    for (const image of images) parts.push((await worker.recognize(image)).data.text);
    return parts.join("\n");
  } finally {
    await worker.terminate();
  }
}

async function readPdf(file: File, onProgress: (progress: Progress) => void) {
  const pdfjs = await import("pdfjs-dist");
  const { default: workerUrl } = await import("pdfjs-dist/build/pdf.worker.min.mjs?url");
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
  const pdf = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const pages = Math.min(pdf.numPages, 20);
  const text: string[] = [];
  const links: string[] = [];
  for (let number = 1; number <= pages; number++) {
    const page = await pdf.getPage(number);
    const content = await page.getTextContent();
    text.push(
      content.items
        .map((item) => ("str" in item ? item.str + (item.hasEOL ? "\n" : " ") : ""))
        .join(""),
    );
    for (const annotation of await page.getAnnotations()) {
      if (typeof annotation.url === "string") links.push(annotation.url);
    }
    onProgress({ stage: "read", percent: Math.round((number / pages) * 100) });
  }
  // A scan has no text layer: draw the first pages and read them like photos.
  if (text.join("").trim().length < 20) {
    const canvases: HTMLCanvasElement[] = [];
    for (let number = 1; number <= Math.min(pdf.numPages, 3); number++) {
      const page = await pdf.getPage(number);
      const viewport = page.getViewport({ scale: 2 });
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(viewport.width);
      canvas.height = Math.round(viewport.height);
      await page.render({ canvas, viewport }).promise;
      canvases.push(canvas);
    }
    return { text: await ocr(canvases, onProgress), links };
  }
  return { text: text.join("\n"), links };
}

// Old Windows notepads save Russian text as windows-1251.
function decodeText(bytes: Uint8Array) {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder("windows-1251").decode(bytes);
  }
}

export async function readFile(
  file: File,
  onProgress: (progress: Progress) => void,
): Promise<Extracted> {
  if (file.size > MAX_FILE) throw new FileReadError("tooBig");
  const kind = fileKind(file);
  if (!["image", "pdf", "office", "text", "email", "html"].includes(kind))
    throw new FileReadError(kind as FileError);
  let result: { text: string; links: string[] };
  try {
    if (kind === "image") result = { text: await ocr([file], onProgress), links: [] };
    else if (kind === "pdf") result = await readPdf(file, onProgress);
    else {
      onProgress({ stage: "read", percent: 50 });
      const bytes = new Uint8Array(await file.arrayBuffer());
      if (kind === "office") result = officeToText(bytes, extension(file.name));
      else if (kind === "email") result = emailToText(decodeText(bytes));
      else if (kind === "html") result = htmlToText(decodeText(bytes));
      else result = { text: decodeText(bytes), links: [] };
    }
  } catch (error) {
    if (error instanceof FileReadError) throw error;
    throw new FileReadError("failed");
  }
  const text = result.text
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (!text && !result.links.length) throw new FileReadError("empty");
  return { text, links: [...new Set(result.links)], kind: kind as FileKind };
}

// ---- Pure parsers ----

const entities: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

export function decodeEntities(text: string) {
  return text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (whole, name: string) => {
    if (name[0] === "#") {
      const code =
        name[1]?.toLowerCase() === "x" ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : whole;
    }
    return entities[name.toLowerCase()] ?? whole;
  });
}

const webLink = /^(https?:\/\/|www\.)/i;

// Phishing hides the real address behind friendly link text, so hrefs are kept apart.
export function htmlToText(html: string) {
  const links = [...html.matchAll(/href\s*=\s*["']([^"']+)["']/gi)]
    .map((match) => decodeEntities(match[1] ?? "").trim())
    .filter((href) => webLink.test(href));
  const text = decodeEntities(
    html
      .replace(/<(script|style|head)[\s\S]*?<\/\1>/gi, "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|li|tr|h[1-6]|table)>/gi, "\n")
      .replace(/<[^>]+>/g, ""),
  )
    .replace(/[ \t\u00a0]+/g, " ")
    .replace(/\n /g, "\n");
  return { text, links };
}

// The XML inside Office and OpenDocument files: paragraphs become lines, tags go.
function xmlText(xml: string, paragraph: RegExp) {
  return decodeEntities(
    xml
      .replace(paragraph, "\n")
      .replace(/<(w:tab|w:br|text:tab|text:line-break|a:br)\s*\/>/g, " ")
      .replace(/<[^>]+>/g, ""),
  );
}

const relLinks = (xml: string) =>
  [...xml.matchAll(/Target="([^"]+)"[^>]*TargetMode="External"/g)].map((match) =>
    decodeEntities(match[1] ?? ""),
  );

export function officeToText(bytes: Uint8Array, ext: string) {
  const files = unzipSync(bytes);
  const read = (name: string) => (files[name] ? strFromU8(files[name]) : "");
  const names = Object.keys(files).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const links: string[] = [];
  let text = "";
  if (ext === "docx") {
    text = xmlText(read("word/document.xml"), /<\/w:p>/g);
    links.push(...relLinks(read("word/_rels/document.xml.rels")));
  } else if (ext === "xlsx") {
    text = xmlText(read("xl/sharedStrings.xml"), /<\/si>/g);
  } else if (ext === "pptx") {
    for (const name of names) {
      if (/^ppt\/slides\/slide\d+\.xml$/.test(name)) text += xmlText(read(name), /<\/a:p>/g) + "\n";
      if (/^ppt\/slides\/_rels\/slide\d+\.xml\.rels$/.test(name))
        links.push(...relLinks(read(name)));
    }
  } else {
    const content = read("content.xml");
    text = xmlText(content, /<\/text:(p|h)>/g);
    links.push(
      ...[...content.matchAll(/xlink:href="([^"]+)"/g)].map((match) =>
        decodeEntities(match[1] ?? ""),
      ),
    );
  }
  return { text, links: links.filter((link) => webLink.test(link)) };
}

function bytesOf(binary: string) {
  return Uint8Array.from(binary, (char) => char.charCodeAt(0) & 0xff);
}

function decodeBytes(bytes: Uint8Array, charset: string) {
  try {
    return new TextDecoder(charset || "utf-8").decode(bytes);
  } catch {
    return new TextDecoder("utf-8").decode(bytes);
  }
}

function decodeBody(body: string, encoding: string, charset: string) {
  if (encoding === "base64") {
    try {
      return decodeBytes(bytesOf(atob(body.replace(/\s+/g, ""))), charset);
    } catch {
      return body;
    }
  }
  if (encoding === "quoted-printable") {
    const binary = body
      .replace(/=\r?\n/g, "")
      .replace(/=([\da-f]{2})/gi, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)));
    return decodeBytes(bytesOf(binary), charset);
  }
  return body;
}

// Subject and From may be written as =?utf-8?B?...?= words.
function decodeHeader(value: string) {
  return value.replace(
    /=\?([^?]+)\?([bq])\?([^?]*)\?=/gi,
    (_, charset: string, mode: string, data: string) =>
      mode.toLowerCase() === "b"
        ? decodeBody(data, "base64", charset)
        : decodeBody(data.replace(/_/g, " "), "quoted-printable", charset),
  );
}

function splitPart(source: string) {
  const at = source.search(/\r?\n\r?\n/);
  const head = (at < 0 ? source : source.slice(0, at)).replace(/\r?\n[ \t]+/g, " ");
  const body = at < 0 ? "" : source.slice(at).replace(/^\r?\n\r?\n/, "");
  const headers = new Map<string, string>();
  for (const line of head.split(/\r?\n/)) {
    const colon = line.indexOf(":");
    if (colon > 0)
      headers.set(line.slice(0, colon).trim().toLowerCase(), line.slice(colon + 1).trim());
  }
  return { headers, body };
}

function emailParts(source: string, out: { plain: string[]; html: string[] }) {
  const { headers, body } = splitPart(source);
  const type = headers.get("content-type") ?? "text/plain";
  const boundary = /boundary="?([^";]+)"?/i.exec(type)?.[1];
  if (/^multipart\//i.test(type) && boundary) {
    for (const part of body.split(`--${boundary}`).slice(1)) {
      if (!part.startsWith("--")) emailParts(part.replace(/^\r?\n/, ""), out);
    }
    return;
  }
  const charset = /charset="?([^";]+)"?/i.exec(type)?.[1] ?? "utf-8";
  const encoding = (headers.get("content-transfer-encoding") ?? "").toLowerCase();
  const text = decodeBody(body, encoding, charset);
  if (/^text\/html/i.test(type)) out.html.push(text);
  else if (/^text\/plain/i.test(type)) out.plain.push(text);
}

export function emailToText(source: string) {
  const { headers } = splitPart(source);
  const out = { plain: [] as string[], html: [] as string[] };
  emailParts(source, out);
  const html = out.html.map(htmlToText);
  const body = out.plain.length ? out.plain.join("\n") : html.map((part) => part.text).join("\n");
  const head = ["from", "subject"]
    .filter((name) => headers.has(name))
    .map(
      (name) => `${name === "from" ? "From" : "Subject"}: ${decodeHeader(headers.get(name) ?? "")}`,
    );
  return { text: [...head, "", body].join("\n"), links: html.flatMap((part) => part.links) };
}
