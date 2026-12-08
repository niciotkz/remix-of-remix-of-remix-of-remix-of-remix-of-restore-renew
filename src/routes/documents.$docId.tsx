import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { ArrowLeft, Copy, Eye, Pencil, Printer, Save, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ModeBadge } from "@/components/lms/campus-ui";
import { Markdown } from "@/components/lms/markdown";
import { Panel } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAction } from "@/lms/client";
import { formatDateTime } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";

export const Route = createFileRoute("/documents/$docId")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: ({ params }) => rpc("library.document", { id: params.docId }),
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.title ?? ""} | Proto AI` }] }),
  component: DocumentPage,
});

// Each version opens with its own editor state.
function DocumentPage() {
  const doc = Route.useLoaderData();
  return <DocumentView key={doc.id} />;
}

function DocumentView() {
  const { lms, locale } = useI18n();
  const d = lms.campus.documents;
  const doc = Route.useLoaderData();
  const router = useRouter();
  const navigate = useNavigate();
  const run = useAction();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(doc.title);
  const [body, setBody] = useState(doc.body);
  const mode = doc.meta["mode"];

  return (
    <div className="space-y-6">
      <Link
        to="/documents"
        className="print-hide inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="size-4" />
        {d.back}
      </Link>
      <div className="print-hide flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
          {d.kinds[doc.kind] ?? doc.kind}
        </span>
        <span className="text-xs text-muted-foreground">
          {d.version(doc.version)} · {formatDateTime(doc.updatedAt, locale)}
        </span>
        {typeof mode === "string" && <ModeBadge mode={mode === "ai" ? "ai" : "offline"} />}
        <div className="ml-auto flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => setEditing(!editing)}>
            {editing ? <Eye /> : <Pencil />}
            {editing ? d.preview : d.edit}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={async () => {
              await navigator.clipboard.writeText(body);
              toast.success(d.copied);
            }}
          >
            <Copy />
            {d.copy}
          </Button>
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer />
            {d.print}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={async () => {
              if (!window.confirm(lms.campus.teachCourse.removeConfirm)) return;
              if (await run(() => rpc("library.removeDocument", { id: doc.id })))
                await navigate({ to: "/documents" });
            }}
          >
            <Trash2 />
            {d.remove}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_16rem]">
        <article className="min-w-0 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          {editing ? (
            <div className="space-y-3">
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                className="h-11 w-full rounded-xl border border-input bg-background px-3 font-display text-lg font-semibold"
              />
              <textarea
                value={body}
                onChange={(event) => setBody(event.target.value)}
                rows={28}
                className="w-full rounded-xl border border-input bg-background p-4 font-mono text-sm leading-relaxed"
              />
              <Button
                onClick={async () => {
                  if (
                    await run(
                      () => rpc("library.saveDocument", { id: doc.id, title, body }),
                      d.saved,
                    )
                  ) {
                    setEditing(false);
                    await router.invalidate();
                  }
                }}
              >
                <Save />
                {d.save}
              </Button>
            </div>
          ) : (
            <Markdown text={body} />
          )}
        </article>
        <aside className="print-hide space-y-4">
          <Panel title={d.versions}>
            <ul className="space-y-1">
              {doc.versions.map((version) => (
                <li key={version.id}>
                  <Link
                    to="/documents/$docId"
                    params={{ docId: version.id }}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm",
                      version.id === doc.id
                        ? "bg-primary/10 font-medium text-primary"
                        : "text-foreground hover:bg-secondary",
                    )}
                  >
                    {d.version(version.version)}
                    <span className="text-[11px] text-muted-foreground">
                      {formatDateTime(version.updatedAt, locale)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>
        </aside>
      </div>
    </div>
  );
}
