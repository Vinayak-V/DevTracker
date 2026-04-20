'use client';

import { format, parseISO } from 'date-fns';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, ReferenceLine } from 'recharts';
import { DailyLog } from '@/types';

interface WeeklyActivityChartProps { logs: DailyLog[]; }

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function WeeklyActivityChart({ logs }: WeeklyActivityChartProps): JSX.Element {
  if (!logs.length) return <div className="grid h-[300px] place-items-center rounded-xl border text-sm text-muted-foreground">No activity this week.</div>;

  const data = days.map((day) => ({ day, hours: 0 }));
  logs.forEach((log) => {
    const idx = Number(format(parseISO(log.date), 'i')) - 1;
    data[idx] = { ...data[idx], hours: Number((data[idx].hours + log.hoursLogged).toFixed(1)) };
  });
  const avg = data.reduce((sum, day) => sum + day.hours, 0) / 7;

  return (
    <div className="h-[300px] rounded-xl border p-4">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <defs><linearGradient id="hoursGradient" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#3B82F6" /><stop offset="100%" stopColor="#14B8A6" /></linearGradient></defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Bar dataKey="hours" fill="url(#hoursGradient)" radius={[6,6,0,0]} />
          <ReferenceLine y={avg} stroke="#ef4444" strokeDasharray="4 4" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
