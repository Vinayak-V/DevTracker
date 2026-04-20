'use client';

import { format, parseISO, startOfWeek, endOfWeek, isWithinInterval } from 'date-fns';
import { Skill, DailyLog } from '@/types';
import { calculateProgress } from '@/lib/utils';
import { useLogs } from '@/hooks/useLogs';

interface SkillCardProps {
  skill: Skill;
}

export default function SkillCard({ skill }: SkillCardProps): JSX.Element {
  const { data: logs = [] } = useLogs();
  const progress = calculateProgress(skill.hoursSpent, skill.targetHours);
  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const weekEnd = endOfWeek(new Date(), { weekStartsOn: 1 });
  const thisWeek = logs
    .filter((log: DailyLog) => log.skillId === skill.id && isWithinInterval(parseISO(log.date), { start: weekStart, end: weekEnd }))
    .reduce((sum: number, log: DailyLog) => sum + log.hoursLogged, 0);

  return (
    <article className="rounded-xl border p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="truncate text-base font-semibold" title={skill.name}>{skill.name}</h3>
        <span className="size-3 rounded-full" style={{ background: skill.color }} />
      </div>
      <div className="mb-2 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-muted px-2 py-0.5">{skill.category}</span>
        <span className="rounded-full border px-2 py-0.5">{skill.subCategory}</span>
      </div>
      <div className="mb-2 h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-blue-600" style={{ width: `${progress}%` }} /></div>
      <p className="text-sm text-muted-foreground">{skill.hoursSpent}/{skill.targetHours}h ({progress}%)</p>
      <p className="mt-2 text-sm">This week: {thisWeek.toFixed(1)}h</p>
      <p className="text-xs text-muted-foreground">Last active {format(parseISO(skill.updatedAt), 'dd MMM')}</p>
      <button type="button" className="mt-3 rounded-md border px-3 py-1 text-sm">Log Time</button>
    </article>
  );
}
