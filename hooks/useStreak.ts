import { differenceInCalendarDays, parseISO, startOfDay, subDays } from 'date-fns';
import { DailyLog } from '@/types';

export function useStreak(logs: DailyLog[]): { currentStreak: number; longestStreak: number } {
  if (!logs.length) return { currentStreak: 0, longestStreak: 0 };

  const uniqueDays = Array.from(new Set(logs.map((log) => startOfDay(parseISO(log.date)).toISOString())))
    .map((date) => new Date(date))
    .sort((a, b) => a.getTime() - b.getTime());

  let longest = 1;
  let currentRun = 1;

  for (let i = 1; i < uniqueDays.length; i += 1) {
    const diff = differenceInCalendarDays(uniqueDays[i], uniqueDays[i - 1]);
    if (diff === 1) currentRun += 1;
    else currentRun = 1;
    longest = Math.max(longest, currentRun);
  }

  let currentStreak = 0;
  const today = startOfDay(new Date());
  const yesterday = subDays(today, 1);
  const latest = uniqueDays[uniqueDays.length - 1];
  const startsValid = differenceInCalendarDays(today, latest) === 0 || differenceInCalendarDays(yesterday, latest) === 0;

  if (startsValid) {
    currentStreak = 1;
    for (let i = uniqueDays.length - 1; i > 0; i -= 1) {
      const diff = differenceInCalendarDays(uniqueDays[i], uniqueDays[i - 1]);
      if (diff === 1) currentStreak += 1;
      else break;
    }
  }

  return { currentStreak, longestStreak: longest };
}
