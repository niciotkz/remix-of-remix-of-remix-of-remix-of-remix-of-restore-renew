import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// When a stroke or block starts, in seconds. Fixed decimals keep server and browser markup equal.
export const at = (seconds: number) => ({ "--at": `${seconds.toFixed(2)}s` }) as CSSProperties;

// False while the element is off screen or its tab is hidden, so loops stop costing frames.
export function useOnScreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let inView = true;
    const update = () => setOnScreen(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = Boolean(entry?.isIntersecting);
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return [ref, onScreen] as const;
}

const strokes = {
  strike: "M3 10 C70 4 130 14 205 8 S330 5 397 9",
  underline: "M3 9 C80 3 160 13 240 7 S350 4 397 8",
};

// A pen stroke across or under a word. It stretches to the word, so the viewBox is only a shape.
export function HandLine({
  kind,
  className,
  style,
  drawn,
}: {
  kind: keyof typeof strokes;
  className?: string;
  style?: CSSProperties;
  // Draws itself on the page's first load; left out for lines that are simply there.
  drawn?: boolean;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 16"
      preserveAspectRatio="none"
      fill="none"
      className={cn("pointer-events-none overflow-visible", className)}
    >
      <path
        className={drawn ? "land-stroke" : undefined}
        style={style}
        pathLength={1}
        d={strokes[kind]}
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const swapLayer =
  "[grid-area:1/1] transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:scale-100 motion-reduce:blur-[0px]";
const swapShown = "scale-100 opacity-100 blur-[0px]";
const swapHidden = "scale-[0.25] opacity-0 blur-[4px]";

// Two icons in one grid cell, cross-faded, for a state that changes only now and then.
export function IconSwap({
  on,
  whenOn,
  whenOff,
}: {
  on: boolean;
  whenOn: ReactNode;
  whenOff: ReactNode;
}) {
  return (
    <span className="grid place-items-center">
      <span className={cn(swapLayer, on ? swapShown : swapHidden)}>{whenOn}</span>
      <span className={cn(swapLayer, on ? swapHidden : swapShown)}>{whenOff}</span>
    </span>
  );
}

// Anything that keeps moving on its own needs a visible way to stop it.
export function PauseButton({
  paused,
  onToggle,
  className,
  iconSize = 16,
  children,
}: {
  paused: boolean;
  onToggle: () => void;
  className?: string;
  iconSize?: number;
  // Something drawn behind the icon, such as a countdown ring.
  children?: ReactNode;
}) {
  const { lms } = useI18n();
  const label = paused ? lms.landing.motion.play : lms.landing.motion.pause;
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onToggle}
      className={cn(
        "press relative flex size-9 shrink-0 items-center justify-center rounded-lg",
        className,
      )}
    >
      {children}
      <IconSwap
        on={paused}
        whenOn={
          <Play size={iconSize} strokeWidth={2} absoluteStrokeWidth className="translate-x-px" />
        }
        whenOff={<Pause size={iconSize} strokeWidth={2} absoluteStrokeWidth />}
      />
    </button>
  );
}
