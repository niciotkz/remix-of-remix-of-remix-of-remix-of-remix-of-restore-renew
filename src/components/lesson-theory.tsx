import { Lightbulb, Target } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { LessonFigure } from "@/components/lesson-figure";
import type { TheoryBlock } from "@/content/types";
import { useI18n } from "@/lib/i18n";

// One block of a lesson's theory: text, list, table, rule and example under its heading.
export function TheoryBlockView({
  block,
  heading = true,
}: {
  block: TheoryBlock;
  // False when the page already shows this heading as its own title.
  heading?: boolean;
}) {
  const { t } = useI18n();
  return (
    <div className="border-l-2 border-primary/30 pl-4 [&>:first-child]:mt-0">
      {heading && <h3 className="font-display text-lg font-semibold text-foreground">{block.h}</h3>}
      {block.figure && <LessonFigure figure={block.figure} />}
      {block.p?.map((paragraph, j) => (
        <p key={j} className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {paragraph}
        </p>
      ))}
      {block.list && (
        <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground sm:text-base">
          {block.list.map((item, j) => (
            <li key={j} className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
              {item}
            </li>
          ))}
        </ul>
      )}
      {block.table && <TheoryTable table={block.table} />}
      {block.rule && (
        <p className="mt-3 flex gap-2 rounded-lg border border-primary/25 px-3 py-2.5 text-sm text-foreground">
          <Target className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>
            <span className="font-semibold text-primary">{t.lesson.rule}</span>
            {block.rule}
          </span>
        </p>
      )}
      {block.example && (
        <p className="mt-3 flex gap-2 rounded-lg bg-secondary px-3 py-2.5 text-sm text-secondary-foreground">
          <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>
            <span className="font-semibold text-primary">{t.lesson.example}</span>
            {block.example}
          </span>
        </p>
      )}
    </div>
  );
}

function TheoryTable({ table }: { table: NonNullable<TheoryBlock["table"]> }) {
  const minWidth =
    table.head.length > 5 ? "min-w-[680px]" : table.head.length > 2 ? "min-w-[560px]" : "";

  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-border">
      <Table className={minWidth}>
        <TableHeader>
          <TableRow className="bg-secondary hover:bg-secondary">
            {table.head.map((cell, i) => (
              <TableHead
                key={i}
                className="h-auto px-3 py-2 align-top font-semibold text-secondary-foreground"
              >
                {cell}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {table.rows.map((row, i) => (
            <TableRow key={i}>
              {row.map((cell, j) => (
                <TableCell
                  key={j}
                  className={`px-3 py-2 align-top ${j === 0 ? "font-medium text-foreground" : "text-muted-foreground"}`}
                >
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
