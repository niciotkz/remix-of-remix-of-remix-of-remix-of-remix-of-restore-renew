import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { EventForm } from "@/components/lms/event-form";
import { PageHeader } from "@/components/lms/ui";
import { useI18n } from "@/lib/i18n";
import { requireUser } from "@/lms/guards";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/events/new")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "events")} | Proto AI` }],
  }),
  component: NewEventPage,
});

function NewEventPage() {
  const { lms } = useI18n();
  const e = lms.events;
  const user = Route.useRouteContext({ select: (context) => context.lms.user });
  const teacher = user?.role === "faculty" || user?.role === "admin";
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        to="/events"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {e.back}
      </Link>
      <PageHeader eyebrow={e.title} title={teacher ? e.form.titleNew : e.form.titleSuggest} />
      <EventForm teacher={teacher} />
    </div>
  );
}
