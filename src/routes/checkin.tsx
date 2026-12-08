import { createFileRoute } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { z } from "zod";

import { CheckinFrame, CheckinResult, useClaimCheckin } from "@/components/lms/checkin-result";
import { useI18n } from "@/lib/i18n";
import { requireUser } from "@/lms/guards";
import { titleWord } from "@/lms/strings/titles";

// Where sign-in returns a student who scanned the QR before logging in: the claim from that scan
// stays valid for a few minutes.
export const Route = createFileRoute("/checkin")({
  validateSearch: z.object({ claim: z.string().max(120) }),
  staticData: { chrome: "bare" },
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  head: ({ match }) => ({
    meta: [
      { title: `${titleWord(match.context.locale, "checkin")} | Proto AI` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ClaimPage,
});

function ClaimPage() {
  const { claim } = Route.useSearch();
  const { lms } = useI18n();
  const outcome = useClaimCheckin(claim, true);
  return (
    <CheckinFrame>
      {outcome ? (
        <CheckinResult outcome={outcome} />
      ) : (
        <p className="flex items-center justify-center gap-2 text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          {lms.scan.checking}
        </p>
      )}
    </CheckinFrame>
  );
}
