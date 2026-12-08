import { createFileRoute } from "@tanstack/react-router";
import { Lock } from "lucide-react";

import { PageHeader } from "@/components/lms/ui";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { formatFullDate } from "@/lms/format";
import { ACHIEVEMENTS, achievementIcons } from "@/lms/gamification";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/achievements")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: () => rpc("learn.achievements"),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "achievements")} | Proto AI` }],
  }),
  component: AchievementsPage,
});

function AchievementsPage() {
  const { lms, locale } = useI18n();
  const owned = new Map(Route.useLoaderData().map((row) => [row.key, row.awarded_at]));
  return (
    <div className="space-y-6">
      <PageHeader title={lms.achievements.title} subtitle={lms.achievements.subtitle} />
      <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
        <span className="font-display text-4xl font-extrabold text-primary">{owned.size}</span>
        <div className="flex-1">
          <p className="font-medium">{lms.achievements.earned(owned.size, ACHIEVEMENTS.length)}</p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-chart-5"
              style={{ width: `${(owned.size / ACHIEVEMENTS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS.map((key) => {
          const at = owned.get(key);
          const [title, text] = lms.achievements.items[key];
          return (
            <div
              key={key}
              className={cn(
                "relative overflow-hidden rounded-2xl border p-5 transition-all",
                at
                  ? "border-primary/30 bg-gradient-to-br from-primary/10 via-card to-chart-5/10 shadow-md"
                  : "border-dashed border-border bg-card",
              )}
            >
              <span
                className={cn(
                  "flex size-14 items-center justify-center rounded-2xl text-3xl",
                  at ? "bg-white shadow-md dark:bg-white/10" : "bg-muted grayscale",
                )}
              >
                {at ? achievementIcons[key] : <Lock className="size-6 text-muted-foreground" />}
              </span>
              <p
                className={cn(
                  "mt-4 font-display text-lg font-bold",
                  at ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {title}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              <p className="mt-3 text-xs font-medium text-primary">
                {at ? formatFullDate(at, locale) : lms.achievements.locked}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
