import { useCallback, useEffect, useRef, useState } from "react";

import { useLms } from "./client";
import { rpc } from "./rpc";

const STORAGE_KEY = "ai-agents-course-answers";

type Answers = Record<string, string>;

function loadLocal(): Record<string, Answers> {
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}") as Record<string, Answers>;
  } catch {
    return {};
  }
}

// What the reader wrote in the workshop of a lesson, by field ("step.field"). An account keeps
// it on the server, a guest in this browser. Typing is saved a moment after it stops.
export function useAnswers(lessonId: string) {
  const { status, hydrated } = useLms();
  const userId = status.user?.id ?? null;
  const [answers, setAnswers] = useState<Answers | null>(null);
  const [saving, setSaving] = useState(false);
  const timers = useRef(new Map<string, number>());

  useEffect(() => {
    if (!hydrated) return;
    let alive = true;
    setAnswers(null);
    if (!userId) {
      setAnswers(loadLocal()[lessonId] ?? {});
      return;
    }
    rpc("learn.answers", { lessonId })
      .then((loaded) => alive && setAnswers(loaded))
      .catch(() => alive && setAnswers({}));
    return () => {
      alive = false;
    };
  }, [hydrated, userId, lessonId]);

  const save = useCallback(
    (fieldId: string, body: string) => {
      setAnswers((prev) => ({ ...prev, [fieldId]: body }));
      if (!userId) {
        const all = loadLocal();
        all[lessonId] = { ...all[lessonId], [fieldId]: body };
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
        return;
      }
      setSaving(true);
      window.clearTimeout(timers.current.get(fieldId));
      timers.current.set(
        fieldId,
        window.setTimeout(() => {
          timers.current.delete(fieldId);
          void rpc("learn.saveAnswer", { lessonId, fieldId, body })
            .catch(() => {})
            .then(() => timers.current.size === 0 && setSaving(false));
        }, 700),
      );
    },
    [userId, lessonId],
  );

  return { answers, saving, save };
}
