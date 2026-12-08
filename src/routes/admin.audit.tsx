import { createFileRoute } from "@tanstack/react-router";

import { Empty, PageHeader } from "@/components/lms/ui";
import { useI18n } from "@/lib/i18n";
import { formatDateTime } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/admin/audit")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href, ["admin"]);
  },
  loader: () => rpc("admin.audit"),
  head: ({ match }) => ({
    meta: [
      {
        title: `${titleWord(match.context.locale, "auditLog")} | Proto AI`,
      },
    ],
  }),
  component: AuditPage,
});

function AuditPage() {
  const { lms, locale } = useI18n();
  const rows = Route.useLoaderData();
  const ta = lms.teach.admin;
  return (
    <div className="space-y-6">
      <PageHeader eyebrow={lms.nav.admin} title={ta.auditTitle} />
      {rows.length === 0 ? (
        <Empty>{lms.actions.empty}</Empty>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="px-4 py-3 text-left font-medium">{ta.when}</th>
                <th className="px-2 py-3 text-left font-medium">{ta.actor}</th>
                <th className="px-2 py-3 text-left font-medium">{ta.action}</th>
                <th className="px-4 py-3 text-left font-medium" />
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-border/60 last:border-0">
                  <td className="whitespace-nowrap px-4 py-2.5 text-xs text-muted-foreground">
                    {formatDateTime(row.at, locale)}
                  </td>
                  <td className="px-2">{row.actor ?? "—"}</td>
                  <td className="px-2 font-mono text-xs">{row.action}</td>
                  <td className="max-w-xs truncate px-4 font-mono text-[11px] text-muted-foreground">
                    {row.meta}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
