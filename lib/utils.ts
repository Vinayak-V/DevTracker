import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatHours(hours: number): string {
  return `${hours.toFixed(hours % 1 === 0 ? 0 : 1)}h`;
}

export function getStreakEmoji(streak: number): string {
  if (streak >= 14) return '??';
  if (streak >= 7) return '?';
  if (streak >= 3) return '?';
  return '??';
}

export function calculateProgress(current: number, target: number): number {
  if (target <= 0) return 0;
  return Math.min(100, Math.round((current / target) * 100));
}
