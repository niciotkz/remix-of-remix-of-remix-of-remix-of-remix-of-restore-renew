// Experience, levels and achievements. Shared: the server awards them, the pages draw them.

export const XP = {
  lesson: 20,
  quizPoint: 3,
  quizPerfect: 15,
  submit: 30,
  accepted: 40,
  present: 15,
  late: 8,
  comment: 3,
} as const;

// Total experience needed to reach each level, starting from level 1.
export const LEVELS = [0, 120, 300, 550, 850, 1250, 1750, 2350, 3050] as const;

export function levelOf(xp: number) {
  let level = 1;
  for (const [i, threshold] of LEVELS.entries()) if (xp >= threshold) level = i + 1;
  const floor = LEVELS[level - 1] ?? 0;
  const ceiling = LEVELS[level] ?? null;
  return {
    level,
    floor,
    ceiling,
    // Share of the way to the next level; 1 at the top.
    progress: ceiling === null ? 1 : (xp - floor) / (ceiling - floor),
  };
}

export const ACHIEVEMENTS = [
  "first_lesson",
  "module_m1",
  "halfway",
  "track_done",
  "quiz_ace",
  "quiz_master",
  "first_submit",
  "first_accept",
  "high_score",
  "first_checkin",
  "punctual",
  "perfect_attendance",
  "streak_3",
  "streak_7",
  "voice",
] as const;

export type AchievementKey = (typeof ACHIEVEMENTS)[number];

export const achievementIcons: Record<AchievementKey, string> = {
  first_lesson: "🚀",
  module_m1: "🧭",
  halfway: "⛰️",
  track_done: "🏆",
  quiz_ace: "🎯",
  quiz_master: "🧠",
  first_submit: "📮",
  first_accept: "✅",
  high_score: "💎",
  first_checkin: "📲",
  punctual: "⏰",
  perfect_attendance: "🛡️",
  streak_3: "🔥",
  streak_7: "⚡",
  voice: "💬",
};

// Days in the platform's time zone (Kazakhstan, UTC+5), so streaks break at local midnight.
export const TZ_OFFSET_MIN = 5 * 60;

export function localDay(date: Date) {
  return new Date(date.getTime() + TZ_OFFSET_MIN * 60_000).toISOString().slice(0, 10);
}

export function streakFrom(days: readonly string[], today: string) {
  const set = new Set(days);
  const step = (day: string, by: number) => {
    const date = new Date(`${day}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() + by);
    return date.toISOString().slice(0, 10);
  };
  // A streak survives until the end of today: yesterday's activity still counts.
  let cursor = set.has(today) ? today : step(today, -1);
  let streak = 0;
  while (set.has(cursor)) {
    streak++;
    cursor = step(cursor, -1);
  }
  return streak;
}
