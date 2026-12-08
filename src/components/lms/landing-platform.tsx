import { Check, Flame, Star } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";

import { QrCode } from "@/components/lms/qr";
import { useI18n } from "@/lib/i18n";
import { candidatesFromShares, distribution } from "@/lib/llm-sim";
import { cn } from "@/lib/utils";

function Tile({
  feature,
  className,
  wide,
  children,
}: {
  feature: readonly string[];
  className?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <article
      className={cn(
        "surface flex flex-col gap-6 rounded-2xl bg-card p-6 sm:p-7",
        wide && "lg:flex-row lg:items-center lg:gap-14",
        className,
      )}
    >
      <div className={cn(wide && "lg:w-[21rem] lg:shrink-0")}>
        <h3 className="type-heading text-foreground">{feature[0]}</h3>
        <p className="type-body mt-1.5 max-w-[60ch] text-muted-foreground">{feature[1]}</p>
      </div>
      <div className={cn("mt-auto min-w-0", wide && "lg:mt-0 lg:flex-1")}>{children}</div>
    </article>
  );
}

// The real softmax from the lesson 4 simulator, small enough to play with on the landing page.
function TemperatureToy() {
  const { t, content } = useI18n();
  const [temperature, setTemperature] = useState(1);
  const idle = content.llmSim.idle;
  const candidates = useMemo(() => candidatesFromShares(idle.next), [idle]);
  const shares = distribution(candidates, temperature);
  return (
    <div>
      <p className="text-sm font-medium text-foreground">{idle.context}</p>
      <ul className="mt-4 space-y-2.5">
        {candidates.slice(0, 4).map((candidate, i) => {
          const share = shares[i] ?? 0;
          return (
            <li
              key={candidate.token}
              className="grid grid-cols-[4.25rem_minmax(0,1fr)_2.75rem] items-center gap-3 text-sm"
            >
              <span className="truncate font-medium text-foreground">{candidate.token.trim()}</span>
              <span className="h-2 overflow-hidden rounded-full bg-secondary">
                <span
                  className="block h-full origin-left bg-primary transition-transform duration-100 ease-out"
                  style={{ transform: `scaleX(${share.toFixed(3)})` }}
                />
              </span>
              <span className="text-end tabular-nums text-muted-foreground">
                {Math.round(share * 100)}%
              </span>
            </li>
          );
        })}
      </ul>
      <label className="mt-6 flex items-center gap-3 text-sm">
        <span className="shrink-0 font-medium text-foreground">
          {t.simulator.hood.probabilities.temperature}
        </span>
        <input
          type="range"
          min={0.2}
          max={2}
          step={0.1}
          value={temperature}
          onChange={(event) => setTemperature(Number(event.target.value))}
          className="h-6 min-w-0 flex-1 cursor-pointer accent-[var(--primary)]"
        />
        <span className="w-8 shrink-0 text-end font-semibold tabular-nums text-primary">
          {temperature.toFixed(1).replace(".", t.simulator.hood.decimalMark)}
        </span>
      </label>
    </div>
  );
}

