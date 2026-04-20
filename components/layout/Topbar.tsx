'use client';

import { Bell } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { useTheme } from 'next-themes';
import { DATE_RANGES } from '@/lib/constants';
import { DateRange } from '@/types';
import { useAppStore } from '@/store/useAppStore';

const routeTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/today-work': "Today's Work",
  '/skills': 'Skills',
  '/profile': 'Profile',
  '/settings': 'Settings',
};

export default function Topbar(): JSX.Element {
  const pathname = usePathname();
  const { dateRange, setDateRange } = useAppStore();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const title = useMemo(() => routeTitles[pathname] ?? 'DevTrackr', [pathname]);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur lg:px-6">
      <h1 className="pl-12 text-lg font-semibold lg:pl-0">{title}</h1>
      <div className="flex items-center gap-2">
        <select aria-label="Date range" value={dateRange} onChange={(event) => setDateRange(event.target.value as DateRange)} className="rounded-md border px-2 py-1 text-sm">
          {DATE_RANGES.map((range) => <option key={range} value={range}>Last {range.replace('d', '')}d</option>)}
        </select>
        <button aria-label="Notifications" type="button" className="rounded-md border p-2"><Bell className="size-4" /></button>
        <button
          aria-label="Toggle dark mode"
          type="button"
          className="rounded-md border px-3 py-1 text-sm"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {mounted ? (theme === 'dark' ? 'Light' : 'Dark') : 'Theme'}
        </button>
      </div>
    </header>
  );
}
