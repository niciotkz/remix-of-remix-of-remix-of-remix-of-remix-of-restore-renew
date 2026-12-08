import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Building2, GraduationCap, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

import { PageHeader, Panel } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { letterScale, type Institution } from "@/lms/campus";
import { useAction } from "@/lms/client";
import { requireUser } from "@/lms/guards";
import { rpc, type RpcOutput } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/admin/structure")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href, ["admin"]);
  },
  loader: async () => {
    const [institution, units] = await Promise.all([
      rpc("campus.institution"),
      rpc("campus.units"),
    ]);
    return { institution, units };
  },
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "structure")} | Proto AI` }],
  }),
  component: StructurePage,
});

type Unit = RpcOutput<"campus.units">[number];
type UnitKind = Unit["kind"];
const field = "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm";

function StructurePage() {
  const { lms } = useI18n();
  const s = lms.campus.structure;
  const { institution, units } = Route.useLoaderData();
  const router = useRouter();
  const run = useAction();
  const [form, setForm] = useState<Institution>(institution);
  const [unit, setUnit] = useState({
    kind: "faculty" as UnitKind,
    name: "",
    code: "",
    parentId: "",
  });
  const roots = units.filter((item) => !item.parentId);
  const childrenOf = (id: string) => units.filter((item) => item.parentId === id);

  const renderUnit = (item: Unit, depth: number) => (
    <li key={item.id}>
      <div
        className={cn(
          "flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-secondary/60",
          depth > 0 && "ml-6",
        )}
      >
        {item.kind === "program" ? (
          <GraduationCap className="size-4 text-chart-5" />
        ) : (
          <Building2 className="size-4 text-primary" />
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-foreground">
            {item.code && (
              <span className="mr-1.5 font-mono text-xs text-muted-foreground">{item.code}</span>
            )}
            {item.name}
          </span>
          <span className="block text-[11px] text-muted-foreground">
            {s.kinds[item.kind]} · {s.counts(item.courses, item.people)}
          </span>
        </span>
        <Button
          variant="ghost"
          size="icon"
          aria-label={s.remove}
          onClick={async () => {
            if (!window.confirm(lms.campus.teachCourse.removeConfirm)) return;
            if (await run(() => rpc("campus.removeUnit", { id: item.id })))
              await router.invalidate();
          }}
        >
          <Trash2 />
        </Button>
      </div>
      {childrenOf(item.id).length > 0 && (
        <ul>{childrenOf(item.id).map((child) => renderUnit(child, depth + 1))}</ul>
      )}
    </li>
  );

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={lms.nav.admin} title={s.title} subtitle={s.subtitle} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel title={s.institution}>
          <form
            className="space-y-3"
            onSubmit={async (event) => {
              event.preventDefault();
              if (
                await run(() => rpc("campus.saveInstitution", form), lms.campus.teachCourse.saved)
              )
                await router.invalidate();
            }}
          >
            <div className="grid grid-cols-2 gap-2">
              {(["university", "college"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setForm({ ...form, type })}
                  className={cn(
                    "rounded-xl border px-3 py-3 text-left text-sm transition-colors",
                    form.type === type
                      ? "border-primary bg-primary/10 font-medium text-foreground"
                      : "border-border text-muted-foreground hover:border-primary/40",
                  )}
                >
                  {lms.campus.institution[type]}
                </button>
              ))}
            </div>
            {form.type === "college" && (
              <p className="text-xs text-muted-foreground">{s.collegeNote}</p>
            )}
            <label className="block text-sm">
              {s.name}
              <input
                required
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                className={`mt-1 ${field}`}
              />
            </label>
            <label className="block text-sm">
              {s.shortName}
              <input
                required
                value={form.shortName}
                onChange={(event) => setForm({ ...form, shortName: event.target.value })}
                className={`mt-1 ${field}`}
              />
            </label>
            <label className="block text-sm">
              {s.admissionWeight}: <span className="font-mono">{form.admissionWeight}</span>
              <input
                type="range"
                min={0.3}
                max={0.9}
                step={0.05}
                value={form.admissionWeight}
                onChange={(event) =>
                  setForm({
                    ...form,
                    admissionWeight: Math.round(Number(event.target.value) * 100) / 100,
                  })
                }
                className="mt-2 w-full accent-[var(--primary)]"
              />
            </label>
            <p className="rounded-xl bg-secondary/60 px-3 py-2 font-mono text-sm text-foreground">
              {s.formula(form.admissionWeight)}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-sm">
                {s.admissionMin}
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={form.admissionMin}
                  onChange={(event) =>
                    setForm({ ...form, admissionMin: Number(event.target.value) })
                  }
                  className={`mt-1 ${field}`}
                />
              </label>
              <label className="text-sm">
                {s.examMin}
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={form.examMin}
                  onChange={(event) => setForm({ ...form, examMin: Number(event.target.value) })}
                  className={`mt-1 ${field}`}
                />
              </label>
            </div>
            <Button type="submit">{s.save}</Button>
          </form>
        </Panel>
        <Panel title={s.scale}>
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-muted-foreground">
              <tr>
                <th className="pb-2 font-medium">{lms.campus.teachCourse.letter}</th>
                <th className="pb-2 font-medium">%</th>
                <th className="pb-2 font-medium">{lms.campus.teachCourse.gpa}</th>
                <th className="pb-2 text-right font-medium">{lms.campus.teachCourse.mark}</th>
              </tr>
            </thead>
            <tbody>
              {letterScale.map((step, index) => {
                const upper = index === 0 ? 100 : (letterScale[index - 1]?.min ?? 101) - 1;
                return (
                  <tr key={step.letter} className="border-b border-border/60 last:border-0">
                    <td className="py-1.5 font-mono font-bold text-foreground">{step.letter}</td>
                    <td className="py-1.5 text-muted-foreground">
                      {step.min}–{upper}
                    </td>
                    <td className="py-1.5 font-mono">{step.gpa}</td>
                    <td className="py-1.5 text-right font-mono text-muted-foreground">
                      {step.mark}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Panel>
      </div>
      <Panel title={s.units}>
        <ul className="space-y-0.5">{roots.map((root) => renderUnit(root, 0))}</ul>
        <form
          className="mt-4 grid grid-cols-1 gap-2 border-t border-border pt-4 md:grid-cols-[10rem_1fr_7rem_14rem_auto]"
          onSubmit={async (event) => {
            event.preventDefault();
            if (
              await run(() =>
                rpc("campus.saveUnit", {
                  kind: unit.kind,
                  name: unit.name,
                  code: unit.code,
                  parentId: unit.parentId || null,
                }),
              )
            ) {
              setUnit({ ...unit, name: "", code: "" });
              await router.invalidate();
            }
          }}
        >
          <select
            value={unit.kind}
            onChange={(event) => setUnit({ ...unit, kind: event.target.value as UnitKind })}
            className={field}
          >
            {(["faculty", "department", "program"] as const).map((kind) => (
              <option key={kind} value={kind}>
                {s.kinds[kind]}
              </option>
            ))}
          </select>
          <input
            required
            minLength={2}
            value={unit.name}
            onChange={(event) => setUnit({ ...unit, name: event.target.value })}
            placeholder={s.name}
            className={field}
          />
          <input
            value={unit.code}
            onChange={(event) => setUnit({ ...unit, code: event.target.value })}
            placeholder={s.code}
            className={field}
          />
          <select
            value={unit.parentId}
            onChange={(event) => setUnit({ ...unit, parentId: event.target.value })}
            className={field}
          >
            <option value="">{s.none}</option>
            {units
              .filter((item) => item.kind !== "program")
              .map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
          </select>
          <Button type="submit">
            <Plus />
            {s.addUnit}
          </Button>
        </form>
      </Panel>
    </div>
  );
}
