import { createFileRoute } from "@tanstack/react-router";
import {
  Check,
  ChevronDown,
  Info,
  PackageCheck,
  Printer,
  ShieldCheck,
  Target,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { Panel } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { getContent } from "@/content";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/syllabus")({
  head: ({ match }) => {
    const { syllabus } = getContent(match.context.locale);
    const title = `${syllabus.eyebrow}: ${syllabus.title} | Proto AI`;
    return {
      meta: [
        { title },
        { name: "description", content: syllabus.subtitle },
        { property: "og:title", content: title },
        { property: "og:description", content: syllabus.subtitle },
      ],
    };
  },
  component: SyllabusPage,
});

const sectionIds = [
  "general",
  "goal",
  "concept",
  "competencies",
  "plan",
  "examples",
  "project",
  "grading",
  "policy",
  "resources",
  "organization",
] as const;
type SectionId = (typeof sectionIds)[number];

const blockTones = [
  { head: "border-l-chart-1 bg-chart-1/10", cell: "bg-chart-1/15 hover:bg-chart-1/30" },
  { head: "border-l-chart-2 bg-chart-2/10", cell: "bg-chart-2/15 hover:bg-chart-2/30" },
  { head: "border-l-chart-3 bg-chart-3/10", cell: "bg-chart-3/15 hover:bg-chart-3/30" },
  { head: "border-l-chart-4 bg-chart-4/10", cell: "bg-chart-4/20 hover:bg-chart-4/35" },
  { head: "border-l-chart-5 bg-chart-5/10", cell: "bg-chart-5/15 hover:bg-chart-5/30" },
];
const pointTones = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
  "bg-primary/60",
  "bg-chart-2/60",
];

