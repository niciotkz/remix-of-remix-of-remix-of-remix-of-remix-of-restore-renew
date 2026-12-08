import { describe, expect, it, beforeEach } from "vitest";

import {
  emptyProgress,
  loadProgress,
  progressStats,
  saveProgress,
  withCompletedLesson,
  withQuizResult,
} from "@/lib/progress";

describe("progress storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("starts empty when nothing was saved", () => {
    expect(loadProgress()).toEqual(emptyProgress());
  });

  it("marks a lesson completed and unmarks it again", () => {
    let state = withCompletedLesson(emptyProgress(), "m1-l1", "2026-01-01T00:00:00Z");
    expect(state.completed["m1-l1"]).toBe("2026-01-01T00:00:00Z");
    state = withCompletedLesson(state, "m1-l1", "2026-01-02T00:00:00Z");
    expect(state.completed["m1-l1"]).toBeUndefined();
  });

  it("survives a save/load round-trip", () => {
    let state = withCompletedLesson(emptyProgress(), "m2-l3", "2026-01-01T00:00:00Z");
    state = withQuizResult(state, "m2-l3", 2, 3, "2026-01-01T00:00:00Z");
    saveProgress(state);
    expect(loadProgress()).toEqual(state);
  });

  it("keeps only the best quiz score per lesson", () => {
    let state = withQuizResult(emptyProgress(), "m1-l1", 2, 3, "2026-01-01T00:00:00Z");
    state = withQuizResult(state, "m1-l1", 1, 3, "2026-01-02T00:00:00Z");
    expect(state.quiz["m1-l1"]!.best).toBe(2);
    state = withQuizResult(state, "m1-l1", 3, 3, "2026-01-03T00:00:00Z");
    expect(state.quiz["m1-l1"]!.best).toBe(3);
  });

  it("counts completed lessons, percent and hours", () => {
    let state = withCompletedLesson(emptyProgress(), "m1-l1", "2026-01-01T00:00:00Z");
    const lessons = [
      { id: "m1-l1", hours: 2 },
      { id: "m1-l2", hours: 1 },
    ];
    const stats = progressStats(state, lessons);
    expect(stats.completedCount).toBe(1);
    expect(stats.percent).toBe(50);
    expect(stats.hoursDone).toBe(2);
  });

  it("ignores corrupted saved data", () => {
    localStorage.setItem("ai-agents-course-progress", "{not json");
    expect(loadProgress()).toEqual(emptyProgress());
  });
});
