import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useState } from "react";

import { CourseCard } from "@/components/lms/campus-ui";
import { Empty, PageHeader, Panel } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { courseLevels, type CourseLevel } from "@/lms/campus";
import { useAction } from "@/lms/client";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { localeTitles, locales, parseLocale } from "@/lib/locale";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/teach/courses/")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href, ["faculty", "admin"]);
  },
  loader: async () => {
    const [mine, units] = await Promise.all([rpc("campus.mine"), rpc("campus.units")]);
    return { courses: mine.teaching, units };
  },
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "teachCourses")} | Proto AI` }],
  }),
  component: TeachCoursesPage,
});

const inputClass = "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm";

function TeachCoursesPage() {
  const { lms, locale } = useI18n();
  const c = lms.campus;
  const t = c.teachCourse;
  const { courses, units } = Route.useLoaderData();
  const navigate = useNavigate();
  const run = useAction();
  const [creating, setCreating] = useState(courses.length === 0);
  const [form, setForm] = useState({
    code: "",
    title: "",
    summary: "",
    unitId: "",
    credits: 5,
    term: titleWord(locale, "defaultTerm"),
    language: locale,
    level: "bachelor" as CourseLevel,
  });
  const departments = units.filter((unit) => unit.kind === "department");

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={lms.nav.teaching}
        title={c.nav.teachCourses}
        subtitle={c.courses.subtitle}
        actions={
          <Button onClick={() => setCreating((value) => !value)}>
            <Plus />
            {t.newCourse}
          </Button>
        }
      />

      {creating && (
        <Panel title={t.createTitle}>
          <form
            className="grid grid-cols-1 gap-3 md:grid-cols-2"
            onSubmit={async (event) => {
              event.preventDefault();
              const created = await run(() =>
                rpc("campus.create", {
                  ...form,
                  unitId: form.unitId || null,
                  credits: Number(form.credits),
                }),
              );
              if (created)
                await navigate({
                  to: "/teach/courses/$courseId",
                  params: { courseId: created.id },
                });
            }}
          >
            <label className="text-sm">
              {t.code}
              <input
                required
                value={form.code}
                onChange={(event) => setForm({ ...form, code: event.target.value })}
                placeholder="CS-101"
                className={`mt-1 ${inputClass} font-mono uppercase`}
              />
            </label>
            <label className="text-sm">
              {t.titleField}
              <input
                required
                minLength={3}
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
                className={`mt-1 ${inputClass}`}
              />
            </label>
            <label className="text-sm md:col-span-2">
              {t.summary}
              <textarea
                value={form.summary}
                onChange={(event) => setForm({ ...form, summary: event.target.value })}
                rows={3}
                className="mt-1 w-full rounded-xl border border-input bg-background p-3 text-sm"
              />
            </label>
            <label className="text-sm">
              {t.unit}
              <select
                value={form.unitId}
                onChange={(event) => setForm({ ...form, unitId: event.target.value })}
                className={`mt-1 ${inputClass}`}
              >
                <option value="">{t.noUnit}</option>
                {departments.map((unit) => (
                  <option key={unit.id} value={unit.id}>
                    {unit.name}
                  </option>
                ))}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-sm">
                {t.credits}
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={form.credits}
                  onChange={(event) => setForm({ ...form, credits: Number(event.target.value) })}
                  className={`mt-1 ${inputClass}`}
                />
              </label>
              <label className="text-sm">
                {t.term}
                <input
                  value={form.term}
                  onChange={(event) => setForm({ ...form, term: event.target.value })}
                  className={`mt-1 ${inputClass}`}
                />
              </label>
            </div>
            <label className="text-sm">
              {t.language}
              <select
                value={form.language}
                onChange={(event) =>
                  setForm({ ...form, language: parseLocale(event.target.value) })
                }
                className={`mt-1 ${inputClass}`}
              >
                {locales.map((value) => (
                  <option key={value} value={value}>
                    {localeTitles[value]}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm">
              {t.level}
              <select
                value={form.level}
                onChange={(event) => setForm({ ...form, level: event.target.value as CourseLevel })}
                className={`mt-1 ${inputClass}`}
              >
                {courseLevels.map((value) => (
                  <option key={value} value={value}>
                    {c.levels[value]}
                  </option>
                ))}
              </select>
            </label>
            <div className="md:col-span-2">
              <Button type="submit">{t.create}</Button>
            </div>
          </form>
        </Panel>
      )}

      {courses.length === 0 ? (
        <Empty icon="🧑‍🏫">{c.courses.noTeaching}</Empty>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} href="teach" />
          ))}
        </div>
      )}
    </div>
  );
}
