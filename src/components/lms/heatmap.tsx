import { useI18n } from "@/lib/i18n";

// Twenty weeks of study, GitHub-style: each square is a day, darker means more experience earned.
export function Heatmap({ activity, today }: { activity: Record<string, number>; today: string }) {
  const { lms } = useI18n();
  const end = new Date(`${today}T00:00:00Z`);
  // Weeks start on Monday.
  const endWeekday = (end.getUTCDay() + 6) % 7;
  const start = new Date(end);
  start.setUTCDate(end.getUTCDate() - endWeekday - 19 * 7);
  const weeks: { day: string; xp: number; future: boolean }[][] = [];
  for (let week = 0; week < 20; week++) {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(start);
      date.setUTCDate(start.getUTCDate() + week * 7 + i);
      const day = date.toISOString().slice(0, 10);
      days.push({ day, xp: activity[day] ?? 0, future: date > end });
    }
    weeks.push(days);
  }
  const level = (xp: number) => (xp === 0 ? 0 : xp < 25 ? 1 : xp < 50 ? 2 : xp < 90 ? 3 : 4);
  const tones = ["bg-muted", "bg-primary/25", "bg-primary/45", "bg-primary/70", "bg-primary"];

  return (
    <div>
      <div className="flex gap-[3px] overflow-x-auto pb-1">
        {weeks.map((days, i) => (
          <div key={i} className="flex flex-col gap-[3px]">
            {days.map((item) => (
              <span
                key={item.day}
                title={`${item.day}: ${item.xp} XP`}
                className={`size-3 rounded-[3px] sm:size-3.5 ${item.future ? "bg-transparent" : tones[level(item.xp)]}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-end gap-1 text-[11px] text-muted-foreground">
        {lms.dashboard.less}
        {tones.map((tone) => (
          <span key={tone} className={`size-3 rounded-[3px] ${tone}`} />
        ))}
        {lms.dashboard.more}
      </div>
    </div>
  );
}
