'use client';

import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Skill } from '@/types';

interface SkillDistributionChartProps { skills: Skill[]; }

export default function SkillDistributionChart({ skills }: SkillDistributionChartProps): JSX.Element {
  if (!skills.length) return <div className="grid h-[300px] place-items-center rounded-xl border text-sm text-muted-foreground">No skills yet.</div>;

  return (
    <div className="h-[300px] rounded-xl border p-4">
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={skills} dataKey="hoursSpent" nameKey="name" outerRadius={90}>
            {skills.map((skill) => <Cell key={skill.id} fill={skill.color} />)}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-4 flex flex-wrap gap-3 text-xs">
        {skills.map((skill) => <span key={skill.id} className="flex items-center gap-1"><span className="size-2 rounded-full" style={{ background: skill.color }} /> {skill.name}</span>)}
      </div>
    </div>
  );
}