// The section under the sticky header; the last one once the page has reached its end.
function useActiveSection() {
  const [active, setActive] = useState<SectionId>("general");
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const atEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = sectionIds.filter(
        (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 120,
      );
      setActive(atEnd ? "organization" : (passed.at(-1) ?? "general"));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return active;
}

function Contents({
  items,
  active,
}: {
  items: readonly { id: SectionId; title: string }[];
  active: SectionId;
}) {
  return (
    <ol className="space-y-0.5 text-sm">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={active === item.id ? "location" : undefined}
            className={cn(
              "block rounded-lg px-3 py-1.5 leading-snug text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
              active === item.id && "bg-secondary font-medium text-primary",
            )}
          >
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

function Section({ id, title, children }: { id: SectionId; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="font-display text-xl font-bold tracking-tight text-foreground print:break-after-avoid sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function Bullets({ items, icon: Icon = Check }: { items: readonly string[]; icon?: LucideIcon }) {
  return (
    <ul className="space-y-2.5 text-sm text-foreground">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 print:break-inside-avoid">
          <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const cellStyle = "block px-4 py-0.5 align-top md:table-cell md:py-3 print:table-cell print:py-2";
const labelStyle =
  "before:mr-1.5 before:text-xs before:font-medium before:text-muted-foreground before:content-[attr(data-label)_':'] md:before:content-none print:before:content-none";
const rowStyle =
  "block scroll-mt-24 py-2 md:table-row md:py-0 print:table-row print:break-inside-avoid";

type TableGroup = {
  title?: string;
  tone?: string | undefined;
  rows: readonly { id?: string; cells: readonly ReactNode[] }[];
};

// A real table on wide screens and on paper; on a phone every row stacks and each cell names its column.
function DocTable({
  head,
  groups,
  foot,
  columns = [],
  skipLabels = [],
}: {
  head: readonly string[];
  groups: readonly TableGroup[];
  foot?: readonly ReactNode[];
  columns?: readonly string[];
  skipLabels?: readonly number[];
}) {
  const labelOf = (column: number) =>
    column > 0 && !skipLabels.includes(column) ? head[column] : undefined;
  const renderCell = (value: ReactNode, column: number, colSpan?: number) => {
    const label = labelOf(column);
    return (
      <td
        key={column}
        colSpan={colSpan}
        data-label={label}
        className={cn(cellStyle, label && labelStyle, columns[column])}
      >
        {value}
      </td>
    );
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm print:rounded-none print:shadow-none">
      <table className="w-full border-collapse text-sm">
        <thead className="hidden border-b border-border bg-muted/50 text-left text-xs text-muted-foreground md:table-header-group print:table-header-group">
          <tr>
            {head.map((label) => (
              <th key={label} scope="col" className="px-4 py-2.5 font-medium">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        {groups.map((group, index) => (
          <tbody key={group.title ?? index} className="divide-y divide-border">
            {group.title && (
              <tr className="block md:table-row print:table-row">
                <th
                  colSpan={head.length}
                  scope="rowgroup"
                  className={cn(
                    "block border-l-4 border-border px-4 py-2.5 text-left font-display text-sm font-semibold text-foreground md:table-cell print:table-cell",
                    index > 0 && "border-t",
                    group.tone,
                  )}
                >
                  {group.title}
                </th>
              </tr>
            )}
            {group.rows.map((row, rowIndex) => (
              <tr key={row.id ?? rowIndex} id={row.id} className={rowStyle}>
                {row.cells.map((value, column) => renderCell(value, column))}
              </tr>
            ))}
          </tbody>
        ))}
        {foot && (
          <tfoot className="border-t border-border bg-muted/40 font-semibold">
            <tr className={rowStyle}>
              {foot.map((value, column) =>
                renderCell(
                  value,
                  column,
                  column === foot.length - 1 ? head.length - foot.length + 1 : undefined,
                ),
              )}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}

const plainRows = (rows: readonly (readonly string[])[]): TableGroup[] => [
  { rows: rows.map((cells) => ({ cells })) },
];

function SyllabusPage() {
  const { content, lms } = useI18n();
  const s = content.syllabus;
  const active = useActiveSection();
  const toc = sectionIds.map((id) => ({ id, title: s[id].title }));
  const contentsLabel = lms.campus.course.contents;
  const totalPoints = s.grading.rows.reduce((sum, row) => sum + row.points, 0);

  return (
    <div className="space-y-6">
      <header className="py-2 text-foreground print:p-0">
        <div>
          <div className="flex items-start justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              {s.eyebrow}
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="print-hide"
              onClick={() => window.print()}
            >
              <Printer />
              {lms.campus.documents.print}
            </Button>
          </div>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            {s.title}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-muted-foreground sm:text-lg">{s.subtitle}</p>
          <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {s.highlights.map((item) => (
              <div
                key={item.label}
                className="flex flex-col-reverse rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-4"
              >
                <dt className="mt-0.5 text-xs text-muted-foreground sm:text-sm">{item.label}</dt>
                <dd className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <p className="flex gap-2.5 rounded-xl border border-primary/25 bg-secondary px-4 py-3 text-sm leading-relaxed text-secondary-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" />
        <span>{s.note}</span>
      </p>

      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-8">
        <div className="min-w-0 space-y-10">
          <details className="print-hide group rounded-2xl border border-border bg-card shadow-sm xl:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-foreground [&::-webkit-details-marker]:hidden">
              {contentsLabel}
              <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" />
            </summary>
            <div className="border-t border-border p-2">
              <Contents items={toc} active={active} />
            </div>
          </details>

          <Section id="general" title={s.general.title}>
            <DocTable
              head={s.general.head}
              groups={plainRows(s.general.rows)}
              columns={["font-medium text-foreground md:w-56", "text-muted-foreground"]}
              skipLabels={[1]}
            />
          </Section>

          <Section id="goal" title={s.goal.title}>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
              <div className="rounded-2xl border border-primary/25 bg-secondary p-5 text-sm leading-relaxed text-secondary-foreground lg:col-span-2">
                <Target className="mb-2 size-5 text-primary" />
                <span className="font-semibold text-primary">{s.goal.goalLabel}:</span>{" "}
                {s.goal.goal}
              </div>
              <Panel className="lg:col-span-3">
                <p className="mb-3 font-display font-semibold text-foreground">
                  {s.goal.tasksLabel}:
                </p>
                <Bullets items={s.goal.tasks} />
              </Panel>
            </div>
          </Section>

          <Section id="concept" title={s.concept.title}>
            <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-4">
              {s.concept.stages.map((stage, index) => (
                <li
                  key={stage.name}
                  className="rounded-2xl border border-border bg-card p-4 shadow-sm print:break-inside-avoid"
                >
                  <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-chart-5 font-display text-sm font-bold text-white print:bg-none print:text-foreground">
                    {index + 1}
                  </span>
                  <h3 className="mt-3 font-display text-base font-semibold text-foreground">
                    {stage.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{stage.text}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="competencies" title={s.competencies.title}>
            <DocTable
              head={s.competencies.head}
              groups={plainRows(s.competencies.rows)}
              columns={["font-semibold text-primary md:w-56", "text-foreground"]}
            />
          </Section>

          <Section id="plan" title={s.plan.title}>
            <p className="text-sm text-muted-foreground">{s.plan.note}</p>
            <ol className="print-hide grid grid-cols-8 gap-1 md:grid-cols-16">
              {s.plan.blocks.flatMap((block, index) =>
                block.weeks.map((week) => (
                  <li key={week.week}>
                    <a
                      href={`#week-${week.week}`}
                      title={week.topic}
                      aria-label={`${s.plan.head[0]} ${week.week}`}
                      className={cn(
                        "flex h-9 items-center justify-center rounded-lg font-mono text-xs font-semibold text-foreground transition-colors",
                        blockTones[index]?.cell,
                      )}
                    >
                      {week.week}
                    </a>
                  </li>
                )),
              )}
            </ol>
            <DocTable
              head={s.plan.head}
              groups={s.plan.blocks.map((block, index) => ({
                title: block.title,
                tone: blockTones[index]?.head,
                rows: block.weeks.map((week) => ({
                  id: `week-${week.week}`,
                  cells: [
                    <>
                      <span className="md:hidden print:hidden">{s.plan.head[0]} </span>
                      {week.week}
                    </>,
                    week.topic,
                    week.competency,
                    week.artifact,
                  ],
                })),
              }))}
              columns={[
                "font-mono font-bold text-primary md:w-14",
                "text-foreground",
                "text-xs font-medium text-primary md:w-40",
                "text-muted-foreground md:w-[32%]",
              ]}
              skipLabels={[1]}
            />
          </Section>

          <Section id="examples" title={s.examples.title}>
            <p className="text-sm text-muted-foreground">{s.examples.note}</p>
            <DocTable
              head={s.examples.head}
              groups={plainRows(s.examples.rows)}
              columns={[
                "font-semibold text-foreground md:w-44",
                "text-muted-foreground",
                "font-medium text-primary md:w-[30%]",
              ]}
            />
          </Section>

          <Section id="project" title={s.project.title}>
            <p className="text-sm text-muted-foreground">{s.project.lead}</p>
            <ol className="space-y-2">
              {s.project.requirements.map((requirement, index) => (
                <li
                  key={requirement.name}
                  className="flex gap-3 rounded-xl border border-border bg-card p-3 text-sm shadow-sm print:break-inside-avoid"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-primary/10 font-mono text-xs font-bold text-primary">
                    {index + 1}
                  </span>
                  <span>
                    <span className="font-semibold text-foreground">{requirement.name}:</span>{" "}
                    <span className="text-muted-foreground">{requirement.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="rounded-xl border border-chart-4/30 bg-chart-4/10 px-4 py-3 text-sm leading-relaxed text-foreground">
              <span className="font-semibold">{s.project.nuanceLabel}</span> {s.project.nuance}
            </p>
            <Panel>
              <h3 className="mb-3 flex items-center gap-2 font-display text-base font-semibold text-foreground">
                <PackageCheck className="size-5 text-primary" />
                {s.project.deliverablesTitle}
              </h3>
              <Bullets items={s.project.deliverables} />
            </Panel>
          </Section>

          <Section id="grading" title={s.grading.title}>
            <div className="print-hide flex h-3 gap-0.5 overflow-hidden rounded-full" aria-hidden>
              {s.grading.rows.map((row, index) => (
                <span
                  key={row.item}
                  title={`${row.item}: ${row.points}`}
                  className={pointTones[index % pointTones.length]}
                  style={{ width: `${row.points}%` }}
                />
              ))}
            </div>
            <DocTable
              head={s.grading.head}
              groups={[
                {
                  rows: s.grading.rows.map((row) => ({ cells: [row.item, row.points, row.when] })),
                },
              ]}
              foot={[s.grading.totalLabel, totalPoints]}
              columns={[
                "text-foreground",
                "font-mono font-semibold text-primary md:w-20",
                "text-muted-foreground md:w-[34%]",
              ]}
            />
            <h3 className="pt-2 font-display text-lg font-semibold text-foreground print:break-after-avoid">
              {s.grading.criteriaTitle}
            </h3>
            <DocTable
              head={s.grading.criteria.head}
              groups={plainRows(s.grading.criteria.rows)}
              columns={[
                "font-semibold text-foreground md:w-48",
                "text-foreground",
                "text-muted-foreground",
              ]}
            />
            <p className="rounded-xl border border-primary/25 bg-secondary px-4 py-3 text-sm font-medium leading-relaxed text-secondary-foreground">
              {s.grading.passRule}
            </p>
          </Section>

          <Section id="policy" title={s.policy.title}>
            <Panel>
              <Bullets items={s.policy.items} icon={ShieldCheck} />
            </Panel>
          </Section>

          <Section id="resources" title={s.resources.title}>
            <Panel>
              <Bullets items={s.resources.items} />
            </Panel>
          </Section>

          <Section id="organization" title={s.organization.title}>
            <div className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {s.organization.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Section>
        </div>

        <nav
          aria-label={contentsLabel}
          className="print-hide sticky top-24 hidden self-start xl:block"
        >
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {contentsLabel}
          </p>
          <Contents items={toc} active={active} />
        </nav>
      </div>
    </div>
  );
}
