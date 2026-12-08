import {
  Cloud,
  FileArchive,
  FileText,
  FolderGit2,
  Github,
  Presentation,
  Video,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

import { Avatar, Empty, Panel } from "@/components/lms/ui";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { trackLessons } from "@/lms/course";
import {
  formatDuration,
  handinCount,
  handinFileUrl,
  handinSteps,
  type Handin,
  type HandinFile,
  type HandinLink,
} from "@/lms/handin";
import { formatDay } from "@/lms/format";
import type { RpcOutput } from "@/lms/rpc";

type Repo = { stars: number; language: string | null; pushedAt: string | null } | "missing";

// Public repository facts straight from the GitHub API; private or unknown repositories show as "missing".
function useRepo(url: string) {
  const [repo, setRepo] = useState<Repo | null>(null);
  useEffect(() => {
    const path = url.replace("https://github.com/", "");
    if (!url || path.split("/").length !== 2) return;
    let alive = true;
    fetch(`https://api.github.com/repos/${path}`, {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((response) => (response.ok ? response.json() : null))
      .then(
        (
          data: {
            stargazers_count?: number;
            language?: string | null;
            pushed_at?: string | null;
          } | null,
        ) => {
          if (!alive) return;
          setRepo(
            data
              ? {
                  stars: data.stargazers_count ?? 0,
                  language: data.language ?? null,
                  pushedAt: data.pushed_at ?? null,
                }
              : "missing",
          );
        },
      )
      .catch(() => alive && setRepo("missing"));
    return () => {
      alive = false;
    };
  }, [url]);
  return repo;
}

function RepoLink({ url }: { url: string }) {
  const { lms, locale } = useI18n();
  const tp = lms.teach.group.projects;
  const repo = useRepo(url);
  if (!url) return <span className="text-xs text-muted-foreground">{tp.noRepo}</span>;
  return (
    <span className="block min-w-0">
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-1.5 truncate text-xs font-medium text-primary hover:underline"
      >
        <FolderGit2 className="size-4 shrink-0" />
        {url.replace("https://github.com/", "")}
      </a>
      {repo && (
        <span className="mt-0.5 block text-[11px] text-muted-foreground">
          {repo === "missing"
            ? tp.private
            : [
                tp.stars(repo.stars),
                repo.language,
                repo.pushedAt ? tp.pushed(formatDay(repo.pushedAt, locale)) : null,
              ]
                .filter(Boolean)
                .join(" · ")}
        </span>
      )}
    </span>
  );
}

const handinIcons: Record<HandinLink | HandinFile, LucideIcon> = {
  github: Github,
  code: FileArchive,
  deploy: Cloud,
  slides: Presentation,
  video: Video,
  report: FileText,
};

const handinParts = ["github", "code", "deploy", "slides", "video", "report"] as const;

// The student's РК2 hand-in: steps done, then one button per link or file; missing ones stay grey.
function HandinCell({ handin, userId }: { handin: Handin; userId: string }) {
  const { lms } = useI18n();
  const h = lms.handin;
  const done = handinCount(handin);
  const title = (part: (typeof handinParts)[number]) =>
    part === "code" ? h.zipLabel : h.steps[part === "github" ? "github" : part].title;
  return (
    <span className="block">
      <span
        className={cn(
          "whitespace-nowrap text-xs font-semibold",
          done === handinSteps.length
            ? "text-success"
            : done > 0
              ? "text-primary"
              : "text-muted-foreground",
        )}
      >
        {done === 0 && !handin.github && !handin.deploy ? h.none : h.of(done, handinSteps.length)}
      </span>
      <span className="mt-1 flex gap-1">
        {handinParts.map((part) => {
          const Icon = handinIcons[part];
          const value = handin[part];
          const href = !value
            ? null
            : part === "github" || part === "deploy"
              ? (value as string)
              : handinFileUrl(part, userId);
          const label = title(part);
          return href ? (
            <a
              key={part}
              href={href}
              target="_blank"
              rel="noreferrer"
              title={label}
              aria-label={label}
              className="press grid size-7 place-items-center rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Icon className="size-3.5" />
            </a>
          ) : (
            <span
              key={part}
              title={`${label}: ${h.todo}`}
              className="grid size-7 place-items-center rounded-lg bg-muted text-muted-foreground/50"
            >
              <Icon className="size-3.5" />
            </span>
          );
        })}
      </span>
      {handin.video?.duration ? (
        <span className="mt-1 block text-[11px] text-muted-foreground">
          {h.duration}: {formatDuration(handin.video.duration)}
        </span>
      ) : null}
    </span>
  );
}

const noveltyTone = (value: number | null) =>
  value === null
    ? "text-muted-foreground"
    : value >= 70
      ? "text-success"
      : value >= 40
        ? "text-chart-4"
        : "text-destructive";

export function ProjectsPanel({
  rows,
  trackId,
}: {
  rows: RpcOutput<"groups.projects">;
  trackId: string;
}) {
  const { lms } = useI18n();
  const tp = lms.teach.group.projects;
  const stages = lms.campus.projects.stages as Record<string, string>;
  const total = trackLessons(trackId).length;
  return (
    <Panel title={tp.title}>
      <p className="-mt-2 mb-4 text-xs text-muted-foreground">{tp.hint}</p>
      {rows.length === 0 ? (
        <Empty icon="👥">{tp.empty}</Empty>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[54rem] text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="py-2 text-left font-medium">{tp.student}</th>
                <th className="px-2 py-2 text-left font-medium">{tp.project}</th>
                <th className="px-2 py-2 text-center font-medium">{tp.novelty}</th>
                <th className="px-2 py-2 text-left font-medium">{tp.repo}</th>
                <th className="px-2 py-2 text-left font-medium">{lms.handin.column}</th>
                <th className="px-2 py-2 text-left font-medium">{tp.progress}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((member) => {
                const projects = member.projects.length > 0 ? member.projects : [null];
                return projects.map((project, index) => (
                  <tr
                    key={`${member.id}-${project?.id ?? "none"}`}
                    className={cn(
                      "align-top",
                      index === projects.length - 1 && "border-b border-border/60 last:border-0",
                    )}
                  >
                    <td className="py-2.5 pr-2">
                      {index === 0 && (
                        <span className="flex items-center gap-2.5">
                          <Avatar name={member.name} hue={member.hue} size={32} />
                          <span className="min-w-0">
                            <span className="block truncate font-medium text-foreground">
                              {member.name}
                            </span>
                            <span className="block truncate text-xs text-muted-foreground">
                              {member.email}
                            </span>
                          </span>
                        </span>
                      )}
                    </td>
                    <td className="px-2 py-2.5">
                      {project ? (
                        <>
                          <span className="block font-medium text-foreground">{project.title}</span>
                          <span className="text-xs text-muted-foreground">
                            {stages[project.stage] ?? project.stage}
                          </span>
                        </>
                      ) : (
                        <span className="text-xs text-muted-foreground">{tp.noProject}</span>
                      )}
                    </td>
                    <td className="px-2 py-2.5 text-center">
                      {project && (
                        <span
                          className={cn(
                            "font-display text-lg font-bold",
                            noveltyTone(project.novelty),
                          )}
                        >
                          {project.novelty ?? (
                            <span className="text-xs font-normal">{tp.notChecked}</span>
                          )}
                        </span>
                      )}
                    </td>
                    <td className="max-w-56 px-2 py-2.5">
                      {project && <RepoLink url={project.repoUrl || member.handin.github} />}
                    </td>
                    <td className="px-2 py-2.5">
                      {index === 0 && <HandinCell handin={member.handin} userId={member.id} />}
                    </td>
                    <td className="px-2 py-2.5 text-xs">
                      {index === 0 && (
                        <>
                          <span className="block text-foreground">
                            {tp.lessons(member.lessons, total)}
                          </span>
                          <span className="text-muted-foreground">
                            {tp.points(member.points, member.graded)}
                          </span>
                        </>
                      )}
                    </td>
                  </tr>
                ));
              })}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}
