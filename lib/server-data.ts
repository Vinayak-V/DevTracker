import { differenceInCalendarDays, formatISO, parseISO, startOfDay, subDays } from 'date-fns';
import { Document, Filter } from 'mongodb';
import { getDb } from '@/lib/mongodb';
import { DailyLog, DateRange, Project, Skill, StreakData, UserStats } from '@/types';

function rangeToDays(range: DateRange): number {
  if (range === '30d') return 30;
  if (range === '90d') return 90;
  return 7;
}

function stripId<T extends Document>(doc: T): Omit<T, '_id'> {
  const { _id, ...rest } = doc;
  return rest;
}

function filterLogsByRange(allLogs: DailyLog[], range: DateRange): DailyLog[] {
  const days = rangeToDays(range);
  const start = subDays(startOfDay(new Date()), days - 1);
  return allLogs.filter((log) => parseISO(log.date) >= start);
}

export async function getSkillsData(): Promise<Skill[]> {
  const db = await getDb();
  const docs = await db.collection<Skill>('skills').find({}).sort({ updatedAt: -1 }).toArray();
  return docs.map((doc) => stripId(doc));
}

export async function createSkillData(skill: Skill): Promise<Skill> {
  const db = await getDb();
  await db.collection<Skill>('skills').insertOne(skill);
  return skill;
}

export async function getLogsData(range: DateRange): Promise<DailyLog[]> {
  const db = await getDb();
  const docs = await db.collection<DailyLog>('logs').find({}).sort({ date: 1 }).toArray();
  return filterLogsByRange(docs.map((doc) => stripId(doc)), range);
}

export async function createLogData(log: DailyLog): Promise<DailyLog> {
  const db = await getDb();
  await db.collection<DailyLog>('logs').insertOne(log);

  const skillsCollection = db.collection<Skill>('skills');
  const target = await skillsCollection.findOne({ id: log.skillId });
  if (target) {
    await skillsCollection.updateOne(
      { id: log.skillId } as Filter<Skill>,
      {
        $set: {
          hoursSpent: Number((target.hoursSpent + log.hoursLogged).toFixed(1)),
          updatedAt: log.date,
        },
      },
    );
  }

  return log;
}

export async function getProjectsData(): Promise<Project[]> {
  const db = await getDb();
  const docs = await db.collection<Project>('projects').find({}).sort({ updatedAt: -1 }).toArray();
  return docs.map((doc) => stripId(doc));
}

export async function getStreakData(): Promise<StreakData> {
  const logs = await getLogsData('90d');

  const uniqueDays = Array.from(new Set(logs.map((log) => formatISO(startOfDay(parseISO(log.date))))))
    .map((value) => parseISO(value))
    .sort((a, b) => a.getTime() - b.getTime());

  if (!uniqueDays.length) {
    return { currentStreak: 0, longestStreak: 0, lastActiveDate: formatISO(new Date()), activeDays: [] };
  }

  let longestStreak = 1;
  let running = 1;
  for (let index = 1; index < uniqueDays.length; index += 1) {
    const diff = differenceInCalendarDays(uniqueDays[index], uniqueDays[index - 1]);
    if (diff === 1) running += 1;
    else running = 1;
    if (running > longestStreak) longestStreak = running;
  }

  const today = startOfDay(new Date());
  const yesterday = subDays(today, 1);
  const latest = uniqueDays[uniqueDays.length - 1];
  let currentStreak = 0;

  if (differenceInCalendarDays(today, latest) === 0 || differenceInCalendarDays(yesterday, latest) === 0) {
    currentStreak = 1;
    for (let index = uniqueDays.length - 1; index > 0; index -= 1) {
      const diff = differenceInCalendarDays(uniqueDays[index], uniqueDays[index - 1]);
      if (diff === 1) currentStreak += 1;
      else break;
    }
  }

  return {
    currentStreak,
    longestStreak,
    lastActiveDate: formatISO(latest),
    activeDays: uniqueDays.map((day) => formatISO(day)),
  };
}

export async function getUserStatsData(range: DateRange): Promise<UserStats> {
  const [skills, logs, projects] = await Promise.all([getSkillsData(), getLogsData(range), getProjectsData()]);
  const totalHours = Number(logs.reduce((sum, log) => sum + log.hoursLogged, 0).toFixed(1));
  const activeDays = new Set(logs.map((log) => startOfDay(parseISO(log.date)).toISOString())).size;
  const days = rangeToDays(range);

  return {
    totalHours,
    skillsTracked: skills.length,
    projectsActive: projects.filter((project) => project.status === 'active').length,
    consistencyScore: Math.round((activeDays / days) * 100),
  };
}
