'use client';

import { format, parseISO, subDays } from 'date-fns';
import { DailyLog } from '@/types';

interface ActivityHeatmapProps {
  logs: DailyLog[];
  currentStreak: number;
}

export default function ActivityHeatmap({ logs, currentStreak }: ActivityHeatmapProps): JSX.Element {
  const days = Array.from({ length: 364 }).map((_, i) => subDays(new Date(), 363 - i));
  const map = new Map<string, number>();
  logs.forEach((log) => {
    const key = format(parseISO(log.date), 'yyyy-MM-dd');
    map.set(key, (map.get(key) ?? 0) + log.hoursLogged);
  });

  return (
    <section className="rounded-xl border p-4">
      <h3 className="mb-3 text-sm font-medium">Current Streak: {currentStreak} days</h3>
      <div className="w-full overflow-x-auto">
        <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(52, minmax(0, 1fr))', minWidth: '720px' }}>
          {days.map((day) => {
            const key = format(day, 'yyyy-MM-dd');
            const hours = map.get(key) ?? 0;
            const shade = hours === 0 ? 'bg-muted' : hours < 1 ? 'bg-emerald-200' : hours < 2 ? 'bg-emerald-400' : 'bg-emerald-600';
            return <div key={key} title={`${key} - ${hours.toFixed(1)}h`} className={`size-3 rounded-sm ${shade}`} />;
          })}
        </div>
      </div>
    </section>
  );
}
