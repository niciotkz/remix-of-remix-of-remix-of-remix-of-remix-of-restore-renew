import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { GraduationCap, Loader2, Presentation, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { AuthLayout, Field, inputClass } from "@/components/lms/auth-layout";
import { GoogleButton, OrDivider } from "@/components/lms/google-button";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { errorText, forgetLmsStatus } from "@/lms/client";
import { homeFor } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

type PickedRole = "student" | "faculty" | "admin";
const roleIcons = { student: GraduationCap, faculty: Presentation, admin: ShieldCheck } as const;

export const Route = createFileRoute("/register")({
  validateSearch: z.object({
    code: z.string().optional(),
    role: z.enum(["student", "faculty", "admin"]).optional(),
  }),
  staticData: { chrome: "bare" },
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "register")} | Proto AI` }],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const { lms, locale } = useI18n();
  const search = Route.useSearch();
  const { lms: status } = Route.useRouteContext();
  const router = useRouter();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", code: search.code ?? "" });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [role, setRole] = useState<PickedRole>(search.role ?? "student");
  const setup = status.needsSetup;
  const roleText = lms.auth.roles[role];
  const picked = setup ? {} : { role };

  async function finishGoogle(credential: string) {
    setBusy(true);
    setError(null);
    try {
      const code = form.code.trim();
      const { role } = await rpc("auth.google", {
        credential,
        locale,
        ...picked,
        ...(code ? { code } : {}),
      });
      forgetLmsStatus();
      await router.invalidate();
      await navigate({ to: homeFor(role) });
    } catch (caught) {
      setError(errorText(lms, caught));
    } finally {
      setBusy(false);
    }
  }

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }));

  if (status.backend === "offline") {
    return (
      <AuthLayout>
        <h1 className="font-display text-3xl font-bold tracking-tight">{lms.auth.registerTitle}</h1>
        <p className="mt-3 text-muted-foreground">{lms.auth.offline}</p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">
        {setup ? lms.auth.setupTitle : lms.auth.registerTitle}
      </h1>
      <p className="mt-2 text-muted-foreground">
        {setup ? lms.auth.setupText : lms.auth.registerText}
      </p>
      {!setup && (
        <fieldset className="mt-7">
          <legend className="text-sm font-medium text-foreground">{lms.auth.roleTitle}</legend>
          <div className="mt-2 grid grid-cols-3 gap-2" role="radiogroup">
            {(["student", "faculty", "admin"] as const).map((key) => {
              const Icon = roleIcons[key];
              const active = role === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setRole(key)}
                  className={cn(
                    "press flex flex-col items-center gap-1.5 rounded-2xl border px-2 py-3 text-center transition-colors",
                    active
                      ? "border-primary bg-primary/10 text-primary shadow-sm ring-2 ring-primary/20"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-9 place-items-center rounded-xl",
                      active ? "bg-primary text-primary-foreground" : "bg-muted",
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="text-sm font-semibold">{lms.auth.roles[key].label}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-center text-xs text-muted-foreground">{roleText.text}</p>
        </fieldset>
      )}
      {status.google && (
        <div className="mt-6">
          <GoogleButton
            clientId={status.google}
            locale={locale}
            mode="signup"
            onCredential={(credential) => void finishGoogle(credential)}
            onError={() => setError(lms.errors.google_invalid)}
          />
          {!setup && (
            <p className="mt-3 text-center text-xs text-muted-foreground">
              {role === "student" ? lms.auth.googleCode : roleText.hint}
            </p>
          )}
          <OrDivider label={lms.auth.orEmail} />
        </div>
      )}
      <form
        className={status.google ? "space-y-4" : "mt-6 space-y-4"}
        onSubmit={async (event) => {
          event.preventDefault();
          setBusy(true);
          setError(null);
          try {
            const code = form.code.trim();
            const { role } = await rpc("auth.register", {
              name: form.name,
              email: form.email,
              password: form.password,
              locale,
              ...picked,
              ...(code ? { code } : {}),
            });
            forgetLmsStatus();
            await router.invalidate();
            await navigate({ to: homeFor(role) });
          } catch (caught) {
            setError(errorText(lms, caught));
          } finally {
            setBusy(false);
          }
        }}
      >
        <Field label={lms.auth.name}>
          <input
            className={inputClass}
            required
            minLength={2}
            autoComplete="name"
            value={form.name}
            onChange={update("name")}
          />
        </Field>
        <Field label={lms.auth.email}>
          <input
            className={inputClass}
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={update("email")}
          />
        </Field>
        <Field label={lms.auth.password} hint={lms.auth.passwordHint}>
          <input
            className={inputClass}
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={form.password}
            onChange={update("password")}
          />
        </Field>
        {!setup && (
          <Field label={roleText.code} hint={roleText.hint}>
            <input
              className={`${inputClass} font-mono uppercase tracking-widest`}
              required={role !== "student"}
              value={form.code}
              onChange={update("code")}
            />
          </Field>
        )}
        {error && (
          <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>
        )}
        <Button type="submit" size="lg" className="h-11 w-full rounded-xl" disabled={busy}>
          {busy ? <Loader2 className="animate-spin" /> : <Sparkles />}
          {lms.auth.signUp}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        {lms.auth.haveAccount}{" "}
        <Link to="/login" search={{}} className="font-medium text-primary hover:underline">
          {lms.auth.signIn}
        </Link>
      </p>
    </AuthLayout>
  );
}
