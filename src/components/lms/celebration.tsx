import { useEffect, useRef, useState } from "react";

import { useI18n } from "@/lib/i18n";
import { onCelebrate } from "@/lms/client";
import { achievementIcons, type AchievementKey } from "@/lms/gamification";
import type { Award } from "@/lms/types";

function confetti(canvas: HTMLCanvasElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const context = canvas.getContext("2d");
  if (!context) return;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  context.scale(ratio, ratio);
  const colors = ["#2f5bff", "#22c3e6", "#8b5cf6", "#f5b83d", "#22c55e", "#ff5d8f"];
  const pieces = Array.from({ length: 140 }, () => ({
    x: window.innerWidth / 2 + (Math.random() - 0.5) * 200,
    y: window.innerHeight * 0.35,
    vx: (Math.random() - 0.5) * 14,
    vy: -Math.random() * 14 - 4,
    size: 5 + Math.random() * 6,
    spin: Math.random() * Math.PI,
    color: colors[Math.floor(Math.random() * colors.length)] ?? "#2f5bff",
  }));
  const started = performance.now();
  const frame = (time: number) => {
    const elapsed = time - started;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (const piece of pieces) {
      piece.vy += 0.35;
      piece.x += piece.vx;
      piece.y += piece.vy;
      piece.spin += 0.2;
      context.save();
      context.globalAlpha = Math.max(0, 1 - elapsed / 2600);
      context.translate(piece.x, piece.y);
      context.rotate(piece.spin);
      context.fillStyle = piece.color;
      context.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2);
      context.restore();
    }
    if (elapsed < 2600) requestAnimationFrame(frame);
    else context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  };
  requestAnimationFrame(frame);
}

// Shows "+XP", new achievements and level-ups wherever they were earned.
export function CelebrationLayer() {
  const { lms } = useI18n();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [award, setAward] = useState<Award | null>(null);

  useEffect(
    () =>
      onCelebrate((next) => {
        setAward(next);
        if (canvas.current && (next.achievements.length > 0 || next.levelUp))
          confetti(canvas.current);
      }),
    [],
  );

  // Confetti alone, for moments that are not an award: a full room on the projector.
  useEffect(() => {
    const burst = () => canvas.current && confetti(canvas.current);
    window.addEventListener("lms:confetti", burst);
    return () => window.removeEventListener("lms:confetti", burst);
  }, []);

  useEffect(() => {
    if (!award) return;
    const timer = window.setTimeout(
      () => setAward(null),
      award.levelUp || award.achievements.length ? 5200 : 2400,
    );
    return () => window.clearTimeout(timer);
  }, [award]);

  return (
    <>
      <canvas
        ref={canvas}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[90] h-full w-full"
      />
      {award && (
        <div
          role="status"
          className="fixed inset-x-0 top-20 z-[95] flex justify-center px-4 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-4"
        >
          <button
            type="button"
            onClick={() => setAward(null)}
            className="flex max-w-md items-center gap-4 rounded-2xl border border-primary/20 bg-card/95 px-5 py-4 text-left shadow-2xl shadow-primary/20 backdrop-blur"
          >
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-chart-5 text-2xl text-white shadow-lg">
              {award.levelUp
                ? "⭐"
                : award.achievements[0]
                  ? achievementIcons[award.achievements[0] as AchievementKey]
                  : "✨"}
            </span>
            <span className="min-w-0">
              {award.levelUp ? (
                <>
                  <span className="block font-display text-lg font-bold text-foreground">
                    {lms.celebrate.levelUp(award.levelUp)}
                  </span>
                  <span className="block text-sm text-muted-foreground">
                    {lms.levels[award.levelUp - 1]} · {lms.celebrate.levelUpText}
                  </span>
                </>
              ) : award.achievements.length > 0 ? (
                <>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-primary">
                    {lms.celebrate.achievement}
                  </span>
                  <span className="block font-display text-lg font-bold text-foreground">
                    {award.achievements
                      .map((key) => lms.achievements.items[key as AchievementKey]?.[0] ?? key)
                      .join(", ")}
                  </span>
                </>
              ) : (
                <span className="block font-display text-lg font-bold text-foreground">
                  {lms.celebrate.great}
                </span>
              )}
              {award.xp > 0 && (
                <span className="mt-0.5 block font-mono text-sm font-semibold text-primary">
                  {lms.celebrate.xp(award.xp)}
                </span>
              )}
            </span>
          </button>
        </div>
      )}
    </>
  );
}
