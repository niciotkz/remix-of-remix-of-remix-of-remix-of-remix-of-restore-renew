import { createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
import { KeyRound, Lock, LockOpen, UserPlus } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { Avatar, PageHeader, Panel } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAction } from "@/lms/client";
import { formatRelative } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import type { Role } from "@/lms/types";
import { titleWord } from "@/lms/strings/titles";

const roles = ["all", "student", "faculty", "admin"] as const;

export const Route = createFileRoute("/admin/users")({
  validateSearch: z.object({ q: z.string().optional(), role: z.enum(roles).optional() }),
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href, ["admin"]);
  },
  loaderDeps: ({ search }) => ({ q: search.q ?? "", role: search.role ?? "all" }),
  loader: ({ deps }) => rpc("admin.users", { query: deps.q, role: deps.role }),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "users")} | Proto AI` }],
  }),
  component: UsersPage,
});

function UsersPage() {
  const { lms } = useI18n();
  const rows = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = useNavigate();
  const router = useRouter();
  const run = useAction();
  const me = Route.useRouteContext({ select: (context) => context.lms.user?.id });
  const ta = lms.teach.admin;
  const [query, setQuery] = useState(search.q ?? "");
  const [form, setForm] = useState({ name: "", email: "", role: "student" as Role });
  const [secret, setSecret] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={lms.nav.admin} title={lms.nav.users} />
      {secret && (
        <p className="rounded-xl border border-chart-4/40 bg-chart-4/10 px-4 py-3 font-medium">
          {ta.tempPassword(secret)}
        </p>
      )}
      <Panel title={ta.newUser}>
        <form
          className="flex flex-wrap items-end gap-3"
          onSubmit={async (event) => {
            event.preventDefault();
            const made = await run(() => rpc("admin.createUser", { ...form, groupId: null }));
            if (made) {
              setSecret(made.password);
              setForm({ name: "", email: "", role: "student" });
              await router.invalidate();
            }
          }}
        >
          <input
            required
            minLength={2}
            placeholder={lms.auth.name}
            value={form.name}
            onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
            className="h-10 min-w-40 flex-1 rounded-xl border border-input bg-background px-3"
          />
          <input
            required
            type="email"
            placeholder={lms.auth.email}
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
            className="h-10 min-w-40 flex-1 rounded-xl border border-input bg-background px-3"
          />
          <select
            value={form.role}
            onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value as Role }))}
            className="h-10 rounded-xl border border-input bg-background px-3"
          >
            {(["student", "faculty", "admin"] as const).map((role) => (
              <option key={role} value={role}>
                {lms.roles[role]}
              </option>
            ))}
          </select>
          <Button type="submit" className="h-10">
            <UserPlus />
            {ta.create}
          </Button>
        </form>
      </Panel>
      <div className="flex flex-wrap items-center gap-2">
        <form
          className="min-w-56 flex-1"
          onSubmit={(event) => {
            event.preventDefault();
            void navigate({ to: "/admin/users", search: { q: query, role: search.role } });
          }}
        >
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={ta.search}
            className="h-10 w-full rounded-xl border border-input bg-background px-3"
          />
        </form>
        {roles.map((role) => (
          <button
            key={role}
            type="button"
            onClick={() => void navigate({ to: "/admin/users", search: { q: search.q, role } })}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm",
              (search.role ?? "all") === role
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground",
            )}
          >
            {role === "all" ? lms.actions.all : lms.roles[role]}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-xs text-muted-foreground">
              <th className="px-4 py-3 text-left font-medium">{lms.auth.name}</th>
              <th className="px-2 py-3 text-left font-medium">{ta.role}</th>
              <th className="px-2 py-3 text-left font-medium">{ta.groupsCol}</th>
              <th className="px-2 py-3 text-left font-medium">{ta.lastSeen}</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.id}
                className={cn(
                  "border-b border-border/60 last:border-0",
                  row.blocked && "opacity-50",
                )}
              >
                <td className="px-4 py-2.5">
                  <span className="flex items-center gap-2.5">
                    <Avatar name={row.name} hue={row.hue} size={32} />
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{row.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {row.email}
                      </span>
                    </span>
                  </span>
                </td>
                <td className="px-2">
                  <select
                    value={row.role}
                    disabled={row.id === me}
                    onChange={async (event) => {
                      if (
                        await run(
                          () =>
                            rpc("admin.updateUser", {
                              id: row.id,
                              role: event.target.value as Role,
                              blocked: Boolean(row.blocked),
                            }),
                          lms.actions.saved,
                        )
                      ) {
                        await router.invalidate();
                      }
                    }}
                    className="h-8 rounded-lg border border-input bg-background px-2 text-xs"
                  >
                    {(["student", "faculty", "admin"] as const).map((role) => (
                      <option key={role} value={role}>
                        {lms.roles[role]}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="max-w-48 truncate px-2 text-xs text-muted-foreground">
                  {row.groups ?? "—"}
                </td>
                <td className="px-2 text-xs text-muted-foreground">
                  {row.last_seen_at ? formatRelative(row.last_seen_at, lms) : ta.never}
                </td>
                <td className="px-4 text-right">
                  <span className="flex justify-end gap-1">
                    <button
                      type="button"
                      title={ta.resetPassword}
                      onClick={async () => {
                        const result = await run(() => rpc("admin.resetPassword", { id: row.id }));
                        if (result) setSecret(result.password);
                      }}
                      className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
                    >
                      <KeyRound className="size-4" />
                    </button>
                    {row.id !== me && (
                      <button
                        type="button"
                        title={row.blocked ? ta.unblock : ta.block}
                        onClick={async () => {
                          if (
                            await run(() =>
                              rpc("admin.updateUser", {
                                id: row.id,
                                role: row.role,
                                blocked: !row.blocked,
                              }),
                            )
                          )
                            await router.invalidate();
                        }}
                        className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      >
                        {row.blocked ? (
                          <LockOpen className="size-4" />
                        ) : (
                          <Lock className="size-4" />
                        )}
                      </button>
                    )}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
