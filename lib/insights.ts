import { endOfWeek, format, isAfter, parseISO, startOfWeek, subDays, subWeeks } from 'date-fns';
import { DailyLog, Insight, Project, Skill, StreakData } from '@/types';

export function generateInsights(logs: DailyLog[], skills: Skill[], streak: StreakData, projects: Project[] = []): Insight[] {
  const insights: Insight[] = [];
  const now = new Date();
  const last3 = subDays(now, 3);
  const recentLogs = logs.filter((log) => isAfter(parseISO(log.date), last3));
  if (recentLogs.length === 0) insights.push({ id: 'rule-1', type: 'warning', message: "You haven't logged in 3 days. Stay consistent!", icon: '?', priority: 100 });

  const totalHours = logs.reduce((sum, log) => sum + log.hoursLogged, 0);
  const bySkill = skills.map((skill) => ({ name: skill.name, hours: logs.filter((log) => log.skillId === skill.id).reduce((sum, log) => sum + log.hoursLogged, 0) }));
  const top = bySkill.sort((a,b) => b.hours - a.hours)[0];
  if (top && totalHours > 0 && top.hours / totalHours > 0.6) insights.push({ id: 'rule-2', type: 'tip', message: `You're over-indexing on ${top.name}. Balance your learning.`, icon: '??', priority: 85 });
  if (streak.currentStreak > 7) insights.push({ id: 'rule-3', type: 'praise', message: `Amazing! ${streak.currentStreak}-day streak. You're building a real habit.`, icon: '??', priority: 95 });

  const thisWeek = { start: startOfWeek(now, { weekStartsOn: 1 }), end: endOfWeek(now, { weekStartsOn: 1 }) };
  const lastWeek = { start: subWeeks(thisWeek.start, 1), end: subWeeks(thisWeek.end, 1) };
  skills.forEach((skill) => {
    const thisWeekHours = logs.filter((log) => log.skillId === skill.id && isAfter(parseISO(log.date), thisWeek.start)).reduce((sum, log) => sum + log.hoursLogged, 0);
    const lastWeekHours = logs.filter((log) => log.skillId === skill.id && isAfter(parseISO(log.date), lastWeek.start) && !isAfter(parseISO(log.date), lastWeek.end)).reduce((sum, log) => sum + log.hoursLogged, 0);
    if (thisWeekHours === 0 && lastWeekHours > 0) insights.push({ id: `rule-4-${skill.id}`, type: 'warning', message: `${skill.name} hasn't had any time this week.`, icon: '??', priority: 80 });
    if (skill.targetHours > 0 && skill.hoursSpent / skill.targetHours > 0.9) insights.push({ id: `rule-7-${skill.id}`, type: 'praise', message: `Almost done with ${skill.name} goal! Consider setting a new target.`, icon: '??', priority: 78 });
  });

  const next100 = Math.ceil(totalHours / 100) * 100;
  if (next100 - totalHours < 5) insights.push({ id: 'rule-5', type: 'tip', message: `You're close to ${next100} hours milestone!`, icon: '??', priority: 70 });
  const consistency = logs.length ? Math.round((logs.filter((log) => isAfter(parseISO(log.date), subDays(now, 30))).length / 30) * 100) : 0;
  if (consistency < 50) insights.push({ id: 'rule-6', type: 'warning', message: 'Your consistency score is low. Try logging even 30 mins daily.', icon: '??', priority: 90 });

  const weekend = logs.filter((log) => [6, 0].includes(parseISO(log.date).getDay()));
  if (weekend.length === 0) insights.push({ id: 'rule-8', type: 'tip', message: 'Weekend warrior tip: even 1 hour on weekends boosts your streak.', icon: '???', priority: 60 });

  const dayHours = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((day, idx) => ({ day, hours: logs.filter((log) => parseISO(log.date).getDay() === idx).reduce((sum, log) => sum + log.hoursLogged, 0) }));
  const bestDay = dayHours.sort((a,b) => b.hours - a.hours)[0];
  if (bestDay?.hours > 0) insights.push({ id: 'rule-9', type: 'tip', message: `You tend to be most productive on ${bestDay.day}. Schedule deep work then.`, icon: '??', priority: 55 });

  const stale = projects.find((project) => project.updatedAt && !isAfter(parseISO(project.updatedAt), subDays(now, 14)));
  if (stale) insights.push({ id: 'rule-10', type: 'warning', message: `Your project ${stale.name} hasn't been updated in 2 weeks.`, icon: '??', priority: 88 });

  return insights.sort((a, b) => b.priority - a.priority);
}
