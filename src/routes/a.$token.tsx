import { createFileRoute, Link } from "@tanstack/react-router";
import { Loader2, LogIn, QrCode } from "lucide-react";

import { CheckinFrame, CheckinResult, useClaimCheckin } from "@/components/lms/checkin-result";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { rpc } from "@/lms/rpc";

// The page a phone opens from the QR on the projector. Reading the code changes nothing;
// the check-in itself happens in the browser, for a signed-in student, after the page loads.
export const Route = createFileRoute("/a/$token")({
  staticData: { chrome: "bare" },
  loader: ({ params }) => rpc("classes.inspect", { token: params.token }),
  head: () => ({ meta: [{ title: "Proto AI" }, { name: "robots", content: "noindex" }] }),
  component: CheckinPage,
});

function CheckinPage() {
  const look = Route.useLoaderData();
  const user = Route.useRouteContext({ select: (context) => context.lms.user });
  const { lms, content, t } = useI18n();
  const claim = look.state === "fresh" && "claim" in look ? look.claim : null;
  const outcome = useClaimCheckin(claim, Boolean(user));
  const lesson =
    "lessonId" in look ? content.allLessons.find((item) => item.id === look.lessonId) : undefined;

  if (outcome) {
    return (
      <CheckinFrame>
        <CheckinResult outcome={outcome} />
      </CheckinFrame>
    );
  }

  if (look.state !== "fresh") {
    const message =
      look.state === "expired"
        ? lms.errors.expired
        : look.state === "closed"
          ? lms.errors.session_closed
          : lms.scan.inspectInvalid;
    return (
      <CheckinFrame>
        <CheckinResult outcome={{ kind: "error", message }} />
      </CheckinFrame>
    );
  }

  return (
    <CheckinFrame>
      <div className="text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-secondary text-primary">
          <QrCode className="size-8" />
        </span>
        <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-success">
          {lms.scan.inspectFresh}
        </p>
        {lesson ? (
          <h1 className="mt-2 font-display text-xl font-bold text-foreground">
            {t.lesson.numbered(lesson.num, lesson.title)}
          </h1>
        ) : (
          "topic" in look &&
          look.topic && (
            <h1 className="mt-2 font-display text-xl font-bold text-foreground">{look.topic}</h1>
          )
        )}
        {"groupName" in look && <p className="text-sm text-muted-foreground">{look.groupName}</p>}
        {user ? (
          <p className="mt-6 flex items-center justify-center gap-2 text-muted-foreground">
            <Loader2 className="size-4 animate-spin" />
            {lms.scan.checking}
          </p>
        ) : (
          <>
            <p className="mt-6 text-sm text-muted-foreground">{lms.scan.signInToCheckIn}</p>
            <Button asChild size="lg" className="mt-4 h-12 w-full rounded-xl">
              <Link
                to="/login"
                search={{ next: `/checkin?claim=${encodeURIComponent(claim ?? "")}` }}
              >
                <LogIn />
                {lms.nav.signIn}
              </Link>
            </Button>
          </>
        )}
      </div>
    </CheckinFrame>
  );
}
