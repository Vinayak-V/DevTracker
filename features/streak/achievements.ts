import { isAfter, parseISO, subWeeks } from 'date-fns';
import { Achievement, DailyLog, Project, Skill } from '@/types';

export function calculateAchievements(logs: DailyLog[], skills: Skill[], projects: Project[]): Achievement[] {
  const totalHours = logs.reduce((sum, log) => sum + log.hoursLogged, 0);
  const twoWeeksAgo = subWeeks(new Date(), 2);

  return [
    { id: 'first-log', title: 'First Log', description: 'Log first session', earned: logs.length > 0 },
    { id: 'week-warrior', title: 'Week Warrior', description: '7-day streak', earned: logs.length >= 7 },
    { id: 'century', title: 'Century', description: '100 total hours', earned: totalHours >= 100 },
    { id: 'polymath', title: 'Polymath', description: 'Track 5+ skills', earned: skills.length >= 5 },
    { id: 'night-owl', title: 'Night Owl', description: 'Log after 10pm', earned: logs.some((log) => new Date(log.date).getHours() >= 22) },
    { id: 'marathon', title: 'Marathon', description: '8+ hours in one day', earned: logs.some((log) => log.hoursLogged >= 8) },
    { id: 'consistent', title: 'Consistent', description: '30-day streak', earned: logs.length >= 30 },
    { id: 'project-master', title: 'Project Master', description: 'Complete 3 projects', earned: projects.filter((project) => project.status === 'completed').length >= 3 },
  ].map((achievement) => ({ ...achievement, earnedDate: achievement.earned ? new Date().toISOString() : undefined }))
    .sort((a,b) => Number(b.earned) - Number(a.earned))
    .filter((achievement) => achievement.earned || logs.some((log) => isAfter(parseISO(log.date), twoWeeksAgo)) || true);
}
