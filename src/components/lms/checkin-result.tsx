import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CheckCircle2, Clock, XCircle } from "lucide-react";

import { LogoMark } from "@/components/lms/brand";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { celebrate, errorText } from "@/lms/client";
import { rpc } from "@/lms/rpc";
import type { AttendanceStatus } from "@/lms/types";

export type CheckinOutcome =
  | {
      kind: "ok";
      status: AttendanceStatus;
      already: boolean;
      lessonId: string;
      topic?: string | undefined;
      groupName: string;
      xp: number;
    }
  | { kind: "error"; message: string };

// The big moment on the phone: a green tick and what it was for.
export function CheckinResult({ outcome }: { outcome: CheckinOutcome }) {
  const { lms, content, t } = useI18n();
  if (outcome.kind === "error") {
    return (
      <div className="flex flex-col items-center text-center">
        <span className="animate-pop flex size-24 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <XCircle className="size-12" />
        </span>
        <p className="mt-5 max-w-xs font-display text-lg font-semibold text-foreground">
          {outcome.message}
        </p>
        <Button asChild variant="outline" className="mt-6">
          <Link to="/scan">{lms.scan.title}</Link>
        </Button>
      </div>
    );
  }
  const lesson = content.allLessons.find((item) => item.id === outcome.lessonId);
  const late = outcome.status === "late";
  return (
    <div className="flex flex-col items-center text-center">
      <span
        className={`animate-pop flex size-28 items-center justify-center rounded-full text-white shadow-2xl ${
          late ? "bg-chart-4 shadow-chart-4/40" : "bg-success shadow-success/40"
        }`}
      >
        {late ? <Clock className="size-14" /> : <CheckCircle2 className="size-14" />}
      </span>
      <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-foreground">
        {outcome.already ? lms.scan.already : late ? lms.scan.successLate : lms.scan.success}
      </h1>
      {lesson ? (
        <p className="mt-2 text-muted-foreground">{t.lesson.numbered(lesson.num, lesson.title)}</p>
      ) : (
        outcome.topic && <p className="mt-2 text-muted-foreground">{outcome.topic}</p>
      )}
      <p className="text-sm text-muted-foreground">{outcome.groupName}</p>
      {outcome.xp > 0 && (
        <p className="mt-3 font-mono text-lg font-bold text-primary">
          {lms.celebrate.xp(outcome.xp)}
        </p>
      )}
      <Button asChild className="mt-8">
        <Link to="/dashboard">{lms.scan.toDashboard}</Link>
      </Button>
    </div>
  );
}

export function CheckinFrame({ children }: { children: ReactNode }) {
  return (
    <div className="bg-mesh flex min-h-screen flex-col items-center justify-center px-5 py-10">
      <div className="w-full max-w-md rounded-3xl bg-card p-8 shadow-2xl">
        <div className="mb-6 flex justify-center">
          <LogoMark className="size-11" />
        </div>
        {children}
      </div>
    </div>
  );
}

export function useClaimCheckin(claim: string | null, enabled: boolean) {
  const { lms } = useI18n();
  const [outcome, setOutcome] = useState<CheckinOutcome | null>(null);
  const started = useRef(false);
  useEffect(() => {
    if (!enabled || !claim || started.current) return;
    started.current = true;
    rpc("classes.checkIn", { claim })
      .then((result) => {
        celebrate(result.award);
        setOutcome({
          kind: "ok",
          status: result.status,
          already: result.already,
          lessonId: result.lessonId,
          topic: result.topic,
          groupName: result.groupName,
          xp: result.award.xp,
        });
      })
      .catch((error) => setOutcome({ kind: "error", message: errorText(lms, error) }));
  }, [claim, enabled, lms]);
  return outcome;
}
