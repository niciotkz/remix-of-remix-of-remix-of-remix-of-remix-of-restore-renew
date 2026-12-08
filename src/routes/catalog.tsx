import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { Check, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { CourseCard } from "@/components/lms/campus-ui";
import { EngineeringCourseCard, ProtoCourseCard } from "@/components/lms/platform-courses";
import { Empty, PageHeader } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { useAction, useLms } from "@/lms/client";
import { courseLevels } from "@/lms/campus";
import { protoCourseCode } from "@/lms/course";
import { rpc, type RpcOutput } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

// Open to everyone, like its link in the sidebar; a guest signs in to enrol. Without a database
// there are no campus courses, and the page still shows the platform's own courses.
export const Route = createFileRoute("/catalog")({
  loader: async ({ context }) => {
    if (context.lms.backend === "offline") {
      return {
        courses: [] as RpcOutput<"campus.catalog">,
        departments: [] as RpcOutput<"campus.departments">,
      };
    }
    const [courses, departments] = await Promise.all([
      rpc("campus.catalog", {}),
      rpc("campus.departments"),
    ]);
    return { courses, departments };
  },
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "catalog")} | Proto AI` }],
  }),
  component: CatalogPage,
});

function CatalogPage() {
  const { t, lms } = useI18n();
  const c = lms.campus;
  const { courses, departments } = Route.useLoaderData();
  const { status } = useLms();
  const router = useRouter();
  const navigate = useNavigate();
  const run = useAction();
  const [query, setQuery] = useState("");
  const [unit, setUnit] = useState("");
  const [level, setLevel] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter(
      (course) =>
        course.kind !== "proto" &&
        (!unit || course.unitId === unit) &&
        (!level || course.level === level) &&
        (!q ||
          `${course.code} ${course.title} ${course.summary} ${course.ownerName}`
            .toLowerCase()
            .includes(q)),
    );
  }, [courses, query, unit, level]);
  // The platform's own courses come from the course content rather than campus rows, so the
  // demo's row of kind "proto" is left out above. They belong to no department: Proto AI is an
  // open course, Proto AI Engineering a 10-credit bachelor's course.
  const q = query.trim().toLowerCase();
  const [proto, engineering] = lms.landing.programs.items;
  const found = (text: string) => !q || text.toLowerCase().includes(q);
  const showProto =
    !unit &&
    (!level || level === "open") &&
    found(`${protoCourseCode} ${t.brand} ${c.nav.protoAi} ${proto?.title} ${proto?.text}`);
  const showEngineering =
    !unit &&
    (!level || level === "bachelor") &&
    found(
      `${engineering?.name} ${engineering?.title} ${engineering?.duration} ${engineering?.text}`,
    );
  const platform = showProto || showEngineering;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={c.nav.learning}
        title={c.courses.catalogTitle}
        subtitle={c.courses.catalogSubtitle}
      />
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm md:flex-row md:items-center">
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-muted/60 px-3">
          <Search className="size-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={c.courses.search}
            className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
        <select
          value={unit}
          onChange={(event) => setUnit(event.target.value)}
          className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
        >
          <option value="">{c.courses.allUnits}</option>
          {departments.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
        <select
          value={level}
          onChange={(event) => setLevel(event.target.value)}
          className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
        >
          <option value="">{c.courses.allLevels}</option>
          {courseLevels.map((item) => (
            <option key={item} value={item}>
              {c.levels[item]}
            </option>
          ))}
        </select>
      </div>
      {platform && (
        <section className="space-y-3">
          <h2 className="font-display text-lg font-semibold text-foreground">
            {c.courses.platform}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {showProto && <ProtoCourseCard />}
            {showEngineering && <EngineeringCourseCard />}
          </div>
        </section>
      )}
      {shown.length === 0 ? (
        platform ? null : (
          <Empty icon="🔎">{c.courses.empty}</Empty>
        )
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              href={course.teaching ? "teach" : "learn"}
              footer={
                course.teaching ? (
                  <p className="text-xs font-medium text-primary">{c.courses.teach}</p>
                ) : course.enrolled ? (
                  <Button asChild variant="outline" size="sm">
                    <Link to="/c/$courseId" params={{ courseId: course.id }}>
                      <Check />
                      {c.courses.enrolled}
                    </Link>
                  </Button>
                ) : !status.user ? (
                  <Button asChild size="sm">
                    <Link to="/login" search={{ next: "/catalog" }}>
                      {c.courses.enroll}
                    </Link>
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    onClick={async () => {
                      const joined = await run(
                        () => rpc("campus.enroll", { courseId: course.id }),
                        c.courses.joined,
                      );
                      if (joined) {
                        await router.invalidate();
                        await navigate({ to: "/c/$courseId", params: { courseId: joined.id } });
                      }
                    }}
                  >
                    {c.courses.enroll}
                  </Button>
                )
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
