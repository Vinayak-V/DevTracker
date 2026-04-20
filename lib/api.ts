import axios from 'axios';
import { DailyLog, DateRange, Project, Skill, StreakData, UserStats } from '@/types';

const client = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

export async function getSkills(): Promise<Skill[]> {
  try {
    const response = await client.get<Skill[]>('/skills');
    return response.data;
  } catch (error: unknown) {
    throw new Error(error instanceof Error ? error.message : 'Failed to fetch skills');
  }
}

export async function addSkill(skill: Skill): Promise<Skill> {
  try {
    const response = await client.post<Skill>('/skills', skill);
    return response.data;
  } catch (error: unknown) {
    throw new Error(error instanceof Error ? error.message : 'Failed to add skill');
  }
}

export async function getLogs(range: DateRange = '7d'): Promise<DailyLog[]> {
  try {
    const response = await client.get<DailyLog[]>('/logs', { params: { range } });
    return response.data;
  } catch (error: unknown) {
    throw new Error(error instanceof Error ? error.message : 'Failed to fetch logs');
  }
}

export async function addLog(log: DailyLog): Promise<DailyLog> {
  try {
    const response = await client.post<DailyLog>('/logs', log);
    return response.data;
  } catch (error: unknown) {
    throw new Error(error instanceof Error ? error.message : 'Failed to add log');
  }
}

export async function getProjects(): Promise<Project[]> {
  try {
    const response = await client.get<Project[]>('/projects');
    return response.data;
  } catch (error: unknown) {
    throw new Error(error instanceof Error ? error.message : 'Failed to fetch projects');
  }
}

export async function getStreak(): Promise<StreakData> {
  try {
    const response = await client.get<StreakData>('/streak');
    return response.data;
  } catch (error: unknown) {
    throw new Error(error instanceof Error ? error.message : 'Failed to fetch streak');
  }
}

export async function getUserStats(range: DateRange = '7d'): Promise<UserStats> {
  try {
    const response = await client.get<UserStats>('/stats', { params: { range } });
    return response.data;
  } catch (error: unknown) {
    throw new Error(error instanceof Error ? error.message : 'Failed to fetch user stats');
  }
}

export async function startFresh(): Promise<void> {
  try {
    await client.post('/reset');
  } catch (error: unknown) {
    throw new Error(error instanceof Error ? error.message : 'Failed to reset workspace');
  }
}
