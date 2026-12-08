import { createFileRoute } from "@tanstack/react-router";
import {
  Check,
  Clock,
  Cloud,
  Download,
  ExternalLink,
  FileArchive,
  FileText,
  Github,
  Loader2,
  PartyPopper,
  Pencil,
  Play,
  Presentation,
  RefreshCw,
  UploadCloud,
  Video,
  X,
  type LucideIcon,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { Ring } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAction } from "@/lms/client";
import { formatDay } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import {
  acceptFor,
  fileAllowed,
  fileRules,
  formatBytes,
  formatDuration,
  handinCount,
  handinFileUrl,
  handinSteps,
  handinUrlOk,
  parseDuration,
  stepDone,
  type FileMeta,
  type Handin,
  type HandinFile,
  type HandinLink,
  type HandinStep,
} from "@/lms/handin";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/handin")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: () => rpc("library.handin"),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "handin")} | Proto AI` }],
  }),
  component: HandinPage,
});

type Update = (change: (handin: Handin) => Handin) => void;

const stepIcons: Record<HandinStep, LucideIcon> = {
  github: Github,
  deploy: Cloud,
  slides: Presentation,
  video: Video,
  report: FileText,
};

// "https://github.com/a/b/" → "github.com/a/b": the link as a person reads it.
const shortLink = (url: string) => url.replace(/^https:\/\//, "").replace(/\/$/, "");

const formatList = (item: HandinFile) => {
  const list = fileRules[item].extensions.map((ext) => ext.toUpperCase());
  return item === "video" ? `${list.slice(0, 5).join(", ")}…` : list.join(", ");
};

// The browser reads a video's length from its header; formats it cannot play give null.
function readDuration(file: File) {
  return new Promise<number | null>((resolve) => {
    const video = document.createElement("video");
    const url = URL.createObjectURL(file);
    const done = (value: number | null) => {
      URL.revokeObjectURL(url);
      resolve(value);
    };
    const timer = window.setTimeout(() => done(null), 6000);
    video.preload = "metadata";
    video.onloadedmetadata = () => {
      window.clearTimeout(timer);
      done(Number.isFinite(video.duration) && video.duration > 0 ? video.duration : null);
    };
    video.onerror = () => {
      window.clearTimeout(timer);
      done(null);
    };
    video.src = url;
  });
}

// XMLHttpRequest rather than fetch: it reports upload progress for the bar.
function sendFile(
  item: HandinFile,
  file: File,
  duration: number | null,
  onProgress: (percent: number) => void,
) {
  return new Promise<{ ok: boolean; file?: FileMeta; code?: string }>((resolve) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", handinFileUrl(item));
    xhr.setRequestHeader("x-file-name", encodeURIComponent(file.name));
    xhr.setRequestHeader("content-type", file.type || "application/octet-stream");
    if (duration) xhr.setRequestHeader("x-duration", String(Math.round(duration)));
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
    };
    xhr.onload = () => {
      try {
        resolve(JSON.parse(xhr.responseText) as { ok: boolean; file?: FileMeta; code?: string });
      } catch {
        resolve({ ok: false, code: xhr.status === 413 ? "too_large" : "internal" });
      }
    };
    xhr.onerror = () => resolve({ ok: false, code: "network" });
    xhr.send(file);
  });
}