function GradingPreview() {
  const { t, content } = useI18n();
  const rows = content.grading.slice(0, 4);
  const handedIn = 3;
  const earned = rows.slice(0, handedIn).reduce((sum, row) => sum + row[1], 0);
  return (
    <div>
      <ul className="space-y-2.5">
        {rows.map(([item, points], i) => (
          <li key={item} className="flex items-start gap-2.5 text-sm">
            {i < handedIn ? (
              <Check
                size={16}
                strokeWidth={2}
                absoluteStrokeWidth
                className="mt-0.5 shrink-0 text-approved"
              />
            ) : (
              <span className="mt-[3px] size-3.5 shrink-0 rounded-full border border-muted-foreground/50" />
            )}
            <span
              className={cn(
                "min-w-0 flex-1 text-pretty",
                i < handedIn ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {item}
            </span>
            <span className="shrink-0 tabular-nums text-muted-foreground">
              {t.home.points(points)}
            </span>
          </li>
        ))}
      </ul>
      <p className="type-hand mt-2 text-end text-pen">
        <span className="tabular-nums">{earned}</span>/100
      </p>
    </div>
  );
}

function RouteFork() {
  const { content } = useI18n();
  const ends = [13, 39, 65, 91];
  return (
    <div className="flex items-center gap-2">
      <svg
        aria-hidden
        viewBox="0 0 90 104"
        fill="none"
        className="h-[6.5rem] w-[5.6rem] shrink-0 text-primary"
      >
        {ends.map((end) => (
          <path
            key={end}
            d={`M2 52 H24 C52 52 44 ${end} 79 ${end}`}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}
        {ends.map((end) => (
          <circle key={end} cx="83" cy={end} r="3.5" fill="currentColor" />
        ))}
      </svg>
      <ul className="min-w-0 text-sm font-medium text-foreground">
        {content.tracks.map((track) => (
          <li
            key={track.id}
            className="h-[1.625rem] truncate leading-[1.625rem]"
            title={track.title}
          >
            {track.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

function QrPreview() {
  return (
    <div className="flex items-center gap-4">
      <div className="surface w-28 shrink-0 overflow-hidden rounded-lg">
        <QrCode value="Proto AI · attendance" label="QR" className="w-full" />
      </div>
      <svg
        aria-hidden
        viewBox="0 0 64 64"
        fill="none"
        className="size-16 shrink-0 -rotate-90 text-primary"
      >
        <circle cx="32" cy="32" r="27" stroke="var(--secondary)" strokeWidth="6" />
        <circle
          cx="32"
          cy="32"
          r="27"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="0.72 1"
        />
        <text
          x="32"
          y="32"
          dy="0.36em"
          textAnchor="middle"
          transform="rotate(90 32 32)"
          fill="currentColor"
          stroke="none"
          className="font-display text-[20px] font-bold"
        >
          20
        </text>
      </svg>
    </div>
  );
}

const activity = "0123102132013120133203120233";
const shades = ["bg-secondary", "bg-primary/25", "bg-primary/55", "bg-primary"];

function StreakPreview() {
  const { lms } = useI18n();
  return (
    <div className="flex items-center gap-5">
      <div aria-hidden className="grid w-36 shrink-0 grid-cols-7 gap-1">
        {[...activity].map((level, i) => (
          <span key={i} className={cn("aspect-square rounded-[3px]", shades[Number(level)])} />
        ))}
      </div>
      <div className="min-w-0 space-y-1.5 text-sm text-foreground">
        <p className="flex items-center gap-1.5 font-semibold">
          <Flame size={16} strokeWidth={2} absoluteStrokeWidth className="shrink-0 text-primary" />
          {lms.dashboard.streakDays(7)}
        </p>
        <p className="flex items-start gap-1.5 text-muted-foreground">
          <Star
            size={16}
            strokeWidth={1.5}
            absoluteStrokeWidth
            className="mt-0.5 shrink-0 text-primary"
          />
          <span>
            {lms.level(5)} · {lms.levels[4]}
          </span>
        </p>
        <p className="font-semibold tabular-nums text-primary">+15 XP</p>
      </div>
    </div>
  );
}

// Made-up initials and marks, in the shape of the real gradebook.
const students = [
  { name: "А. Б.", first: 88, second: 91, attended: "14/15" },
  { name: "Д. К.", first: 76, second: 82, attended: "13/15" },
  { name: "М. С.", first: 94, second: 90, attended: "15/15" },
  { name: "Т. Н.", first: 41, second: null, attended: "8/15", risk: true },
];

function GradebookPreview() {
  const { lms } = useI18n();
  const cell = "px-2 py-2 text-end tabular-nums";
  const head = "px-2 pb-2 text-end font-medium";
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-border text-[0.8125rem] text-muted-foreground">
          <th scope="col" />
          <th scope="col" className={head}>
            {lms.campus.periods.rk1}
          </th>
          <th scope="col" className={head}>
            {lms.campus.periods.rk2}
          </th>
          <th scope="col" className={head}>
            {lms.teach.group.attended}
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {students.map((student) => (
          <tr key={student.name} className={student.risk ? "text-correction" : "text-foreground"}>
            <th scope="row" className="py-2 pe-2 text-start font-medium">
              {student.name}
              {student.risk && (
                <span className="ms-3 font-hand text-xl font-bold leading-tight">
                  {lms.teach.overview.risk}
                </span>
              )}
            </th>
            <td className={cell}>{student.first}</td>
            <td className={cell}>{student.second ?? "—"}</td>
            <td className={cell}>{student.attended}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function PlatformGrid() {
  const { lms } = useI18n();
  const f = lms.landing.features;
  return (
    <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
      <Tile feature={f.simulator} className="md:col-span-6 lg:col-span-6">
        <TemperatureToy />
      </Tile>
      <Tile feature={f.assignments} className="md:col-span-6 lg:col-span-6">
        <GradingPreview />
      </Tile>
      <Tile feature={f.tracks} className="md:col-span-3 lg:col-span-4">
        <RouteFork />
      </Tile>
      <Tile feature={f.qr} className="md:col-span-3 lg:col-span-3">
        <QrPreview />
      </Tile>
      <Tile feature={f.progress} className="md:col-span-6 lg:col-span-5">
        <StreakPreview />
      </Tile>
      <Tile feature={f.faculty} wide className="md:col-span-6 lg:col-span-12">
        <GradebookPreview />
      </Tile>
    </div>
  );
}
