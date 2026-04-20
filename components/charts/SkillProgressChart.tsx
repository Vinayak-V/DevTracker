'use client';

import { format, parseISO, subDays } from 'date-fns';
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { DailyLog, DateRange, Skill } from '@/types';

interface SkillProgressChartProps {
  skills: Skill[];
  logs: DailyLog[];
  range: DateRange;
}

function rangeToDays(range: DateRange): number {
  if (range === '30d') return 30;
  if (range === '90d') return 90;
  return 7;
}

export default function SkillProgressChart({ skills, logs, range }: SkillProgressChartProps): JSX.Element {
  if (!skills.length || !logs.length) {
    return <div className="grid h-[300px] place-items-center rounded-xl border text-sm text-muted-foreground">No chart data yet.</div>;
  }

  const points = rangeToDays(range);
  const labelFormat = range === '7d' ? 'EEE' : 'dd MMM';

  const dates = Array.from({ length: points }).map((_, index) => subDays(new Date(), points - 1 - index));
  const data = dates.map((date) => {
    const dayKey = format(date, 'yyyy-MM-dd');
    const entry: Record<string, string | number> = { date: format(date, labelFormat) };

    skills.forEach((skill) => {
      const total = logs
        .filter((log) => log.skillId === skill.id && format(parseISO(log.date), 'yyyy-MM-dd') === dayKey)
        .reduce((sum, log) => sum + log.hoursLogged, 0);
      entry[skill.name] = Number(total.toFixed(1));
    });

    return entry;
  });

  return (
    <div className="h-[300px] rounded-xl border p-4">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" interval={range === '90d' ? 14 : range === '30d' ? 6 : 0} minTickGap={12} />
          <YAxis />
          <Tooltip />
          {skills.map((skill) => (
            <Line key={skill.id} type="monotone" dataKey={skill.name} stroke={skill.color} strokeWidth={2} dot={false} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
