import { createFileRoute, useRouter } from "@tanstack/react-router";
import { KeyRound, Save, Users } from "lucide-react";
import { useState } from "react";

import { Avatar, PageHeader, Panel, RoleBadge } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { saveLocale } from "@/lib/locale";
import { useAction, useLms } from "@/lms/client";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { localeTitles, locales, parseLocale } from "@/lib/locale";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/profile")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: () => rpc("groups.mine"),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "profile")} | Proto AI` }],
  }),
  component: ProfilePage,
});

const hues = [220, 255, 285, 320, 350, 20, 45, 150, 175, 200];

function ProfilePage() {
  const { lms } = useI18n();
  const groups = Route.useLoaderData();
  const { status, refresh } = useLms();
  const router = useRouter();
  const run = useAction();
  const user = status.user;
  const [form, setForm] = useState({
    name: user?.name ?? "",
    title: user?.title ?? "",
    hue: user?.hue ?? 220,
    locale: parseLocale(user?.locale),
  });
  const [passwords, setPasswords] = useState({ current: "", next: "" });
  const [code, setCode] = useState("");
  const p = lms.profile;
  if (!user) return null;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader title={p.title} subtitle={p.subtitle} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_18rem]">
        <Panel>
          <form
            className="space-y-4"
            onSubmit={async (event) => {
              event.preventDefault();
              const done = await run(
                () => rpc("auth.updateProfile", { ...form, trackId: user.trackId }),
                lms.actions.saved,
              );
              if (done) {
                saveLocale(form.locale);
                await refresh();
              }
            }}
          >
            <div className="flex items-center gap-4">
              <Avatar name={form.name || user.name} hue={form.hue} size={64} />
              <div>
                <p className="font-display text-lg font-bold">{form.name || user.name}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
                <RoleBadge role={user.role} />
              </div>
            </div>
            <label className="block">
              <span className="text-sm font-medium">{p.name}</span>
              <input
                required
                minLength={2}
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                className="mt-1 h-10 w-full rounded-xl border border-input bg-background px-3"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium">{p.titleField}</span>
              <input
                value={form.title}
                placeholder={p.titlePlaceholder}
                onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
                className="mt-1 h-10 w-full rounded-xl border border-input bg-background px-3"
              />
            </label>
            <div>
              <span className="text-sm font-medium">{p.color}</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {hues.map((hue) => (
                  <button
                    key={hue}
                    type="button"
                    aria-label={String(hue)}
                    onClick={() => setForm((prev) => ({ ...prev, hue }))}
                    className={`size-8 rounded-full transition-transform hover:scale-110 ${form.hue === hue ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""}`}
                    style={{
                      background: `linear-gradient(135deg, oklch(0.68 0.16 ${hue}), oklch(0.5 0.19 ${(hue + 45) % 360}))`,
                    }}
                  />
                ))}
              </div>
            </div>
            <label className="block">
              <span className="text-sm font-medium">{p.language}</span>
              <select
                value={form.locale}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    locale: parseLocale(event.target.value),
                  }))
                }
                className="mt-1 h-10 rounded-xl border border-input bg-background px-3"
              >
                {locales.map((value) => (
                  <option key={value} value={value} lang={value}>
                    {localeTitles[value]}
                  </option>
                ))}
              </select>
            </label>
            <Button type="submit">
              <Save />
              {lms.actions.save}
            </Button>
          </form>
        </Panel>

        <div className="space-y-6">
          <Panel title={p.groups}>
            <ul className="space-y-2 text-sm">
              {[...groups.learning, ...groups.teaching].map((group) => (
                <li key={group.id} className="flex items-center gap-2">
                  <Users className="size-4 text-primary" />
                  {group.name}
                </li>
              ))}
            </ul>
            <form
              className="mt-4 flex gap-2"
              onSubmit={async (event) => {
                event.preventDefault();
                const joined = await run(() => rpc("groups.join", { code }));
                if (joined) {
                  setCode("");
                  await router.invalidate();
                }
              }}
            >
              <input
                value={code}
                onChange={(event) => setCode(event.target.value.toUpperCase())}
                placeholder={p.joinGroup}
                className="h-9 min-w-0 flex-1 rounded-lg border border-input bg-background px-2 font-mono text-sm uppercase"
              />
              <Button size="sm" type="submit">
                OK
              </Button>
            </form>
          </Panel>
          <Panel title={p.password}>
            <form
              className="space-y-3"
              onSubmit={async (event) => {
                event.preventDefault();
                if (await run(() => rpc("auth.changePassword", passwords), p.changed))
                  setPasswords({ current: "", next: "" });
              }}
            >
              {/* Optional: an account made through Google has no password to type yet. */}
              <input
                type="password"
                autoComplete="current-password"
                placeholder={p.current}
                value={passwords.current}
                onChange={(event) =>
                  setPasswords((prev) => ({ ...prev, current: event.target.value }))
                }
                className="h-10 w-full rounded-xl border border-input bg-background px-3"
              />
              <input
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                placeholder={p.next}
                value={passwords.next}
                onChange={(event) =>
                  setPasswords((prev) => ({ ...prev, next: event.target.value }))
                }
                className="h-10 w-full rounded-xl border border-input bg-background px-3"
              />
              <Button type="submit" variant="outline" className="w-full">
                <KeyRound />
                {p.change}
              </Button>
            </form>
          </Panel>
        </div>
      </div>
    </div>
  );
}
