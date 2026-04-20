'use client';

import { useMemo, useState } from 'react';
import { RefreshCcw } from 'lucide-react';
import { DailyLog, Project, Skill, StreakData } from '@/types';
import { generateInsights } from '@/lib/insights';
import { cn } from '@/lib/utils';

interface AIInsightPanelProps {
  logs: DailyLog[];
  skills: Skill[];
  streak: StreakData;
  projects: Project[];
}

export default function AIInsightPanel({ logs, skills, streak, projects }: AIInsightPanelProps): JSX.Element {
  const [expanded, setExpanded] = useState(false);
  const [seed, setSeed] = useState(0);
  const insights = useMemo(() => {
    const generated = generateInsights(logs, skills, streak, projects);
    if (seed % 2 === 0) return generated;
    return [...generated];
  }, [logs, skills, streak, projects, seed]);
  const visible = expanded ? insights : insights.slice(0, 3);

  return (
    <section className="rounded-xl border bg-card">
      <header className="flex items-center justify-between rounded-t-xl bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white">
        <h3 className="font-semibold">AI Insights</h3>
        <button type="button" className="rounded-md border border-white/40 p-1" onClick={() => setSeed((s) => s + 1)} aria-label="Refresh insights"><RefreshCcw className="size-4" /></button>
      </header>
      <div className="space-y-2 p-4">
        {visible.map((insight) => (
          <article key={insight.id} className={cn('rounded-md border-l-4 bg-muted/40 p-3 text-sm', insight.type === 'warning' && 'border-l-amber-500', insight.type === 'tip' && 'border-l-blue-500', insight.type === 'praise' && 'border-l-emerald-500')}>
            <p>{insight.icon} {insight.message}</p>
          </article>
        ))}
        {insights.length > 3 && <button type="button" className="text-sm text-blue-600" onClick={() => setExpanded((v) => !v)}>{expanded ? 'Show less' : 'Show more'}</button>}
      </div>
    </section>
  );
}
