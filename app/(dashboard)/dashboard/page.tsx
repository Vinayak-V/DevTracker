'use client';

import dynamic from 'next/dynamic';
import { BarChart3, Flame, FolderKanban, Timer } from 'lucide-react';
import { useMemo } from 'react';
import StatCard from '@/components/features/StatCard';
import ActivityHeatmap from '@/components/features/ActivityHeatmap';
import Skeleton from '@/components/ui/Skeleton';
import { useLogs } from '@/hooks/useLogs';
import { useSkills } from '@/hooks/useSkills';
import { useQuery } from '@tanstack/react-query';
import { getProjects, getStreak, getUserStats } from '@/lib/api';
import { useAppStore } from '@/store/useAppStore';

const SkillProgressChart = dynamic(() => import('@/components/charts/SkillProgressChart'), { ssr: false, loading: () => <Skeleton variant="chart" /> });
const WeeklyActivityChart = dynamic(() => import('@/components/charts/WeeklyActivityChart'), { ssr: false, loading: () => <Skeleton variant="chart" /> });
const SkillDistributionChart = dynamic(() => import('@/components/charts/SkillDistributionChart'), { ssr: false, loading: () => <Skeleton variant="chart" /> });

export default function DashboardPage(): JSX.Element {
  const { dateRange } = useAppStore();
  const skillsQuery = useSkills();
  const logsQuery = useLogs();
  const statsQuery = useQuery({ queryKey: ['stats', dateRange], queryFn: () => getUserStats(dateRange) });
  const streakQuery = useQuery({ queryKey: ['streak'], queryFn: getStreak });
  const projectsQuery = useQuery({ queryKey: ['projects'], queryFn: getProjects });

  const statCards = useMemo(() => {
    const stats = statsQuery.data;
    if (!stats) return [];
    return [
      { title: 'Total Hours', value: stats.totalHours, change: 8, icon: Timer, color: '#2563EB' },
      { title: 'Skills Tracked', value: stats.skillsTracked, change: 5, icon: BarChart3, color: '#10B981' },
      { title: 'Active Projects', value: stats.projectsActive, change: 2, icon: FolderKanban, color: '#F59E0B' },
      { title: 'Consistency Score', value: stats.consistencyScore, change: 6, icon: Flame, color: '#EF4444' },
    ];
  }, [statsQuery.data]);

  if (skillsQuery.isLoading || logsQuery.isLoading || statsQuery.isLoading) {
    return <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"><Skeleton variant="card" /><Skeleton variant="card" /><Skeleton variant="card" /><Skeleton variant="card" /></div>;
  }

  if (skillsQuery.isError || logsQuery.isError || statsQuery.isError) {
    return <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">Could not load dashboard analytics.</div>;
  }

  const skills = skillsQuery.data ?? [];
  const logs = logsQuery.data ?? [];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{statCards.map((card) => <StatCard key={card.title} {...card} />)}</div>
      <div className="grid gap-4 xl:grid-cols-2">
        <SkillProgressChart skills={skills} logs={logs} range={dateRange} />
        <WeeklyActivityChart logs={logs} />
        <div className="xl:col-span-2"><SkillDistributionChart skills={skills} /></div>
      </div>
      <ActivityHeatmap logs={logs} currentStreak={streakQuery.data?.currentStreak ?? 0} />
      <p className="text-xs text-muted-foreground">Projects loaded: {projectsQuery.data?.length ?? 0}</p>
    </div>
  );
}
