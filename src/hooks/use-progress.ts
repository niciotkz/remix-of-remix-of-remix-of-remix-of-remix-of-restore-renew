import { useLms } from "@/lms/client";

// Lesson progress for the current reader: from the account when signed in, from this browser
// (localStorage key "ai-agents-course-progress") for guests. Both live in LmsProvider.
export function useProgress() {
  const { progress, hydrated, toggleCompleted, recordQuiz, setStep, resetLocal } = useLms();
  return { state: progress, hydrated, toggleCompleted, recordQuiz, setStep, reset: resetLocal };
}
