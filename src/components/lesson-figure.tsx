import { ArrowDown, ArrowRight, Check, Home, MapPin, School, X } from "lucide-react";
import { Fragment } from "react";

import type { Figure } from "@/content/types";
import { cn } from "@/lib/utils";

// An infographic for a theory block. Widths are rounded so the server and the browser
// write the same inline styles.
export function LessonFigure({ figure }: { figure: Figure }) {
  return (
    <figure className="mt-3 overflow-hidden rounded-2xl border border-primary/20 bg-card">
      <div className="bg-linear-to-br from-primary/10 via-card to-card px-4 pt-3 pb-4 sm:px-5">
        <figcaption className="text-xs font-semibold tracking-wide text-primary uppercase">
          {figure.title}
        </figcaption>
        <div className="mt-3">
          <Body figure={figure} />
        </div>
      </div>
      {figure.caption && (
        <p className="border-t border-border px-4 py-2 text-xs text-muted-foreground sm:px-5">
          {figure.caption}
        </p>
      )}
    </figure>
  );
}

const pct = (value: number, max: number) => `${Math.round((value / max) * 1000) / 10}%`;

function Body({ figure }: { figure: Figure }) {
  switch (figure.kind) {
    case "bars":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {figure.groups.map((group) => (
            <div key={group.label}>
              <p className="text-sm font-semibold text-foreground">{group.label}</p>
              <ul className="mt-2 space-y-2">
                {group.bars.map((bar) => (
                  <li key={bar.label}>
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span
                        className={
                          bar.accent ? "font-medium text-foreground" : "text-muted-foreground"
                        }
                      >
                        {bar.label}
                      </span>
                      <span
                        className={cn(
                          "font-display text-base font-bold tabular-nums",
                          bar.accent ? "text-primary" : "text-muted-foreground",
                        )}
                      >
                        {bar.value}%
                      </span>
                    </div>
                    <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-secondary">
                      <div
                        className={cn(
                          "h-full rounded-full",
                          bar.accent ? "bg-primary" : "bg-primary/35",
                        )}
                        style={{ width: pct(bar.value, 100) }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case "stages":
      return (
        <ol className="grid gap-2 sm:grid-cols-4">
          {figure.items.map((item, i) => {
            const current = i === figure.current;
            return (
              <li
                key={item.title}
                className={cn(
                  "relative rounded-xl border p-3",
                  current
                    ? "border-primary bg-primary text-primary-foreground shadow-md"
                    : "border-border bg-card",
                )}
              >
                <span
                  className={cn(
                    "font-display text-2xl font-bold",
                    current ? "text-primary-foreground/70" : "text-primary/30",
                  )}
                >
                  {i + 1}
                </span>
                <p className={cn("text-sm font-semibold", !current && "text-foreground")}>
                  {item.title}
                </p>
                <p
                  className={cn(
                    "mt-1 text-xs",
                    current ? "text-primary-foreground/85" : "text-muted-foreground",
                  )}
                >
                  {item.text}
                </p>
                {current && (
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-primary-foreground px-2 py-0.5 text-[11px] font-semibold text-primary">
                    <MapPin className="size-3" />
                    {figure.here}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      );

    case "route":
      return (
        <ol className="grid gap-2 sm:grid-cols-5">
          {figure.items.map((item, i) => (
            <li
              key={item.title}
              className="flex flex-col rounded-xl border border-border bg-card p-3"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                  {item.home ? <Home className="size-3" /> : <School className="size-3" />}
                  {item.tag}
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-foreground">{item.title}</p>
              <p className="mt-auto pt-2 text-xs text-primary">→ {item.result}</p>
            </li>
          ))}
        </ol>
      );

    case "formula":
      return (
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-stretch">
          {figure.parts.map((part, i) => (
            <div
              key={part.label}
              className="flex flex-col gap-1.5 sm:flex-1 sm:flex-row sm:items-center"
            >
              {i > 0 && (
                <>
                  <ArrowDown className="mx-auto size-4 text-primary/50 sm:hidden" />
                  <ArrowRight className="hidden size-4 shrink-0 text-primary/50 sm:block" />
                </>
              )}
              <div className="flex-1 rounded-xl border border-border bg-card p-2.5 sm:h-full">
                <p className="text-[11px] font-semibold tracking-wide text-primary uppercase">
                  {part.label}
                </p>
                <p className="mt-1 text-xs text-foreground">{part.value}</p>
              </div>
            </div>
          ))}
        </div>
      );

    case "scores":
      return (
        <div>
          <ul className="space-y-3">
            {figure.items.map((item) => (
              <li key={item.name}>
                <div className="flex items-baseline justify-between gap-2 text-sm">
                  <span className="font-medium text-foreground">{item.name}</span>
                  <span className="font-display font-bold tabular-nums text-foreground">
                    {item.score}
                    <span className="text-xs font-normal text-muted-foreground">/{figure.max}</span>
                  </span>
                </div>
                <div className="relative mt-1 h-3 rounded-full bg-secondary">
                  <div
                    className={cn(
                      "h-full rounded-full",
                      item.pass ? "bg-success" : "bg-primary/35",
                    )}
                    style={{ width: pct(item.score, figure.max) }}
                  />
                  <span
                    className="absolute -top-1 -bottom-1 w-0.5 rounded bg-foreground"
                    style={{ left: pct(figure.mark, figure.max) }}
                  />
                </div>
                <p
                  className={cn(
                    "mt-1 flex items-center gap-1 text-xs",
                    item.pass ? "font-medium text-success" : "text-muted-foreground",
                  )}
                >
                  {item.pass ? <Check className="size-3.5" /> : <X className="size-3.5" />}
                  {item.verdict}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <span className="h-3 w-0.5 rounded bg-foreground" />
            {figure.markLabel}
          </p>
        </div>
      );

    case "timeline": {
      const total = Math.max(...figure.items.map((item) => item.to));
      return (
        <div>
          <div className="flex gap-1">
            {figure.items.map((item, i) => (
              <div
                key={item.label}
                className={cn(
                  "min-w-0 rounded-lg px-1.5 py-2 text-center",
                  i % 2 ? "bg-primary/20 text-foreground" : "bg-primary text-primary-foreground",
                )}
                style={{ width: pct(item.to - item.from, total) }}
              >
                <p className="font-display text-sm font-bold tabular-nums">{item.to - item.from}</p>
                <p className="truncate text-[10px] opacity-80">{figure.unit}</p>
              </div>
            ))}
          </div>
          <ul className="mt-2 grid gap-x-3 gap-y-1 text-xs sm:grid-cols-5">
            {figure.items.map((item, i) => (
              <li key={item.label} className="flex gap-1.5">
                <span
                  className={cn(
                    "mt-1 size-2 shrink-0 rounded-sm",
                    i % 2 ? "bg-primary/20" : "bg-primary",
                  )}
                />
                <span>
                  <span className="tabular-nums text-muted-foreground">
                    {item.from}–{item.to}
                  </span>{" "}
                  <span className="font-medium text-foreground">{item.label}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      );
    }

    case "chain":
      return (
        <ol className="space-y-1">
          <li className="rounded-xl bg-secondary px-3 py-2 text-xs font-semibold text-secondary-foreground">
            {figure.start}
          </li>
          {figure.items.map((item, i) => {
            const last = i === figure.items.length - 1;
            return (
              <li key={item}>
                <ArrowDown className="mx-auto size-3.5 text-primary/50" />
                <div
                  className={cn(
                    "flex items-center gap-2 rounded-xl border px-3 py-2 text-xs",
                    last
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground",
                  )}
                  style={{ marginLeft: `${Math.min(i, 4) * 4}%` }}
                >
                  <span
                    className={cn(
                      "flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                      last ? "bg-primary-foreground text-primary" : "bg-primary/15 text-primary",
                    )}
                  >
                    {i + 1}
                  </span>
                  <span>{item}</span>
                  {last && (
                    <span className="ml-auto shrink-0 rounded-full bg-primary-foreground px-2 py-0.5 text-[10px] font-semibold text-primary">
                      {figure.end}
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      );

    case "contrast":
      return (
        <div className="grid gap-2 sm:grid-cols-2">
          {[
            { head: figure.bad, items: figure.rows.map((row) => row[0]), good: false },
            { head: figure.good, items: figure.rows.map((row) => row[1]), good: true },
          ].map((col) => (
            <div
              key={col.head}
              className={cn(
                "rounded-xl border p-3",
                col.good ? "border-primary/40 bg-card" : "border-dashed border-border bg-card/60",
              )}
            >
              <p
                className={cn(
                  "flex items-center gap-1.5 text-sm font-semibold",
                  col.good ? "text-primary" : "text-muted-foreground",
                )}
              >
                {col.good ? <Check className="size-4" /> : <X className="size-4" />}
                {col.head}
              </p>
              <ul className="mt-2 space-y-1.5">
                {col.items.map((item) => (
                  <li
                    key={item}
                    className={cn(
                      "text-xs",
                      col.good
                        ? "text-foreground"
                        : "text-muted-foreground line-through decoration-muted-foreground/40",
                    )}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case "outcomes":
      return (
        <div className="grid gap-2 sm:grid-cols-3">
          {figure.items.map((item) => (
            <div
              key={item.title}
              className={cn(
                "rounded-xl border p-3",
                item.tone === "go" && "border-success/50 bg-success/10",
                item.tone === "change" && "border-primary/40 bg-primary/10",
                item.tone === "stop" && "border-border bg-secondary",
              )}
            >
              <p
                className={cn(
                  "font-display text-sm font-bold",
                  item.tone === "go" && "text-success",
                  item.tone === "change" && "text-primary",
                  item.tone === "stop" && "text-foreground",
                )}
              >
                {item.title}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      );

    case "equation":
      return (
        <div className="flex flex-wrap items-center gap-2">
          {figure.items.map((item, i) => (
            <Fragment key={item.label}>
              {i > 0 && (
                <span className="font-display text-xl font-bold text-primary/60">
                  {figure.ops[i - 1]}
                </span>
              )}
              <div
                className={cn(
                  "rounded-xl border px-3 py-2",
                  i === figure.items.length - 1
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card",
                )}
              >
                <p className="font-display text-lg font-bold tabular-nums">{item.value}</p>
                <p
                  className={cn(
                    "text-[11px]",
                    i === figure.items.length - 1
                      ? "text-primary-foreground/85"
                      : "text-muted-foreground",
                  )}
                >
                  {item.label}
                </p>
              </div>
            </Fragment>
          ))}
        </div>
      );

    case "cards":
      return (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {figure.items.map((item, i) => (
            <div
              key={item.title}
              className="flex flex-col rounded-xl border border-border bg-card p-3"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                {i + 1}
              </span>
              <p className="mt-2 text-sm font-semibold text-foreground">{item.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{item.text}</p>
              <p className="mt-auto pt-2 text-xs text-primary">→ {item.note}</p>
            </div>
          ))}
        </div>
      );

    case "funnel": {
      const top = figure.items[0]?.value || 1;
      return (
        <ol className="space-y-1.5">
          {figure.items.map((item, i) => (
            <li key={item.label} className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-9 shrink-0 items-center justify-end rounded-lg px-2.5 font-display text-base font-bold tabular-nums",
                  i === figure.items.length - 1
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary/20 text-foreground",
                )}
                style={{ width: `max(3rem, calc(${pct(item.value, top)} * 0.6))` }}
              >
                {item.value}
              </div>
              <span className="text-xs text-muted-foreground">{item.label}</span>
            </li>
          ))}
        </ol>
      );
    }

    case "matrix":
      return (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-separate border-spacing-1 text-xs">
            <thead>
              <tr>
                {figure.head.map((cell, i) => (
                  <th
                    key={cell}
                    className={cn(
                      "px-1 pb-1 font-semibold text-muted-foreground",
                      i ? "text-center" : "text-left",
                    )}
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {figure.rows.map((row) => (
                <tr key={row.name}>
                  <td className="pr-2 font-medium text-foreground">{row.name}</td>
                  {row.cells.map((mark, j) => (
                    <td
                      key={j}
                      className={cn(
                        "h-8 rounded-md text-center font-display text-sm font-bold",
                        mark === "+" && "bg-success/20 text-success",
                        mark === "±" && "bg-primary/15 text-primary",
                        mark === "−" && "border border-border bg-background text-muted-foreground",
                        mark === "?" && "border border-dashed border-border text-muted-foreground",
                      )}
                    >
                      {mark}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-xs text-muted-foreground">{figure.legend}</p>
        </div>
      );

    case "stats":
      return (
        <dl
          className={cn("grid gap-2 sm:grid-cols-2", figure.items.length > 2 && "lg:grid-cols-3")}
        >
          {figure.items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col rounded-xl border border-border bg-card p-3"
            >
              {/* Long values ("≈ 440 млн $") get a smaller size so they stay on one line. */}
              <dt
                className={cn(
                  "font-display leading-none font-extrabold tracking-tight text-primary tabular-nums",
                  item.value.length > 8 ? "text-2xl" : "text-3xl",
                )}
              >
                {item.value}
              </dt>
              <dd className="mt-1.5 text-sm text-foreground">{item.label}</dd>
              <dd className="mt-auto pt-1.5 text-xs text-muted-foreground">{item.source}</dd>
            </div>
          ))}
        </dl>
      );

    case "venn": {
      const spots = [
        { cx: 112, cy: 88, tx: 82, ty: 62 },
        { cx: 188, cy: 88, tx: 218, ty: 62 },
        { cx: 150, cy: 150, tx: 150, ty: 196 },
      ];
      return (
        <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,300px)_1fr]">
          <svg
            viewBox="0 0 300 230"
            className="mx-auto w-full max-w-[300px]"
            role="img"
            aria-label={figure.center}
          >
            {spots.map((spot, i) => (
              <circle
                key={i}
                cx={spot.cx}
                cy={spot.cy}
                r="72"
                className="fill-primary/15 stroke-primary/50"
                strokeWidth="1.5"
              />
            ))}
            {figure.items.map((item, i) => (
              <text
                key={item.title}
                x={spots[i]?.tx}
                y={spots[i]?.ty}
                textAnchor="middle"
                className="fill-foreground text-[11px] font-semibold"
              >
                {item.title}
              </text>
            ))}
            <circle cx="150" cy="110" r="30" className="fill-primary" />
            <text textAnchor="middle" className="fill-primary-foreground text-[10px] font-bold">
              {figure.center.split(" ").map((word, i, words) => (
                <tspan key={i} x="150" y={114 + (i - (words.length - 1) / 2) * 12}>
                  {word}
                </tspan>
              ))}
            </text>
          </svg>
          <ol className="space-y-2">
            {figure.items.map((item, i) => (
              <li key={item.title} className="flex gap-2 text-xs">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">
                  {i + 1}
                </span>
                <span>
                  <span className="font-semibold text-foreground">{item.title}.</span>{" "}
                  <span className="text-muted-foreground">{item.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      );
    }
  }
}