function HandinPage() {
  const { lms, locale } = useI18n();
  const h = lms.handin;
  const [handin, setHandin] = useState<Handin>(Route.useLoaderData());
  const update: Update = (change) => setHandin((prev) => change(prev));
  const done = handinCount(handin);
  const total = handinSteps.length;
  const ready = done === total;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {h.eyebrow}
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {h.title}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">{h.subtitle}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              {lms.campus.periods.rk2} · {h.deadline}
            </span>
          </div>
          <Ring
            value={done / total}
            size={128}
            stroke={11}
            tone={ready ? "var(--success)" : "var(--primary)"}
            className="shrink-0 self-center"
          >
            <span className="font-display text-3xl font-bold text-foreground">
              {done}
              <span className="text-lg text-muted-foreground">/{total}</span>
            </span>
            <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
              {h.progress}
            </span>
          </Ring>
        </div>
        <div className="relative mt-6 flex gap-1.5" aria-hidden>
          {handinSteps.map((step) => (
            <span
              key={step.id}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors duration-300",
                stepDone(handin, step) ? (ready ? "bg-success" : "bg-primary") : "bg-muted",
              )}
            />
          ))}
        </div>
      </section>

      {ready ? (
        <div className="flex items-start gap-3 rounded-2xl border border-success/30 bg-success/10 p-4">
          <PartyPopper className="mt-0.5 size-5 shrink-0 text-success" />
          <div>
            <p className="font-semibold text-foreground">{h.ready}</p>
            <p className="text-sm text-muted-foreground">{h.readyText}</p>
          </div>
        </div>
      ) : (
        <p className="text-sm font-medium text-muted-foreground">{h.left(total - done)}</p>
      )}

      <ol className="relative space-y-3">
        <span className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-border" aria-hidden />
        {handinSteps.map((step, index) => {
          const complete = stepDone(handin, step);
          const started = step.parts.some((part) => Boolean(handin[part]));
          const Icon = stepIcons[step.id];
          const text = h.steps[step.id];
          return (
            <li
              key={step.id}
              className={cn(
                "surface relative flex gap-4 rounded-2xl border bg-card p-4 shadow-sm transition-colors sm:p-5",
                complete ? "border-primary/30" : "border-border",
              )}
            >
              <span
                className={cn(
                  "relative z-10 grid size-11 shrink-0 place-items-center rounded-xl transition-colors",
                  complete ? "bg-primary text-primary-foreground" : "bg-secondary text-primary",
                )}
              >
                {complete ? <Check className="size-5" /> : <Icon className="size-5" />}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-mono text-xs text-muted-foreground">{index + 1}</span>
                  <h2 className="font-display text-base font-semibold text-foreground">
                    {text.title}
                  </h2>
                  <span
                    className={cn(
                      "ml-auto rounded-full px-2 py-0.5 text-[11px] font-medium",
                      complete ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {complete ? h.done : started ? h.partly : h.todo}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{text.hint}</p>
                <div className="mt-3 space-y-3">
                  {step.parts.map((part) =>
                    part === "github" || part === "deploy" ? (
                      <LinkField key={part} item={part} value={handin[part]} update={update} />
                    ) : (
                      <FileField key={part} item={part} file={handin[part]} update={update} />
                    ),
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {handin.updatedAt && (
        <p className="text-center text-xs text-muted-foreground">
          {h.updated(formatDay(handin.updatedAt, locale))}
        </p>
      )}
    </div>
  );
}

const inputClass =
  "h-10 min-w-0 flex-1 rounded-xl border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20";

function LinkField({ item, value, update }: { item: HandinLink; value: string; update: Update }) {
  const { lms } = useI18n();
  const h = lms.handin;
  const run = useAction();
  const [editing, setEditing] = useState(!value);
  const [draft, setDraft] = useState(value);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const placeholder = item === "github" ? h.githubPlaceholder : h.deployPlaceholder;

  async function save(url: string) {
    // A link pasted without the scheme ("math-agent.workers.dev") gets https:// added.
    const typed = url.trim();
    const clean = typed && !/^[a-z]+:\/\//i.test(typed) ? `https://${typed}` : typed;
    if (clean && !handinUrlOk(item, clean)) {
      setError(item === "github" ? h.badGithub : h.badLink);
      return;
    }
    setBusy(true);
    setError(null);
    const result = await run(
      () => rpc("library.saveHandin", { item, url: clean }),
      clean ? h.saved : undefined,
    );
    setBusy(false);
    if (result) {
      update(() => result);
      setDraft(clean);
      setEditing(!clean);
    }
  }

  if (value && !editing) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={value}
          target="_blank"
          rel="noreferrer"
          className="press inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ExternalLink className="size-3.5 shrink-0" />
          <span className="truncate">{shortLink(value)}</span>
        </a>
        <Button variant="ghost" size="sm" onClick={() => setEditing(true)}>
          <Pencil />
          {h.edit}
        </Button>
      </div>
    );
  }

  return (
    <div>
      <form
        className="flex flex-col gap-2 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          void save(draft);
        }}
      >
        <input
          type="text"
          inputMode="url"
          autoComplete="off"
          spellCheck={false}
          value={draft}
          placeholder={placeholder}
          aria-label={item === "github" ? "GitHub" : "Cloudflare"}
          aria-invalid={Boolean(error)}
          onChange={(event) => {
            setDraft(event.target.value);
            setError(null);
          }}
          className={cn(inputClass, error ? "border-destructive" : "border-input")}
        />
        <div className="flex gap-2">
          <Button type="submit" className="press h-10 rounded-xl" disabled={busy || !draft.trim()}>
            {busy ? <Loader2 className="animate-spin" /> : <Check />}
            {h.save}
          </Button>
          {value && (
            <>
              <Button
                type="button"
                variant="ghost"
                className="h-10 rounded-xl"
                onClick={() => {
                  setDraft(value);
                  setError(null);
                  setEditing(false);
                }}
              >
                {h.cancel}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="h-10 rounded-xl text-muted-foreground"
                disabled={busy}
                onClick={() => void save("")}
                aria-label={h.clear}
                title={h.clear}
              >
                <X />
              </Button>
            </>
          )}
        </div>
      </form>
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function FileField({
  item,
  file,
  update,
}: {
  item: HandinFile;
  file: FileMeta | null;
  update: Update;
}) {
  const { lms } = useI18n();
  const h = lms.handin;
  const run = useAction();
  const picker = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [over, setOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const rule = fileRules[item];
  const maxText = formatBytes(rule.maxBytes);
  const isVideo = item === "video";

  async function upload(chosen: File | undefined) {
    if (!chosen) return;
    setError(null);
    if (!fileAllowed(item, chosen.name, chosen.type)) {
      setError(h.badType(formatList(item)));
      return;
    }
    if (chosen.size > rule.maxBytes) {
      setError(h.tooBig(maxText));
      return;
    }
    setProgress(0);
    const duration = isVideo ? await readDuration(chosen) : null;
    const result = await sendFile(item, chosen, duration, setProgress);
    setProgress(null);
    if (result.ok && result.file) {
      const meta = result.file;
      update((prev) => ({ ...prev, [item]: meta, updatedAt: meta.uploadedAt }));
      toast.success(h.uploaded);
    } else if (result.code === "too_large") {
      setError(h.tooBig(maxText));
    } else {
      const known = result.code ? (lms.errors as Record<string, string>)[result.code] : undefined;
      setError(known && result.code !== "internal" ? known : h.failed);
    }
  }

  async function remove() {
    const ok = await run(async () => {
      const response = await fetch(handinFileUrl(item), { method: "DELETE" });
      if (!response.ok) throw new Error("failed");
      return true;
    }, h.removed);
    if (ok) update((prev) => ({ ...prev, [item]: null }));
  }

  const hiddenPicker = (
    <input
      ref={picker}
      type="file"
      accept={acceptFor(item)}
      className="sr-only"
      tabIndex={-1}
      onChange={(event) => {
        void upload(event.target.files?.[0]);
        event.target.value = "";
      }}
    />
  );

  if (progress !== null) {
    return (
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-3">
        <p className="flex items-center gap-2 text-sm font-medium text-primary">
          <Loader2 className="size-4 animate-spin" />
          {h.uploading(progress)}
        </p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    );
  }

  if (file) {
    const FileIcon = isVideo ? Video : item === "code" ? FileArchive : FileText;
    return (
      <div>
        {hiddenPicker}
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-background text-primary shadow-sm">
            <FileIcon className="size-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium text-foreground">{file.name}</span>
            <span className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
              {item === "code" && <span>{h.zipLabel}</span>}
              <span>{formatBytes(file.size)}</span>
              {isVideo && file.duration !== null && (
                <span className="inline-flex items-center gap-1 font-medium text-primary">
                  <Clock className="size-3" />
                  {h.duration}: {formatDuration(file.duration)}
                </span>
              )}
            </span>
          </span>
          <span className="flex flex-wrap gap-1">
            <Button asChild variant="ghost" size="sm">
              <a
                href={handinFileUrl(item)}
                target={isVideo ? "_blank" : undefined}
                rel="noreferrer"
              >
                {isVideo ? <Play /> : <Download />}
                {isVideo ? h.watch : h.download}
              </a>
            </Button>
            <Button variant="ghost" size="sm" onClick={() => picker.current?.click()}>
              <RefreshCw />
              {h.replace}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground"
              onClick={() => void remove()}
              aria-label={h.clear}
              title={h.clear}
            >
              <X />
            </Button>
          </span>
        </div>
        {isVideo && file.duration === null && <DurationField update={update} />}
        {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
      </div>
    );
  }

  return (
    <div>
      {hiddenPicker}
      <button
        type="button"
        onClick={() => picker.current?.click()}
        onDragOver={(event) => {
          event.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setOver(false);
          void upload(event.dataTransfer.files[0]);
        }}
        className={cn(
          "flex w-full flex-col items-center gap-1.5 rounded-xl border-2 border-dashed px-4 py-5 text-center transition-colors",
          over
            ? "border-primary bg-primary/10"
            : error
              ? "border-destructive/50 bg-background"
              : "border-border bg-background hover:border-primary/50 hover:bg-secondary/40",
        )}
      >
        <span className="grid size-10 place-items-center rounded-full bg-secondary text-primary">
          {item === "code" ? (
            <FileArchive className="size-5" />
          ) : (
            <UploadCloud className="size-5" />
          )}
        </span>
        {item === "code" && (
          <span className="text-sm font-semibold text-foreground">{h.zipLabel}</span>
        )}
        <span className="text-sm text-muted-foreground">
          {h.drop}{" "}
          <span className="font-medium text-primary underline-offset-2 hover:underline">
            {h.choose}
          </span>
        </span>
        <span className="text-xs text-muted-foreground/80">
          {h.formats(formatList(item), maxText)}
        </span>
      </button>
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function DurationField({ update }: { update: Update }) {
  const { lms } = useI18n();
  const h = lms.handin;
  const run = useAction();
  const [draft, setDraft] = useState("");
  const [error, setError] = useState(false);
  return (
    <form
      className="mt-2 flex flex-wrap items-center gap-2 rounded-xl bg-muted/60 p-2.5"
      onSubmit={async (event) => {
        event.preventDefault();
        const seconds = parseDuration(draft);
        if (!seconds) {
          setError(true);
          return;
        }
        const result = await run(() => rpc("library.setVideoDuration", { seconds }), h.saved);
        if (result) update(() => result);
      }}
    >
      <Clock className="size-4 text-muted-foreground" />
      <span className="text-xs text-muted-foreground">
        {error ? h.badDuration : h.durationUnknown}
      </span>
      <input
        value={draft}
        onChange={(event) => {
          setDraft(event.target.value);
          setError(false);
        }}
        placeholder={h.durationPlaceholder}
        inputMode="numeric"
        aria-label={h.duration}
        className={cn(
          "h-8 w-24 rounded-lg border bg-background px-2 text-sm",
          error ? "border-destructive" : "border-input",
        )}
      />
      <Button type="submit" size="sm" className="h-8 rounded-lg">
        {h.save}
      </Button>
    </form>
  );
}
