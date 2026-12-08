// A small Markdown renderer for course materials, syllabi and assistant answers. It builds React
// elements directly (no innerHTML), so text from teachers, students or a model cannot inject markup.
import { Fragment, type ReactNode } from "react";

import { cn } from "@/lib/utils";

function inline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern =
    /(`[^`]+`)|(\*\*[^*]+\*\*)|(\[[^\]]+\]\((https?:\/\/[^)\s]+)\))|(_[^_\s][^_]*_)|(\*[^*\s][^*]*\*)/g;
  let last = 0;
  let index = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    const token = match[0];
    const key = `${keyPrefix}-${index++}`;
    if (match[1]) {
      nodes.push(
        <code
          key={key}
          className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em] text-foreground"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (match[2]) {
      nodes.push(
        <strong key={key} className="font-semibold text-foreground">
          {inline(token.slice(2, -2), key)}
        </strong>,
      );
    } else if (match[3]) {
      const label = token.slice(1, token.indexOf("]("));
      nodes.push(
        <a
          key={key}
          href={match[4]}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-primary underline-offset-2 hover:underline"
        >
          {label}
        </a>,
      );
    } else {
      nodes.push(<em key={key}>{inline(token.slice(1, -1), key)}</em>);
    }
    last = start + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());

export function Markdown({ text, className }: { text: string; className?: string }) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;
  while (i < lines.length) {
    const line = lines[i] ?? "";
    const trimmed = line.trim();
    if (!trimmed) {
      i++;
      continue;
    }
    if (trimmed.startsWith("```")) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !(lines[i] ?? "").trim().startsWith("```"))
        body.push(lines[i++] ?? "");
      i++;
      blocks.push(
        <pre
          key={key++}
          className="overflow-x-auto rounded-xl bg-[oklch(0.2_0.04_265)] p-4 font-mono text-[13px] leading-relaxed text-white/90"
        >
          <code>{body.join("\n")}</code>
        </pre>,
      );
      continue;
    }
    const heading = /^(#{1,4})\s+(.*)$/.exec(trimmed);
    if (heading) {
      const level = heading[1]?.length ?? 1;
      const content = inline(heading[2] ?? "", `h${key}`);
      const classes = [
        "font-display text-2xl font-bold tracking-tight text-foreground",
        "mt-2 font-display text-xl font-semibold text-foreground",
        "font-display text-lg font-semibold text-foreground",
        "font-semibold text-foreground",
      ];
      const Tag = (["h2", "h3", "h4", "h5"] as const)[level - 1] ?? "h5";
      blocks.push(
        <Tag key={key++} className={classes[level - 1]}>
          {content}
        </Tag>,
      );
      i++;
      continue;
    }
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      blocks.push(<hr key={key++} className="border-border" />);
      i++;
      continue;
    }
    if (trimmed.startsWith("|") && /^\|?\s*:?-{2,}/.test((lines[i + 1] ?? "").trim())) {
      const head = cells(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && (lines[i] ?? "").trim().startsWith("|"))
        rows.push(cells(lines[i++] ?? ""));
      blocks.push(
        <div key={key++} className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-left">
              <tr>
                {head.map((cell, index) => (
                  <th key={index} className="px-3 py-2 font-medium text-foreground">
                    {inline(cell, `th${key}-${index}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-t border-border/70">
                  {row.map((cell, index) => (
                    <td key={index} className="px-3 py-2 align-top text-foreground/90">
                      {inline(cell, `td${key}-${rowIndex}-${index}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }
    if (trimmed.startsWith(">")) {
      const quote: string[] = [];
      while (i < lines.length && (lines[i] ?? "").trim().startsWith(">"))
        quote.push((lines[i++] ?? "").trim().replace(/^>\s?/, ""));
      blocks.push(
        <blockquote
          key={key++}
          className="border-l-4 border-primary/40 bg-secondary/40 px-4 py-2 text-foreground/85"
        >
          {quote.map((part, index) => (
            <p key={index}>{inline(part, `q${key}-${index}`)}</p>
          ))}
        </blockquote>,
      );
      continue;
    }
    const bullet = /^[-*]\s+/;
    const numbered = /^\d+[.)]\s+/;
    if (bullet.test(trimmed) || numbered.test(trimmed)) {
      const ordered = numbered.test(trimmed);
      const items: string[] = [];
      while (i < lines.length) {
        const current = (lines[i] ?? "").trim();
        if (!(ordered ? numbered : bullet).test(current)) break;
        items.push(current.replace(ordered ? numbered : bullet, ""));
        i++;
      }
      const List = ordered ? "ol" : "ul";
      blocks.push(
        <List
          key={key++}
          className={cn(
            "space-y-1 pl-5 text-foreground/90",
            ordered ? "list-decimal" : "list-disc",
          )}
        >
          {items.map((item, index) => (
            <li key={index}>{inline(item, `li${key}-${index}`)}</li>
          ))}
        </List>,
      );
      continue;
    }
    const paragraph: string[] = [];
    while (i < lines.length) {
      const current = (lines[i] ?? "").trim();
      if (!current) break;
      // The first line always belongs to the paragraph, so a stray "|" can never stall the loop.
      if (paragraph.length > 0 && /^(#{1,4}\s|```|>|[-*]\s|\d+[.)]\s|\|)/.test(current)) break;
      paragraph.push(current);
      i++;
    }
    blocks.push(
      <p key={key++} className="leading-relaxed text-foreground/90">
        {paragraph.map((part, index) => (
          <Fragment key={index}>
            {index > 0 && <br />}
            {inline(part, `p${key}-${index}`)}
          </Fragment>
        ))}
      </p>,
    );
  }
  return <div className={cn("space-y-3 text-[15px]", className)}>{blocks}</div>;
}
