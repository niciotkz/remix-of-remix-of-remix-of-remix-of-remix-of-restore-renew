import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { Bell, CheckCheck } from "lucide-react";

import { Empty, PageHeader } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useLms } from "@/lms/client";
import { formatRelative } from "@/lms/format";
import { achievementIcons, type AchievementKey } from "@/lms/gamification";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/notifications")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: () => rpc("social.notifications"),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "notifications")} | Proto AI` }],
  }),
  component: NotificationsPage,
});

function NotificationsPage() {
  const { lms } = useI18n();
  const items = Route.useLoaderData();
  const { refresh } = useLms();
  const router = useRouter();
  const describe = (kind: string, params: Record<string, string | number>) => {
    if (kind === "achievement") {
      const key = String(params["key"] ?? "") as AchievementKey;
      return `${achievementIcons[key] ?? "🏅"} ${lms.achievements.items[key]?.[0] ?? key}`;
    }
    return lms.notifications.kinds[kind]?.(params) ?? kind;
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title={lms.notifications.title}
        actions={
          items.some((item) => !item.readAt) && (
            <Button
              variant="outline"
              onClick={async () => {
                await rpc("social.readNotifications", {});
                await refresh();
                await router.invalidate();
              }}
            >
              <CheckCheck />
              {lms.notifications.markAll}
            </Button>
          )
        }
      />
      {items.length === 0 ? (
        <Empty icon={<Bell className="size-6" />}>{lms.notifications.empty}</Empty>
      ) : (
        <ul className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {items.map((item) => (
            <li
              key={item.id}
              className={cn("border-b border-border last:border-0", !item.readAt && "bg-primary/5")}
            >
              <Link
                to={item.link ?? "/dashboard"}
                onClick={() => void rpc("social.readNotifications", { id: item.id })}
                className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-secondary/50"
              >
                <span
                  className={cn(
                    "size-2 shrink-0 rounded-full",
                    item.readAt ? "bg-transparent" : "bg-primary",
                  )}
                />
                <span className="min-w-0 flex-1 text-sm text-foreground">
                  {describe(item.kind, item.params)}
                </span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {formatRelative(item.createdAt, lms)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
