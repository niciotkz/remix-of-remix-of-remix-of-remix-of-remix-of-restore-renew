import { createFileRoute, Link } from "@tanstack/react-router";
import { Crown } from "lucide-react";
import { z } from "zod";

import { Avatar, Empty, PageHeader } from "@/components/lms/ui";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { levelOf } from "@/lms/gamification";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/leaderboard")({
  validateSearch: z.object({ group: z.string().optional() }),
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loaderDeps: ({ search }) => ({ group: search.group }),
  loader: ({ deps }) => rpc("learn.leaderboard", deps.group ? { groupId: deps.group } : {}),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "leaderboard")} | Proto AI` }],
  }),
  component: LeaderboardPage,
});

const podium = [
  "from-chart-4 to-[oklch(0.7_0.15_60)]",
  "from-slate-300 to-slate-400",
  "from-[oklch(0.7_0.12_50)] to-[oklch(0.55_0.12_45)]",
];

function LeaderboardPage() {
  const { lms } = useI18n();
  const data = Route.useLoaderData();
  const me = Route.useRouteContext({ select: (context) => context.lms.user?.id });
  const top = data.rows.slice(0, 3);

  return (
    <div className="space-y-6">
      <PageHeader title={lms.leaderboard.title} subtitle={lms.leaderboard.subtitle} />
      {data.groups.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {data.groups.map((group) => (
            <Link
              key={group.id}
              to="/leaderboard"
              search={{ group: group.id }}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm",
                data.groupId === group.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground",
              )}
            >
              {group.name}
            </Link>
          ))}
        </div>
      )}
      {data.rows.length === 0 ? (
        <Empty icon="🏁">{lms.leaderboard.empty}</Empty>
      ) : (
        <>
          <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-3">
            {[top[1], top[0], top[2]].map((row, i) =>
              row ? (
                <div
                  key={row.id}
                  className={cn(
                    "flex flex-col items-center rounded-3xl border border-border bg-card p-5 text-center shadow-sm",
                    i === 1 && "sm:-translate-y-4 sm:shadow-xl sm:shadow-primary/10",
                  )}
                >
                  <div className="relative">
                    <Avatar name={row.name} hue={row.hue} size={i === 1 ? 76 : 60} />
                    <span
                      className={cn(
                        "absolute -bottom-2 left-1/2 flex size-7 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white shadow",
                        podium[i === 1 ? 0 : i === 0 ? 1 : 2],
                      )}
                    >
                      {i === 1 ? <Crown className="size-3.5" /> : i === 0 ? 2 : 3}
                    </span>
                  </div>
                  <p className="mt-4 font-display font-bold text-foreground">{row.name}</p>
                  <p className="font-mono text-sm text-primary">{row.xp} XP</p>
                  <p className="text-xs text-muted-foreground">
                    {lms.levels[levelOf(row.xp).level - 1]}
                  </p>
                </div>
              ) : (
                <div key={i} />
              ),
            )}
          </div>
          <ol className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            {data.rows.map((row, i) => (
              <li
                key={row.id}
                className={cn(
                  "flex items-center gap-4 border-b border-border px-4 py-3 last:border-0",
                  row.id === me && "bg-primary/10",
                )}
              >
                <span className="w-6 text-center font-display font-bold text-muted-foreground">
                  {i + 1}
                </span>
                <Avatar name={row.name} hue={row.hue} size={34} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium text-foreground">
                    {row.name}
                    {row.id === me && (
                      <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-[10px] text-primary-foreground">
                        {lms.leaderboard.you}
                      </span>
                    )}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {lms.level(levelOf(row.xp).level)} · {row.lessons} {lms.leaderboard.lessons}
                  </span>
                </span>
                <span className="font-mono text-sm font-semibold text-foreground">{row.xp} XP</span>
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  );
}
