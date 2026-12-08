import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, XCircle } from "lucide-react";

import { CheckinFrame } from "@/components/lms/checkin-result";
import { useI18n } from "@/lib/i18n";
import { formatFullDate } from "@/lms/format";
import { rpc } from "@/lms/rpc";

// Public: anyone holding a printed certificate can check it by its QR.
export const Route = createFileRoute("/verify/$id")({
  staticData: { chrome: "bare" },
  loader: ({ params }) => rpc("learn.verifyCertificate", { id: params.id }).catch(() => null),
  head: () => ({ meta: [{ title: "Proto AI" }] }),
  component: VerifyPage,
});

function VerifyPage() {
  const { lms, content, locale } = useI18n();
  const data = Route.useLoaderData();
  const c = lms.certificate;
  return (
    <CheckinFrame>
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          {c.verifyTitle}
        </p>
        {data ? (
          <>
            <BadgeCheck className="animate-pop mx-auto mt-5 size-20 text-success" />
            <p className="mt-3 font-display text-xl font-bold text-success">{c.valid}</p>
            <p className="mt-4 font-display text-2xl font-bold text-foreground">{data.name}</p>
            <p className="text-muted-foreground">
              {content.tracks.find((track) => track.id === data.track_id)?.title}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              {c.score(data.score, data.maxScore)}
            </p>
            <p className="text-sm text-muted-foreground">
              {c.issued(formatFullDate(data.issued_at, locale))}
            </p>
          </>
        ) : (
          <>
            <XCircle className="mx-auto mt-5 size-20 text-destructive" />
            <p className="mt-3 font-display text-xl font-bold text-destructive">{c.invalid}</p>
          </>
        )}
      </div>
    </CheckinFrame>
  );
}
