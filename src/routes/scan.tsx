import { createFileRoute } from "@tanstack/react-router";
import { Camera, CameraOff, KeyRound, Loader2, ScanLine } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { CheckinResult, type CheckinOutcome } from "@/components/lms/checkin-result";
import { PageHeader, Panel } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { celebrate, errorText } from "@/lms/client";
import { requireUser } from "@/lms/guards";
import { RpcError, rpc, type RpcOutput } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/scan")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "scan")} | Proto AI` }],
  }),
  component: ScanPage,
});

type Detector = { detect(source: HTMLVideoElement): Promise<{ rawValue: string }[]> };

// The token is the last part of a check-in link, or the whole text if someone encoded it bare.
function tokenFromText(text: string) {
  const match = text.match(/\/a\/([A-Za-z0-9_.-]+)/);
  if (match?.[1]) return match[1];
  return /^[A-Za-z0-9_-]+\.[a-z0-9]+\.[A-Za-z0-9_-]+$/.test(text.trim()) ? text.trim() : null;
}

function ScanPage() {
  const { lms } = useI18n();
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const busy = useRef(false);
  const [camera, setCamera] = useState<"off" | "on" | "blocked">("off");
  const [code, setCode] = useState("");
  const [working, setWorking] = useState(false);
  const [outcome, setOutcome] = useState<CheckinOutcome | null>(null);

  const stop = useCallback(() => {
    stream.current?.getTracks().forEach((track) => track.stop());
    stream.current = null;
    setCamera((value) => (value === "on" ? "off" : value));
  }, []);

  useEffect(() => stop, [stop]);

  const finish = useCallback(
    async (task: () => Promise<RpcOutput<"classes.checkIn">>) => {
      setWorking(true);
      try {
        const result = await task();
        {
          celebrate(result.award);
          setOutcome({
            kind: "ok",
            status: result.status,
            already: result.already,
            lessonId: result.lessonId,
            topic: result.topic,
            groupName: result.groupName,
            xp: result.award.xp,
          });
        }
      } catch (error) {
        setOutcome({ kind: "error", message: errorText(lms, error) });
      } finally {
        setWorking(false);
      }
    },
    [lms],
  );

  const handleText = useCallback(
    async (text: string) => {
      const token = tokenFromText(text);
      if (!token || busy.current) return;
      busy.current = true;
      stop();
      await finish(async () => {
        const look = await rpc("classes.inspect", { token });
        if (look.state !== "fresh" || !("claim" in look)) {
          throw new RpcError(
            look.state === "expired"
              ? "expired"
              : look.state === "closed"
                ? "session_closed"
                : "invalid_code",
          );
        }
        return rpc("classes.checkIn", { claim: look.claim });
      });
      busy.current = false;
    },
    [finish, stop],
  );

  async function start() {
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      setCamera("blocked");
      return;
    }
    try {
      const media = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
      stream.current = media;
      const element = video.current;
      if (!element) return;
      element.srcObject = media;
      await element.play();
      setCamera("on");
      const native = (
        window as unknown as { BarcodeDetector?: new (options: { formats: string[] }) => Detector }
      ).BarcodeDetector;
      const detector = native ? new native({ formats: ["qr_code"] }) : null;
      const jsQR = detector ? null : (await import("jsqr")).default;
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d", { willReadFrequently: true });
      const tick = async () => {
        if (!stream.current || !element.videoWidth) {
          if (stream.current) window.setTimeout(tick, 250);
          return;
        }
        let found: string | null = null;
        if (detector) {
          found = (await detector.detect(element).catch(() => []))[0]?.rawValue ?? null;
        } else if (jsQR && context) {
          canvas.width = element.videoWidth;
          canvas.height = element.videoHeight;
          context.drawImage(element, 0, 0);
          const frame = context.getImageData(0, 0, canvas.width, canvas.height);
          found = jsQR(frame.data, frame.width, frame.height)?.data ?? null;
        }
        if (found && tokenFromText(found)) {
          void handleText(found);
          return;
        }
        window.setTimeout(tick, 220);
      };
      void tick();
    } catch {
      setCamera("blocked");
    }
  }

  if (outcome) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center py-10">
        <CheckinResult outcome={outcome} />
        {outcome.kind === "error" && (
          <Button variant="ghost" className="mt-2" onClick={() => setOutcome(null)}>
            {lms.actions.retry}
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <PageHeader title={lms.scan.title} subtitle={lms.scan.subtitle} />
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-[oklch(0.16_0.05_265)] shadow-xl">
        <video
          ref={video}
          playsInline
          muted
          className={`size-full object-cover ${camera === "on" ? "" : "hidden"}`}
        />
        {camera === "on" ? (
          <>
            <div className="pointer-events-none absolute inset-[14%] rounded-3xl border-2 border-white/70 shadow-[0_0_0_9999px_rgba(5,10,30,0.45)]" />
            <div className="animate-scan pointer-events-none absolute inset-x-[16%] h-0.5 bg-chart-2 shadow-[0_0_12px_2px] shadow-chart-2" />
          </>
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-4 p-6 text-center text-white">
            <span className="flex size-20 items-center justify-center rounded-3xl bg-white/10">
              <ScanLine className="size-10 text-chart-2" />
            </span>
            {camera === "blocked" && (
              <p className="max-w-xs text-sm text-white/80">{lms.scan.cameraBlocked}</p>
            )}
            <Button
              size="lg"
              className="rounded-xl bg-white text-[oklch(0.25_0.08_265)] hover:bg-white/90"
              onClick={() => void start()}
            >
              <Camera />
              {lms.scan.startCamera}
            </Button>
          </div>
        )}
        {working && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-white">
            <Loader2 className="size-8 animate-spin" />
          </div>
        )}
      </div>
      {camera === "on" && (
        <Button variant="outline" className="w-full" onClick={stop}>
          <CameraOff />
          {lms.scan.stopCamera}
        </Button>
      )}
      <Panel title={lms.scan.orCode}>
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            void finish(() => rpc("classes.checkIn", { code }));
          }}
        >
          <input
            value={code}
            onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder={lms.scan.codePlaceholder}
            className="h-12 min-w-0 flex-1 rounded-xl border border-input bg-background px-4 text-center font-mono text-2xl tracking-[0.4em]"
          />
          <Button
            type="submit"
            size="lg"
            className="h-12 rounded-xl"
            disabled={code.length !== 6 || working}
          >
            <KeyRound />
            {lms.scan.checkIn}
          </Button>
        </form>
      </Panel>
    </div>
  );
}
