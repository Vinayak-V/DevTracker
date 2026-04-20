'use client';

import { ArrowDownRight, ArrowUpRight, LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

interface StatCardProps {
  title: string;
  value: number;
  change: number;
  icon: LucideIcon;
  color: string;
}

export default function StatCard({ title, value, change, icon: Icon, color }: StatCardProps): JSX.Element {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setDisplayValue((prev) => {
        if (prev >= value) {
          window.clearInterval(interval);
          return value;
        }
        return Math.min(value, prev + Math.ceil(value / 20));
      });
    }, 20);
    return () => window.clearInterval(interval);
  }, [value]);

  const isPositive = change >= 0;

  return (
    <article className="rounded-xl border bg-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{title}</p>
        <Icon className="size-4" style={{ color }} />
      </div>
      <p className="text-2xl font-bold">{displayValue}</p>
      <p className={`mt-2 flex items-center gap-1 text-sm ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
        {isPositive ? <ArrowUpRight className="size-4" /> : <ArrowDownRight className="size-4" />} {Math.abs(change)}%
      </p>
    </article>
  );
}
