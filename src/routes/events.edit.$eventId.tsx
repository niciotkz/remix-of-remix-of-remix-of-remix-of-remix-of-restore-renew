import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { EventForm } from "@/components/lms/event-form";
import { PageHeader } from "@/components/lms/ui";
import { useI18n } from "@/lib/i18n";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/events/edit/$eventId")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: async ({ params }) => {
    const event = await rpc("events.get", { id: params.eventId });
    // Someone who may not change the event sees the event itself.
    if (!event.canEdit) throw redirect({ to: "/events/$eventId", params });
    return event;
  },
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "events")} | Proto AI` }],
  }),
  component: EditEventPage,
});

function EditEventPage() {
  const { lms } = useI18n();
  const e = lms.events;
  const event = Route.useLoaderData();
  const user = Route.useRouteContext({ select: (context) => context.lms.user });
  const teacher = user?.role === "faculty" || user?.role === "admin";
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        to="/events/$eventId"
        params={{ eventId: event.id }}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {event.title}
      </Link>
      <PageHeader eyebrow={e.title} title={e.form.titleEdit} />
      <EventForm event={event} teacher={teacher} />
    </div>
  );
}
