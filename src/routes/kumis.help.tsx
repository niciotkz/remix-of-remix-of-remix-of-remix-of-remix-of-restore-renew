import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Download, FileText, RotateCcw, ShieldCheck } from "lucide-react";
import { useState } from "react";

import {
  CallButton,
  KumisEyebrow,
  KumisFooter,
  KumisHeader,
  kumisFrame,
  kumisOutline,
  kumisPrimary,
} from "@/components/kumis/kumis-chrome";
import { getKumis, incidents, type Incident } from "@/content/kumis";
import { useI18n } from "@/lib/i18n";
import { lmsStrings } from "@/lms/strings";
import { cn } from "@/lib/utils";

// Victim help: a plan and a statement draft built in the browser. Nothing typed here is sent
// or stored, so the page also works with no server at all.
export const Route = createFileRoute("/kumis/help")({
  staticData: { chrome: "bare" },
  head: ({ match }) => ({
    meta: [
      { title: lmsStrings[match.context.locale].kumis.help.metaTitle },
      { name: "description", content: lmsStrings[match.context.locale].kumis.help.lead },
    ],
  }),
  component: HelpPage,
});

const field =
  "mt-2 w-full rounded-xl border border-input bg-card px-4 text-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/40";

function HelpPage() {
  const { lms, locale } = useI18n();
  const k = lms.kumis.help;
  const c = getKumis(locale);
  const [incident, setIncident] = useState<Incident>("money");
  const [completed, setCompleted] = useState<number[]>([]);
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [details, setDetails] = useState("");
  const [statement, setStatement] = useState("");
  const [copied, setCopied] = useState(false);
  const steps = [...c.recovery[incident], ...c.recoveryCommon];

  function choose(next: Incident) {
    setIncident(next);
    setCompleted([]);
    setStatement("");
  }

  function download() {
    const url = URL.createObjectURL(new Blob([statement], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = k.fileName;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <KumisHeader />
      <main className={cn(kumisFrame, "py-10 md:py-14")}>
        <KumisEyebrow tone="danger">{k.eyebrow}</KumisEyebrow>
        <h1 className="type-title mt-3">{k.title}</h1>
        <p className="mt-4 max-w-2xl text-xl leading-relaxed text-muted-foreground">{k.lead}</p>

        <div className="mt-8 rounded-2xl border-l-4 border-destructive bg-destructive/5 p-5">
          <p className="text-lg font-bold">{k.danger}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <CallButton number="102" label={lms.kumis.firstAid.call102} primary />
            <CallButton number="112" label={lms.kumis.firstAid.call112} />
          </div>
        </div>

        <h2 className="mt-10 font-display text-2xl font-bold">{k.what}</h2>
        <div className="mt-4 flex flex-wrap gap-3" role="group" aria-label={k.what}>
          {incidents.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={incident === id}
              onClick={() => choose(id)}
              className={cn(
                "press min-h-12 rounded-xl px-5 py-3 text-left text-base font-semibold",
                incident === id
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-foreground hover:bg-secondary",
              )}
            >
              {c.incidents[id]}
            </button>
          ))}
        </div>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-2">
          <section>
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-bold">{k.plan}</h2>
              <span className="shrink-0 text-base tabular-nums text-muted-foreground">
                {k.done(completed.length, steps.length)}
              </span>
            </div>
            <ol className="mt-4 divide-y divide-border">
              {steps.map((step, index) => {
                const done = completed.includes(index);
                return (
                  <li key={`${incident}-${index}`}>
                    <label className="flex cursor-pointer gap-4 py-5">
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={(event) =>
                          setCompleted((current) =>
                            event.target.checked
                              ? [...current, index]
                              : current.filter((item) => item !== index),
                          )
                        }
                        className="mt-1 size-6 shrink-0 accent-[var(--primary)]"
                      />
                      <span
                        className={cn(
                          "text-lg leading-relaxed",
                          done && "text-muted-foreground line-through",
                        )}
                      >
                        {step}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="min-w-0 border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
              <FileText className="size-6" aria-hidden />
              {k.draft}
            </h2>
            <p className="mt-3 flex gap-2 text-base leading-relaxed text-muted-foreground">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-success" aria-hidden />
              {k.draftNote}
            </p>
            {k.statementLanguage && (
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                {k.statementLanguage}
              </p>
            )}
            <form
              className="mt-6 space-y-5"
              onSubmit={(event) => {
                event.preventDefault();
                setCopied(false);
                setStatement(
                  k.statement({
                    category: getKumis(k.statementLocale).incidents[incident],
                    date,
                    amount,
                    details,
                  }),
                );
              }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-base font-semibold">
                  {k.date}
                  <input
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className={cn(field, "min-h-12")}
                  />
                </label>
                <label className="block text-base font-semibold">
                  {k.amount}
                  <input
                    inputMode="decimal"
                    value={amount}
                    maxLength={20}
                    onChange={(event) => setAmount(event.target.value.replace(/[^\d\s.,]/g, ""))}
                    className={cn(field, "min-h-12")}
                  />
                </label>
              </div>
              <label className="block text-base font-semibold">
                {k.details}
                <textarea
                  value={details}
                  rows={5}
                  maxLength={3000}
                  placeholder={k.detailsPlaceholder}
                  onChange={(event) => setDetails(event.target.value)}
                  className={cn(field, "py-3 leading-relaxed font-normal")}
                />
              </label>
              <button type="submit" className={kumisPrimary}>
                {k.make}
              </button>
            </form>

            {statement && (
              <div className="mt-8">
                <pre className="max-h-[28rem] overflow-auto whitespace-pre-wrap rounded-2xl border border-border bg-card p-5 font-sans text-base leading-relaxed">
                  {statement}
                </pre>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      void navigator.clipboard.writeText(statement).then(() => setCopied(true))
                    }
                    className={kumisOutline}
                  >
                    {copied ? (
                      <Check className="size-5" aria-hidden />
                    ) : (
                      <Copy className="size-5" aria-hidden />
                    )}
                    {copied ? k.copied : k.copy}
                  </button>
                  <button type="button" onClick={download} className={kumisOutline}>
                    <Download className="size-5" aria-hidden />
                    {k.download}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStatement("");
                      setDate("");
                      setAmount("");
                      setDetails("");
                      setCompleted([]);
                    }}
                    className={kumisOutline}
                  >
                    <RotateCcw className="size-5" aria-hidden />
                    {k.reset}
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
      <KumisFooter />
    </div>
  );
}
