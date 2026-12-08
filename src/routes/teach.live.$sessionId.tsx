import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, Maximize2, Minimize2, Play, ShieldAlert, Square, Wifi } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { QrCode } from "@/components/lms/qr";
import { Avatar } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAction } from "@/lms/client";
import { formatTime } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc, type RpcOutput } from "@/lms/rpc";

export const Route = createFileRoute("/teach/live/$sessionId")({
  staticData: { chrome: "bare" },
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href, ["faculty", "admin"]);
  },
  loader: ({ params }) => rpc("classes.live", { id: params.sessionId }),
  head: () => ({ meta: [{ title: "QR · Proto AI" }] }),
  component: LivePage,
});

type Live = RpcOutput<"classes.live">;

function Countdown({ live, fetchedAt }: { live: Live; fetchedAt: number }) {
  const { lms } = useI18n();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, []);
  const left = Math.max(0, (live.rotatesInMs ?? 0) - (now - fetchedAt));
  const share = left / (live.rotateSec * 1000);
  const radius = 15;
  const length = 2 * Math.PI * radius;
  return (
    <span className="flex items-center gap-2 text-sm text-white/70">
      <svg viewBox="0 0 36 36" className="size-7 -rotate-90">
        <circle
          cx="18"
          cy="18"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,.15)"
          strokeWidth="4"
        />
        <circle
          cx="18"
          cy="18"
          r={radius}
          fill="none"
          stroke="#7fe7ff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={length}
          strokeDashoffset={length * (1 - share)}
        />
      </svg>
      {lms.teach.live.rotates(Math.ceil(left / 1000))}
    </span>
  );
}

