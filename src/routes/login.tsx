import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { ArrowRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { AuthLayout, Field, inputClass } from "@/components/lms/auth-layout";
import { GoogleButton, OrDivider } from "@/components/lms/google-button";
import { Avatar, RoleBadge } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { errorText, forgetLmsStatus } from "@/lms/client";
import { homeFor, safeNext } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import type { Role } from "@/lms/types";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/login")({
  validateSearch: z.object({ next: z.string().optional() }),
  staticData: { chrome: "bare" },
  loader: async ({ context }) => (context.lms.demo ? await rpc("auth.demoAccounts") : []),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "login")} | Proto AI` }],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { lms, locale } = useI18n();
  const accounts = Route.useLoaderData();
  const { next } = Route.useSearch();
  const { lms: status } = Route.useRouteContext();
  const router = useRouter();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  async function finish(task: () => Promise<{ role: Role }>, key: string) {
    setBusy(key);
    setError(null);
    try {
      const { role } = await task();
      forgetLmsStatus();
      await router.invalidate();
      await navigate({ to: safeNext(next, homeFor(role)) });
    } catch (caught) {
      setError(errorText(lms, caught));
    } finally {
      setBusy(null);
    }
  }

  if (status.backend === "offline") {
    return (
      <AuthLayout>
        <h1 className="font-display text-3xl font-bold tracking-tight">{lms.auth.loginTitle}</h1>
        <p className="mt-3 text-muted-foreground">{lms.auth.offline}</p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">
        {lms.auth.loginTitle}
      </h1>
      <p className="mt-2 text-muted-foreground">{lms.auth.loginText}</p>
      {status.google && (
        <div className="mt-8">
          <GoogleButton
            clientId={status.google}
            locale={locale}
            mode="signin"
            onCredential={(credential) =>
              void finish(() => rpc("auth.google", { credential, locale }), "google")
            }
            onError={() => setError(lms.errors.google_invalid)}
          />
          <OrDivider label={lms.auth.orEmail} />
        </div>
      )}
      <form
        className={status.google ? "space-y-4" : "mt-8 space-y-4"}
        onSubmit={(event) => {
          event.preventDefault();
          void finish(() => rpc("auth.login", { email, password }), "form");
        }}
      >
        <Field label={lms.auth.email}>
          <input
            className={inputClass}
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Field>
        <Field label={lms.auth.password}>
          <input
            className={inputClass}
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Field>
        {error && (
          <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>
        )}
        <Button type="submit" size="lg" className="h-11 w-full rounded-xl" disabled={busy !== null}>
          {busy === "form" ? <Loader2 className="animate-spin" /> : <ArrowRight />}
          {lms.auth.signIn}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        {lms.auth.noAccount}{" "}
        <Link to="/register" search={{}} className="font-medium text-primary hover:underline">
          {lms.auth.signUp}
        </Link>
      </p>

      {accounts.length > 0 && (
        <div className="mt-8 rounded-2xl border border-primary/20 bg-secondary/40 p-4">
          <p className="font-display text-sm font-semibold text-foreground">{lms.auth.demoTitle}</p>
          <p className="text-xs text-muted-foreground">{lms.auth.demoText}</p>
          <div className="mt-3 grid gap-1.5">
            {accounts.slice(0, 10).map((account) => (
              <button
                key={account.id}
                type="button"
                disabled={busy !== null}
                onClick={() =>
                  void finish(() => rpc("auth.demoLogin", { userId: account.id }), account.id)
                }
                className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-card px-3 py-2 text-left transition-colors hover:border-primary/50 hover:bg-card/80"
              >
                <Avatar name={account.name} hue={account.hue} size={32} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-foreground">
                    {account.name}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {account.title}
                  </span>
                </span>
                {busy === account.id ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <RoleBadge role={account.role} />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </AuthLayout>
  );
}
