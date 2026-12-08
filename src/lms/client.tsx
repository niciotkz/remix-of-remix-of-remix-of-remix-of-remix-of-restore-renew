import { rootRouteId, useRouteContext, useRouter } from "@tanstack/react-router";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";

import { useI18n } from "@/lib/i18n";
import {
  emptyProgress,
  loadProgress,
  saveProgress,
  withCompletedLesson,
  withQuizResult,
  withStep,
  type ProgressState,
} from "@/lib/progress";
import { RpcError, rpc } from "./rpc";
import type { Award, LearnState, LmsStatus } from "./types";

const OFFLINE: LmsStatus = {
  backend: "offline",
  demo: false,
  needsSetup: false,
  user: null,
  unread: 0,
  google: null,
};

// The status every page needs (who is signed in). On the client a navigation reuses it for a
// minute; signing in or out clears it.
let cached: { at: number; status: LmsStatus } | null = null;

export async function getLmsStatus(): Promise<LmsStatus> {
  if (typeof window !== "undefined" && cached && Date.now() - cached.at < 60_000)
    return cached.status;
  try {
    const status = await rpc("auth.status");
    if (typeof window !== "undefined") cached = { at: Date.now(), status };
    return status;
  } catch (error) {
    if (!(error instanceof RpcError)) console.error(error);
    return OFFLINE;
  }
}

export function forgetLmsStatus() {
  cached = null;
}

// ---- Celebrations: experience, achievements and level-ups are shown wherever they happen.

type Listener = (award: Award) => void;
const listeners = new Set<Listener>();

export function celebrate(award: Award | null | undefined) {
  if (!award || (award.xp <= 0 && award.achievements.length === 0 && award.levelUp === null))
    return;
  for (const listener of listeners) listener(award);
}

export function onCelebrate(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// ---- Context

type LmsContextValue = {
  status: LmsStatus;
  progress: ProgressState & {
    submissions: LearnState["submissions"];
    attendance: LearnState["attendance"];
  };
  hydrated: boolean;
  toggleCompleted: (lessonId: string) => void;
  recordQuiz: (lessonId: string, correct: number, total: number) => void;
  setStep: (lessonId: string, stepId: string, done: boolean) => Promise<void>;
  resetLocal: () => void;
  refresh: () => Promise<void>;
};

const LmsContext = createContext<LmsContextValue | null>(null);

const emptyLearn = (): LmsContextValue["progress"] => ({
  ...emptyProgress(),
  submissions: {},
  attendance: {},
});

export function LmsProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const status: LmsStatus = useRouteContext({
    from: rootRouteId,
    select: (context) => context.lms,
  });
  const userId = status.user?.id ?? null;
  const [progress, setProgress] = useState(emptyLearn);
  const [hydrated, setHydrated] = useState(false);
  const imported = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setHydrated(false);
    if (!userId) {
      setProgress({ ...emptyLearn(), ...loadProgress() });
      setHydrated(true);
      return;
    }
    (async () => {
      // Progress made before signing in moves to the account once.
      const local = loadProgress();
      const hasLocal = [local.completed, local.quiz, local.steps].some(
        (part) => Object.keys(part).length > 0,
      );
      const state =
        hasLocal && imported.current !== userId
          ? await rpc("learn.importLocal", local)
          : await rpc("learn.state");
      imported.current = userId;
      if (hasLocal) saveProgress(emptyProgress());
      if (!cancelled) {
        setProgress(state);
        setHydrated(true);
      }
    })().catch(() => {
      if (!cancelled) setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const toggleCompleted = useCallback(
    (lessonId: string) => {
      if (!userId) {
        setProgress((prev) => {
          const next = withCompletedLesson(prev, lessonId, new Date().toISOString());
          saveProgress(next);
          return { ...prev, ...next };
        });
        return;
      }
      const done = !progress.completed[lessonId];
      setProgress((prev) => {
        const completed = { ...prev.completed };
        if (done) completed[lessonId] = new Date().toISOString();
        else delete completed[lessonId];
        return { ...prev, completed };
      });
      void rpc("learn.complete", { lessonId, done }).then(({ state, award }) => {
        setProgress(state);
        celebrate(award);
      });
    },
    [userId, progress.completed],
  );

  const recordQuiz = useCallback(
    (lessonId: string, correct: number, total: number) => {
      if (!userId) {
        setProgress((prev) => {
          const next = withQuizResult(prev, lessonId, correct, total, new Date().toISOString());
          saveProgress(next);
          return { ...prev, ...next };
        });
        return;
      }
      void rpc("learn.quiz", { lessonId, correct, total }).then(({ state, award }) => {
        setProgress(state);
        celebrate(award);
      });
    },
    [userId],
  );

  const setStep = useCallback(
    (lessonId: string, stepId: string, done: boolean) => {
      if (!userId) {
        setProgress((prev) => {
          const next = withStep(prev, lessonId, stepId, done);
          saveProgress(next);
          return { ...prev, ...next };
        });
        return Promise.resolve();
      }
      // The mark shows at once; the server's answer then replaces the whole state. The promise
      // lets a caller wait for it before the next mark, so the answers cannot cross.
      setProgress((prev) => ({ ...prev, ...withStep(prev, lessonId, stepId, done) }));
      return rpc("learn.step", { lessonId, stepId, done })
        .then(setProgress)
        .catch(() => {});
    },
    [userId],
  );

  const resetLocal = useCallback(() => {
    saveProgress(emptyProgress());
    setProgress(emptyLearn());
  }, []);

  const refresh = useCallback(async () => {
    forgetLmsStatus();
    await router.invalidate();
  }, [router]);

  const value = useMemo(
    () => ({
      status,
      progress,
      hydrated,
      toggleCompleted,
      recordQuiz,
      setStep,
      resetLocal,
      refresh,
    }),
    [status, progress, hydrated, toggleCompleted, recordQuiz, setStep, resetLocal, refresh],
  );
  return <LmsContext.Provider value={value}>{children}</LmsContext.Provider>;
}

export function useLms() {
  const value = useContext(LmsContext);
  if (!value) throw new Error("useLms needs LmsProvider");
  return value;
}

// Runs a server call with a toast for errors in the reader's language; returns null on failure.
export function useAction() {
  const { lms } = useI18n();
  return useCallback(
    async <T,>(task: () => Promise<T>, success?: string): Promise<T | null> => {
      try {
        const result = await task();
        if (success) toast.success(success);
        return result;
      } catch (error) {
        const code = error instanceof RpcError ? error.code : "internal";
        toast.error(lms.errors[code as keyof typeof lms.errors] ?? lms.errors.internal);
        return null;
      }
    },
    [lms],
  );
}

export function errorText(lms: { errors: Record<string, string> }, error: unknown) {
  const code = error instanceof RpcError ? error.code : "internal";
  return lms.errors[code] ?? lms.errors["internal"] ?? "";
}
