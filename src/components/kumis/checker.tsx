// The message check on /kumis: text, a photo or screenshot, or a document. Files are read on
// the device (src/lib/kumis-files.ts, loaded only when a file arrives); the check itself is the
// pure checkMessage. Nothing is sent or stored.
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Camera,
  FileText,
  Loader2,
  RotateCcw,
  Search,
  Share2,
  ShieldAlert,
  ShieldCheck,
  TriangleAlert,
  Upload,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type DragEvent,
} from "react";

import {
  KumisEyebrow,
  kumisFrame,
  kumisOutline,
  kumisPrimary,
} from "@/components/kumis/kumis-chrome";
import { getKumis } from "@/content/kumis";
import { useI18n } from "@/lib/i18n";
import { localeTags } from "@/lib/locale";
import { checkMessage, highlight, type CheckResult, type Flag } from "@/lib/kumis-check";
import type { FileError, Progress } from "@/lib/kumis-files";
import { cn } from "@/lib/utils";

// Kept here rather than imported, so the page bundle does not pull in the file readers.
const acceptImages = "image/png,image/jpeg,image/webp,image/gif,image/bmp";
const acceptDocuments = ".pdf,.docx,.odt,.xlsx,.ods,.pptx,.odp,.txt,.csv,.md,.eml,.html,.htm";

const idleFlags: Flag[] = ["code", "card", "transfer", "urgency", "fakeLink", "foreignNumber"];

type Picked = {
  name: string;
  preview?: string | undefined;
  status: "reading" | "done" | "error";
  progress?: Progress;
  error?: FileError;
};

const tones = {
  likely: {
    text: "text-destructive",
    edge: "border-l-destructive",
    bar: "bg-destructive",
    Icon: ShieldAlert,
    level: 2,
  },
  careful: {
    text: "text-primary",
    edge: "border-l-primary",
    bar: "bg-primary",
    Icon: TriangleAlert,
    level: 1,
  },
  none: {
    text: "text-success",
    edge: "border-l-success",
    bar: "bg-success",
    Icon: ShieldCheck,
    level: 0,
  },
};

const badge = {
  suspicious: "border-destructive/40 text-destructive",
  official: "border-success/40 text-success",
  unknown: "border-border text-muted-foreground",
};

