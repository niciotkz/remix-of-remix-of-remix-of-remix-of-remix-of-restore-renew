import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText } from "lucide-react";

import { ModeBadge } from "@/components/lms/campus-ui";
import { Empty, PageHeader } from "@/components/lms/ui";
import { useI18n } from "@/lib/i18n";
import { formatDateTime } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/documents/")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: () => rpc("library.documents"),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "documents")} | Proto AI` }],
  }),
  component: DocumentsPage,
});

function DocumentsPage() {
  const { lms, locale } = useI18n();
  const d = lms.campus.documents;
  const docs = Route.useLoaderData();
  return (
    <div className="space-y-6">
      <PageHeader eyebrow={lms.campus.nav.tools} title={d.title} subtitle={d.subtitle} />
      {docs.length === 0 ? (
        <Empty icon="📄">{d.empty}</Empty>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {docs.map((doc) => (
            <Link
              key={doc.id}
              to="/documents/$docId"
              params={{ docId: doc.id }}
              className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                <FileText className="size-4 text-primary" />
                {d.kinds[doc.kind] ?? doc.kind} · {d.version(doc.version)}
                {typeof doc.meta["mode"] === "string" && (
                  <ModeBadge mode={doc.meta["mode"] === "ai" ? "ai" : "offline"} />
                )}
              </span>
              <span className="line-clamp-2 font-display font-semibold text-foreground">
                {doc.title}
              </span>
              <span className="line-clamp-3 text-xs text-muted-foreground">
                {doc.body.replace(/[#>*_|`-]/g, " ")}
              </span>
              <span className="mt-auto text-[11px] text-muted-foreground">
                {formatDateTime(doc.updatedAt, locale)}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
