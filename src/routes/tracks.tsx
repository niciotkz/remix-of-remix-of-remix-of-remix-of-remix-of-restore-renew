import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, FlaskConical, GraduationCap, Layers, Rocket } from "lucide-react";

import { PageHeader } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAction, useLms } from "@/lms/client";
import { rpc } from "@/lms/rpc";
import { parseLocale } from "@/lib/locale";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/tracks")({
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "tracks")} | Proto AI` }],
  }),
  component: TracksPage,
});

const icons = { full: Layers, science: FlaskConical, startup: Rocket, faculty: GraduationCap };
const tones = {
  full: "from-primary to-chart-5",
  science: "from-chart-2 to-primary",
  startup: "from-chart-4 to-[oklch(0.62_0.2_30)]",
  faculty: "from-chart-5 to-[oklch(0.55_0.2_330)]",
};

function TracksPage() {
  const { lms, content } = useI18n();
  const { status, refresh } = useLms();
  const run = useAction();
  const user = status.user;

  return (
    <div className="space-y-6">
      <PageHeader title={lms.tracks.title} subtitle={lms.tracks.subtitle} />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {content.tracks.map((track) => {
          const Icon = icons[track.id];
          const modules = content.modules.filter((mod) => track.moduleIds.includes(mod.id));
          const hours = modules.reduce((sum, mod) => sum + mod.hours, 0);
          const current = user?.trackId === track.id;
          return (
            <div
              key={track.id}
              className={cn(
                "relative flex flex-col overflow-hidden rounded-3xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-xl",
                current ? "border-primary ring-2 ring-primary/30" : "border-border",
              )}
            >
              <span
                className={cn(
                  "flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg",
                  tones[track.id],
                )}
              >
                <Icon className="size-6" />
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground">
                {track.title}
              </h2>
              <p className="text-sm font-medium text-primary">{track.short}</p>
              <p className="mt-2 text-sm text-muted-foreground">{track.description}</p>
              <p className="mt-2 text-xs text-muted-foreground">{track.audience}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {modules.map((mod) => (
                  <Link
                    key={mod.id}
                    to="/module/$moduleId"
                    params={{ moduleId: mod.id }}
                    className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground hover:bg-accent"
                  >
                    {mod.code}
                  </Link>
                ))}
                <span className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">
                  {lms.tracks.hours(hours)}
                </span>
              </div>
              <div className="mt-auto pt-6">
                {current ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    <Check className="size-4" />
                    {lms.tracks.current}
                  </span>
                ) : user ? (
                  <Button
                    variant="outline"
                    onClick={async () => {
                      const done = await run(
                        () =>
                          rpc("auth.updateProfile", {
                            name: user.name,
                            title: user.title,
                            locale: parseLocale(user.locale),
                            trackId: track.id,
                            hue: user.hue,
                          }),
                        lms.tracks.chosen,
                      );
                      if (done) await refresh();
                    }}
                  >
                    {lms.tracks.choose}
                  </Button>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