function LivePage() {
  const { sessionId } = Route.useParams();
  const initial = Route.useLoaderData();
  const { lms, content, t } = useI18n();
  const router = useRouter();
  const run = useAction();
  const [live, setLive] = useState<Live>(initial);
  const [fetchedAt, setFetchedAt] = useState(() => Date.now());
  const [full, setFull] = useState(false);
  const seen = useRef(
    new Set(
      initial.roster
        .filter((item) => item.status === "present" || item.status === "late")
        .map((item) => item.id),
    ),
  );
  const cheered = useRef(false);
  const tl = lms.teach.live;

  const refresh = async () => {
    const next = await rpc("classes.live", { id: sessionId }).catch(() => null);
    if (!next) return;
    setLive(next);
    setFetchedAt(Date.now());
  };

  useEffect(() => {
    if (live.session.status !== "open") return;
    const timer = window.setInterval(() => void refresh(), 2000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live.session.status, sessionId]);

  // The token runs out between polls at the very edge: fetch right when it rotates.
  useEffect(() => {
    if (live.session.status !== "open" || live.rotatesInMs === null) return;
    const timer = window.setTimeout(
      () => void refresh(),
      Math.max(200, live.rotatesInMs - (Date.now() - fetchedAt) + 150),
    );
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live.token]);

  useEffect(() => {
    const onChange = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const checked = live.roster.filter((item) => item.status === "present" || item.status === "late");
  const total = live.roster.length;
  useEffect(() => {
    if (
      !cheered.current &&
      total > 0 &&
      checked.length === total &&
      live.session.status === "open"
    ) {
      cheered.current = true;
      window.dispatchEvent(new Event("lms:confetti"));
    }
    for (const item of checked) seen.current.add(item.id);
  }, [checked, total, live.session.status]);

  const lesson = content.allLessons.find((item) => item.id === live.session.lessonId);
  const local =
    typeof window !== "undefined" && ["localhost", "127.0.0.1"].includes(window.location.hostname);
  const base =
    local && live.lanOrigin
      ? live.lanOrigin
      : typeof window !== "undefined"
        ? window.location.origin
        : live.origin;
  const url = live.token ? `${base}/a/${live.token}` : null;

  async function act(kind: "open" | "close") {
    const done = await run(() =>
      rpc(kind === "open" ? "classes.open" : "classes.close", { id: sessionId }),
    );
    if (done) {
      cheered.current = false;
      await refresh();
      await router.invalidate();
    }
  }

  return (
    <div className="bg-mesh relative min-h-screen overflow-hidden text-white">
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="relative flex min-h-screen flex-col p-4 sm:p-8">
        <header className="flex flex-wrap items-center gap-3">
          <Link
            to="/teach/groups/$groupId"
            params={{ groupId: live.session.groupId }}
            className="flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-sm hover:bg-white/15"
          >
            <ArrowLeft className="size-4" />
            {tl.back}
          </Link>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm text-white/60">
              {live.session.groupName} · {formatTime(live.session.startsAt)}
            </p>
            <h1 className="truncate font-display text-xl font-bold sm:text-2xl">
              {lesson ? t.lesson.numbered(lesson.num, lesson.title) : (live.session.topic ?? "")}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {live.session.status === "open" ? (
              <Button
                onClick={() => void act("close")}
                className="bg-white text-[oklch(0.25_0.08_265)] hover:bg-white/90"
              >
                <Square className="fill-current" />
                {tl.close}
              </Button>
            ) : (
              <Button
                onClick={() => void act("open")}
                className="bg-success text-white hover:bg-success/90"
              >
                <Play className="fill-current" />
                {live.session.status === "closed" ? tl.reopen : tl.start}
              </Button>
            )}
            <Button
              variant="ghost"
              className="text-white hover:bg-white/10 hover:text-white"
              onClick={() =>
                document.fullscreenElement
                  ? void document.exitFullscreen()
                  : void document.documentElement.requestFullscreen()
              }
            >
              {full ? <Minimize2 /> : <Maximize2 />}
              <span className="hidden sm:inline">{full ? tl.exitFullscreen : tl.fullscreen}</span>
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 flex-1 items-center gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="flex flex-col items-center">
            {live.session.status === "open" && url ? (
              <>
                <div className="relative rounded-[2rem] bg-white p-5 shadow-[0_0_80px_-10px] shadow-chart-2/60 sm:p-7">
                  <QrCode
                    key={live.token}
                    value={url}
                    label={tl.scan}
                    className="animate-pop size-[min(70vw,26rem)]"
                  />
                </div>
                <p className="mt-6 font-display text-2xl font-bold">{tl.scan}</p>
                <p className="mt-1 text-white/60">{tl.orCode}</p>
                <p className="mt-3 rounded-2xl bg-white/10 px-6 py-2 font-mono text-5xl font-bold tracking-[0.3em]">
                  {live.code}
                </p>
                <div className="mt-4">
                  <Countdown live={live} fetchedAt={fetchedAt} />
                </div>
                {local && live.lanOrigin && (
                  <p className="mt-4 flex max-w-md items-start gap-2 text-center text-xs text-white/50">
                    <Wifi className="mt-0.5 size-3.5 shrink-0" />
                    {tl.lanHint(live.lanOrigin)}
                  </p>
                )}
              </>
            ) : (
              <div className="max-w-md text-center">
                <p className="font-display text-3xl font-bold">
                  {live.session.status === "closed" ? tl.closed : tl.title}
                </p>
              </div>
            )}
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
            <p className="text-sm uppercase tracking-wider text-white/60">{tl.checkedIn}</p>
            <p className="mt-1 font-display text-6xl font-extrabold">
              {checked.length}
              <span className="text-3xl text-white/40"> / {total}</span>
            </p>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-chart-2 via-primary to-success transition-all duration-700"
                style={{ width: `${total ? (checked.length / total) * 100 : 0}%` }}
              />
            </div>
            {total > 0 && checked.length === total && (
              <p className="animate-pop mt-4 text-center font-display text-2xl font-bold text-success">
                🎉 {tl.everyone}
              </p>
            )}
            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {live.roster.map((item) => {
                const here = item.status === "present" || item.status === "late";
                return (
                  <div
                    key={item.id}
                    className={cn(
                      "flex items-center gap-2 rounded-2xl px-2.5 py-2 transition-all duration-500",
                      here ? "animate-pop bg-white/15" : "opacity-40",
                    )}
                  >
                    <Avatar
                      name={item.name}
                      hue={item.hue}
                      size={32}
                      className={here ? "ring-2 ring-success" : "grayscale"}
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">{item.name}</span>
                      {here && (
                        <span
                          className={cn(
                            "block text-[11px]",
                            item.status === "late" ? "text-chart-4" : "text-success",
                          )}
                        >
                          {item.markedAt ? formatTime(item.markedAt) : ""}
                          {item.status === "late" ? ` · ${tl.late}` : ""}
                        </span>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
            {checked.length === 0 && live.session.status === "open" && (
              <p className="mt-6 text-center text-white/50">{tl.waiting}</p>
            )}
            {live.flags.length > 0 && (
              <div className="mt-6 rounded-2xl border border-destructive/40 bg-destructive/15 p-4">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <ShieldAlert className="size-4" />
                  {tl.flags}
                </p>
                <ul className="mt-2 space-y-1 text-sm text-white/80">
                  {live.flags.map((flag, i) => (
                    <li key={i}>
                      {formatTime(flag.at)} · {flag.name} {tl.flagDevice}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
