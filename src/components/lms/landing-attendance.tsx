import { useState } from "react";

import { PauseButton, useOnScreen } from "@/components/lms/landing-parts";
import { QrCode } from "@/components/lms/qr";
import { useI18n } from "@/lib/i18n";

const codes = ["482 913", "120 557", "906 341", "735 208"];

// The projector and the student's phone. The ring is the real lifetime of a code: when it runs
// out a new QR and a new digit code replace the old ones, and the phone ticks the student off.
export function AttendanceScene() {
  const { t, lms, content } = useI18n();
  const [tick, setTick] = useState(0);
  const [held, setHeld] = useState(false);
  const [root, onScreen] = useOnScreen<HTMLDivElement>();

  return (
    <div
      ref={root}
      data-paused={onScreen && !held ? undefined : ""}
      className="land-live relative mx-auto w-full max-w-[29rem] pb-14 pr-[22%]"
    >
      {/* Radii nest: 12px QR tile + 12px padding + 1px edge. */}
      <div className="rounded-[25px] border border-transparent bg-white/[0.06] p-3 shadow-[0_0_0_1px_oklch(1_0_0/0.12)]">
        <div className="overflow-hidden rounded-[12px]">
          <QrCode value={`Proto AI · attendance · ${tick}`} label="QR" className="w-full" />
        </div>
        <div className="mt-3 flex items-center gap-3 px-1">
          {/* The countdown ring is also the control that stops it, so it stays clear of the phone. */}
          <PauseButton
            paused={held}
            onToggle={() => setHeld((value) => !value)}
            iconSize={14}
            className="rounded-full text-white hover:bg-white/10"
          >
            <svg
              aria-hidden
              viewBox="0 0 36 36"
              fill="none"
              className="absolute inset-0 size-full -rotate-90"
            >
              <circle cx="18" cy="18" r="15" stroke="oklch(1 0 0 / 0.14)" strokeWidth="4" />
              <circle
                className="ring-down"
                cx="18"
                cy="18"
                r="15"
                stroke="var(--band-accent)"
                strokeWidth="4"
                strokeLinecap="round"
                pathLength={1}
                onAnimationIteration={() => setTick((value) => value + 1)}
              />
            </svg>
          </PauseButton>
          <p className="min-w-0 whitespace-nowrap font-display text-xl font-bold tabular-nums tracking-[0.1em] text-white sm:text-2xl">
            {codes[tick % codes.length]}
          </p>
        </div>
      </div>

      {/* Radii nest: 22px screen + 6px bezel. */}
      <div className="absolute bottom-0 right-0 w-[44%] rounded-[28px] bg-band p-1.5 shadow-[0_0_0_1px_oklch(1_0_0/0.14),0_24px_48px_-16px_oklch(0_0_0/0.7)]">
        <div className="flex aspect-[9/17] flex-col items-center justify-center rounded-[22px] bg-white px-3 text-center text-band">
          <span className="flex size-14 items-center justify-center rounded-full bg-[var(--cover-1)] sm:size-16">
            <svg
              key={tick}
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              className="size-8 sm:size-9"
            >
              <path
                className="phone-tick"
                pathLength={1}
                d="M5 12.5 L10 17.5 L19 7"
                stroke="#fff"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <p className="mt-3 text-balance font-display text-sm font-extrabold leading-tight sm:text-base">
            {lms.scan.success}
          </p>
          <p className="mt-1.5 line-clamp-3 text-xs leading-snug">
            {t.lesson.numbered(4, content.allLessons[3]?.title ?? "")}
          </p>
          <p className="mt-2 text-sm font-bold tabular-nums text-cover-1">+15 XP</p>
        </div>
      </div>
    </div>
  );
}
