'use client';

import { useQuery } from '@tanstack/react-query';
import { getStreak } from '@/lib/api';

export default function StreakPage(): JSX.Element {
  const { data, isLoading } = useQuery({ queryKey: ['streak'], queryFn: getStreak });

  if (isLoading) return <p className="text-sm text-muted-foreground">Loading streak data...</p>;

  return (
    <div className="mx-auto w-full max-w-3xl rounded-xl border p-6">
      <h2 className="text-xl font-semibold">Streak Overview</h2>
      <p className="mt-2 text-3xl font-bold">?? {data?.currentStreak ?? 0} day streak</p>
      <p className="text-sm text-muted-foreground">Longest streak: {data?.longestStreak ?? 0} days</p>
      <p className="mt-4 text-sm">Keep logging daily to grow your streak.</p>
    </div>
  );
}