export function MessageChecker() {
  const { lms, locale } = useI18n();
  const k = lms.kumis.check;
  const scams = getKumis(locale).scams;
  const [text, setText] = useState("");
  const [checked, setChecked] = useState("");
  const [result, setResult] = useState<CheckResult | null>(null);
  const [empty, setEmpty] = useState(false);
  const [upload, setUpload] = useState<Picked | null>(null);
  const [dragging, setDragging] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [shared, setShared] = useState(false);
  // A newer file wins: answers for an older one are dropped.
  const job = useRef(0);

  useEffect(() => {
    setCanSpeak(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => window.speechSynthesis?.cancel();
  }, []);

  function run(value = text) {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
    setShared(false);
    setEmpty(!value.trim());
    setResult(value.trim() ? checkMessage(value) : null);
    setChecked(value);
  }

  function dropUpload() {
    job.current++;
    setUpload((current) => {
      if (current?.preview) URL.revokeObjectURL(current.preview);
      return null;
    });
  }

  async function readUpload(file: File) {
    const id = ++job.current;
    const preview = file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined;
    setUpload((current) => {
      if (current?.preview) URL.revokeObjectURL(current.preview);
      return { name: file.name || "screenshot.png", preview, status: "reading" };
    });
    setResult(null);
    setEmpty(false);
    try {
      // Files are read only in the browser; the literal SSR branch keeps the readers (OCR,
      // pdf.js) out of the Worker bundle.
      const files = import.meta.env.SSR ? null : await import("@/lib/kumis-files");
      if (!files) return;
      const found = await files.readFile(file, (progress) => {
        if (job.current === id) setUpload((current) => current && { ...current, progress });
      });
      if (job.current !== id) return;
      const value = found.links.length
        ? `${found.text}\n\n${k.upload.hiddenLinks}\n${found.links.join("\n")}`.trim()
        : found.text;
      setText(value);
      setUpload((current) => current && { ...current, status: "done" });
      run(value);
    } catch (error) {
      if (job.current !== id) return;
      const code = (error as { code?: FileError }).code ?? "failed";
      setUpload((current) => current && { ...current, status: "error", error: code });
    }
  }

  function pick(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) void readUpload(file);
  }

  function onPaste(event: ClipboardEvent) {
    const image = [...event.clipboardData.files].find((file) => file.type.startsWith("image/"));
    if (!image) return;
    event.preventDefault();
    void readUpload(image);
  }

  function onDrop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) void readUpload(file);
  }

  function reset() {
    dropUpload();
    setText("");
    setChecked("");
    setResult(null);
    setEmpty(false);
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }

  function summary() {
    if (!result) return "";
    const verdict = k.verdicts[result.verdict];
    return [verdict.title, ...result.flags.map((flag) => `— ${k.flags[flag]}`), verdict.text].join(
      "\n",
    );
  }

  function speak() {
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(summary());
    utterance.lang = localeTags[locale];
    const voice = synth.getVoices().find((item) => item.lang.toLowerCase().startsWith(locale));
    if (voice) utterance.voice = voice;
    utterance.rate = 0.9;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    synth.cancel();
    synth.speak(utterance);
    setSpeaking(true);
  }

  async function share() {
    const message = [k.shareIntro, summary(), window.location.href.split("#")[0]].join("\n\n");
    if (navigator.share) {
      await navigator.share({ text: message }).catch(() => {});
      return;
    }
    await navigator.clipboard.writeText(message);
    setShared(true);
  }

  const tone = tones[result?.verdict ?? "none"];
  const reading = upload?.status === "reading";
  const progress = upload?.progress;
  const status = !progress
    ? k.upload.reading
    : progress.stage === "ocr"
      ? k.upload.ocr(progress.percent)
      : progress.stage === "load"
        ? k.upload.loading
        : k.upload.reading;
  const fileButton = cn(
    kumisOutline,
    "cursor-pointer has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/40",
  );

  return (
    <section id="check" className="scroll-mt-20 border-t border-border" onPaste={onPaste}>
      <div className={cn(kumisFrame, "py-14 md:py-20")}>
        <div className="max-w-3xl">
          <KumisEyebrow>{k.eyebrow}</KumisEyebrow>
          <h2 className="type-title mt-3">{k.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{k.text}</p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <label htmlFor="kumis-message" className="block text-base font-semibold">
              {k.label}
            </label>
            <textarea
              id="kumis-message"
              value={text}
              onChange={(event) => {
                setText(event.target.value);
                setResult(null);
              }}
              placeholder={k.placeholder}
              rows={6}
              maxLength={20000}
              aria-invalid={empty}
              aria-describedby={empty ? "kumis-message-error" : undefined}
              className="mt-2 w-full rounded-2xl border-2 border-input bg-card p-4 text-lg leading-relaxed outline-none focus-visible:border-primary"
            />
            {empty && (
              <p id="kumis-message-error" className="mt-2 text-base text-destructive">
                {k.empty}
              </p>
            )}

            <div
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              className={cn(
                "mt-4 rounded-2xl border-2 border-dashed p-5 text-center transition-colors duration-150",
                dragging ? "border-primary bg-secondary" : "border-border",
              )}
            >
              <Upload className="mx-auto size-7 text-primary" aria-hidden />
              <p className="mt-2 text-base">{k.upload.drop}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <label className={fileButton}>
                  <Camera className="size-5" aria-hidden />
                  {k.upload.photo}
                  <input type="file" accept={acceptImages} onChange={pick} className="sr-only" />
                </label>
                <label className={fileButton}>
                  <FileText className="size-5" aria-hidden />
                  {k.upload.document}
                  <input type="file" accept={acceptDocuments} onChange={pick} className="sr-only" />
                </label>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{k.upload.formats}</p>
            </div>

            {upload && (
              <div
                className="mt-4 flex items-start gap-4 rounded-2xl border border-border p-4"
                aria-live="polite"
              >
                {upload.preview ? (
                  <img
                    src={upload.preview}
                    alt=""
                    className="size-16 shrink-0 rounded-lg border border-border object-cover"
                  />
                ) : (
                  <span className="flex size-16 shrink-0 items-center justify-center rounded-lg border border-border">
                    <FileText className="size-7 text-primary" aria-hidden />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-semibold">{upload.name}</p>
                  {reading && (
                    <>
                      <p className="mt-1 flex items-center gap-2 text-base text-muted-foreground">
                        <Loader2 className="size-4 animate-spin" aria-hidden />
                        {status}
                      </p>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-border">
                        <div
                          className="h-full rounded-full bg-primary transition-[width] duration-300"
                          style={{ width: `${Math.round(progress?.percent ?? 5)}%` }}
                        />
                      </div>
                    </>
                  )}
                  {upload.status === "done" && (
                    <p className="mt-1 text-base text-muted-foreground">
                      {k.upload.done(upload.name)}
                    </p>
                  )}
                  {upload.status === "error" && upload.error && (
                    <p className="mt-1 text-base text-destructive">
                      {k.upload.errors[upload.error]}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={dropUpload}
                  aria-label={k.upload.remove}
                  className="press flex size-11 shrink-0 items-center justify-center rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  <X className="size-5" aria-hidden />
                </button>
              </div>
            )}

            <p className="mt-4 flex gap-2 text-sm leading-relaxed text-muted-foreground">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
              {k.upload.privacy}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => run()}
                disabled={reading}
                className={cn(kumisPrimary, "disabled:opacity-60")}
              >
                <Search className="size-5" aria-hidden />
                {k.run}
              </button>
              <button
                type="button"
                onClick={() => {
                  dropUpload();
                  setText(k.sample);
                  setResult(null);
                  setEmpty(false);
                }}
                className={kumisOutline}
              >
                {k.example}
              </button>
              {(text || upload) && (
                <button type="button" onClick={reset} className={kumisOutline}>
                  {k.clear}
                </button>
              )}
            </div>

            {result && result.marks.length > 0 && (
              <div className="mt-8">
                <p className="text-base font-semibold">{k.highlight}</p>
                <p className="mt-2 max-h-80 overflow-auto whitespace-pre-wrap rounded-2xl border border-border p-4 text-lg leading-relaxed">
                  {highlight(checked, result.marks).map((piece, index) =>
                    piece.marked ? (
                      <mark
                        key={index}
                        className="rounded bg-destructive/10 px-0.5 text-foreground underline decoration-destructive decoration-2 underline-offset-4"
                      >
                        {piece.text}
                      </mark>
                    ) : (
                      <span key={index}>{piece.text}</span>
                    ),
                  )}
                </p>
              </div>
            )}
          </div>

          <div aria-live="polite">
            {result ? (
              <div
                className={cn(
                  "rounded-2xl border border-border border-l-4 bg-card p-6 md:p-8",
                  tone.edge,
                )}
              >
                <p className="flex items-center gap-3 font-display text-2xl font-bold">
                  <tone.Icon className={cn("size-8 shrink-0", tone.text)} aria-hidden />
                  {k.verdicts[result.verdict].title}
                </p>
                <div className="mt-5">
                  <p className="text-base text-muted-foreground">
                    {k.risk.label}:{" "}
                    <strong className={tone.text}>{k.risk.levels[result.verdict]}</strong>
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-1.5" aria-hidden>
                    {[0, 1, 2].map((step) => (
                      <span
                        key={step}
                        className={cn(
                          "h-2.5 rounded-full",
                          step <= tone.level ? tone.bar : "bg-border",
                        )}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-5 text-lg leading-relaxed">{k.verdicts[result.verdict].text}</p>

                {result.topics.length > 0 && (
                  <div className="mt-6">
                    <p className="text-base font-semibold">{k.topics}</p>
                    <ul className="mt-1">
                      {result.topics.map((id) => (
                        <li key={id}>
                          <Link
                            to="/kumis/scam/$id"
                            params={{ id }}
                            className="press inline-flex min-h-11 items-center gap-2 text-lg font-semibold text-primary hover:underline"
                          >
                            {scams.find((scam) => scam.id === id)?.title}
                            <ArrowRight className="size-5" aria-hidden />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.flags.length > 0 && (
                  <div className="mt-6">
                    <p className="text-base font-semibold">{k.found}</p>
                    <ul className="mt-3 space-y-3">
                      {result.flags.map((flag) => (
                        <li key={flag} className="flex gap-3 text-lg leading-snug">
                          <TriangleAlert
                            className="mt-1 size-5 shrink-0 text-destructive"
                            aria-hidden
                          />
                          {k.flags[flag]}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.links.length > 0 && (
                  <div className="mt-6">
                    <p className="text-base font-semibold">{k.links.title}</p>
                    <ul className="mt-3 space-y-3">
                      {result.links.map((link, index) => (
                        <li
                          key={`${link.url}-${index}`}
                          className="rounded-xl border border-border p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-base break-all">{link.host}</span>
                            <span
                              className={cn(
                                "rounded-full border px-3 py-0.5 text-sm font-semibold",
                                badge[link.verdict],
                              )}
                            >
                              {k.links[link.verdict]}
                            </span>
                          </div>
                          {link.reasons.length > 0 && (
                            <ul className="mt-2 space-y-1 text-base text-muted-foreground">
                              {link.reasons.map((reason) => (
                                <li key={reason}>• {k.links.reasons[reason]}</li>
                              ))}
                            </ul>
                          )}
                          {link.real && (
                            <p className="mt-2 text-base font-semibold">
                              {k.links.real(link.real)}
                            </p>
                          )}
                          {link.verdict !== "suspicious" && (
                            <p className="mt-2 text-base text-muted-foreground">
                              {link.verdict === "official"
                                ? k.links.officialHint
                                : k.links.unknownHint}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.phones.length > 0 && (
                  <div className="mt-6">
                    <p className="text-base font-semibold">{k.phones.title}</p>
                    <ul className="mt-3 space-y-2">
                      {result.phones.map((phone, index) => (
                        <li
                          key={`${phone.number}-${index}`}
                          className="flex flex-wrap items-center gap-3 text-lg"
                        >
                          <span className="font-mono">{phone.number}</span>
                          <span
                            className={cn(
                              "rounded-full border px-3 py-0.5 text-sm font-semibold",
                              phone.country === "kz" ? badge.unknown : badge.suspicious,
                            )}
                          >
                            {phone.country === "foreign"
                              ? k.phones.foreign(phone.code ?? "")
                              : k.phones[phone.country]}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <p className="mt-6 text-base text-muted-foreground">{k.note}</p>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-6">
                  {canSpeak && (
                    <button
                      type="button"
                      onClick={speak}
                      aria-pressed={speaking}
                      className={kumisOutline}
                    >
                      {speaking ? (
                        <VolumeX className="size-5" aria-hidden />
                      ) : (
                        <Volume2 className="size-5" aria-hidden />
                      )}
                      {speaking ? k.actions.stop : k.actions.speak}
                    </button>
                  )}
                  <button type="button" onClick={() => void share()} className={kumisOutline}>
                    <Share2 className="size-5" aria-hidden />
                    {k.actions.share}
                  </button>
                  <button type="button" onClick={reset} className={kumisOutline}>
                    <RotateCcw className="size-5" aria-hidden />
                    {k.actions.again}
                  </button>
                </div>
                {shared && <p className="mt-3 text-base text-success">{k.actions.shared}</p>}
              </div>
            ) : (
              <div className="rounded-2xl border-2 border-dashed border-border p-6 md:p-8">
                <p className="font-display text-xl font-bold">{k.idle}</p>
                <ul className="mt-4 space-y-3">
                  {idleFlags.map((flag) => (
                    <li
                      key={flag}
                      className="flex gap-3 text-lg leading-snug text-muted-foreground"
                    >
                      <span
                        aria-hidden
                        className="mt-2.5 size-2 shrink-0 rounded-full bg-primary"
                      />
                      {k.flags[flag]}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
