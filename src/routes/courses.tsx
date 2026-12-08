import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { KeyRound, Library, Plus } from "lucide-react";
import { useState } from "react";

import { CourseCard, LetterBadge, ProgressBar } from "@/components/lms/campus-ui";
import { Empty, PageHeader, Panel } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { useAction } from "@/lms/client";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/courses")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: () => rpc("campus.mine"),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "courses")} | Proto AI` }],
  }),
  component: CoursesPage,
});

function CoursesPage() {
  const { lms } = useI18n();
  const c = lms.campus;
  const data = Route.useLoaderData();
  const user = Route.useRouteContext({ select: (context) => context.lms.user });
  const router = useRouter();
  const navigate = useNavigate();
  const run = useAction();
  const [code, setCode] = useState("");
  const teacher = user?.role === "faculty" || user?.role === "admin";

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={c.nav.learning}
        title={c.courses.title}
        subtitle={c.courses.subtitle}
        actions={
          <Button asChild variant="outline">
            <Link to="/catalog">
              <Library />
              {c.nav.catalog}
            </Link>
          </Button>
        }
      />

      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-foreground">{c.courses.learning}</h2>
        {data.learning.length === 0 ? (
          <Empty icon="📚">{c.courses.empty}</Empty>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {data.learning.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                footer={
                  course.kind === "native" ? (
                    <div className="space-y-1.5 border-t border-border pt-3">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{c.course.progress}</span>
                        <span>{c.courses.progress(course.done, course.total)}</span>
                      </div>
                      <ProgressBar value={course.total ? course.done / course.total : 0} />
                      {course.admission !== null && (
                        <div className="flex items-center justify-between pt-1 text-xs">
                          <span className="text-muted-foreground">{c.courses.admission}</span>
                          <span className="flex items-center gap-2 font-semibold text-foreground">
                            {course.admission}
                            <LetterBadge letter={course.letter} />
                          </span>
                        </div>
                      )}
                    </div>
                  ) : null
                }
              />
            ))}
          </div>
        )}
      </section>

      {teacher && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold text-foreground">
              {c.courses.teaching}
            </h2>
            <Button asChild size="sm">
              <Link to="/teach/courses">
                <Plus />
                {c.courses.create}
              </Link>
            </Button>
          </div>
          {data.teaching.length === 0 ? (
            <Empty icon="🧑‍🏫">{c.courses.noTeaching}</Empty>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {data.teaching.map((course) => (
                <CourseCard key={course.id} course={course} href="teach" />
              ))}
            </div>
          )}
        </section>
      )}

      <Panel title={c.courses.joinTitle}>
        <p className="text-sm text-muted-foreground">{c.courses.joinText}</p>
        <form
          className="mt-3 flex max-w-md gap-2"
          onSubmit={async (event) => {
            event.preventDefault();
            const joined = await run(() => rpc("campus.enroll", { code }), c.courses.joined);
            if (joined) {
              setCode("");
              await router.invalidate();
              await navigate({ to: "/c/$courseId", params: { courseId: joined.id } });
            }
          }}
        >
          <input
            value={code}
            onChange={(event) => setCode(event.target.value.toUpperCase())}
            placeholder={c.courses.codePlaceholder}
            className="h-10 min-w-0 flex-1 rounded-xl border border-input bg-background px-3 font-mono uppercase tracking-widest"
          />
          <Button type="submit" className="h-10" disabled={code.trim().length < 4}>
            <KeyRound />
            {c.courses.join}
          </Button>
        </form>
      </Panel>
    </div>
  );
}
