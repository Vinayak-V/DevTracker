export type DateRange = '7d' | '30d' | '90d';

export type SkillCategoryType = 'Technical Skills' | 'Non-Technical Skills' | 'Extracurricular Skills';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategoryType;
  subCategory: string;
  hoursSpent: number;
  targetHours: number;
  color: string;
  createdAt: string;
  updatedAt: string;
}

export interface DailyLog {
  id: string;
  skillId: string;
  date: string;
  hoursLogged: number;
  notes: string;
  tasksCompleted: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  tech: string[];
  status: 'planned' | 'active' | 'completed' | 'paused';
  startDate: string;
  endDate?: string;
  progress: number;
  updatedAt?: string;
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  activeDays: string[];
}

export interface UserStats {
  totalHours: number;
  skillsTracked: number;
  projectsActive: number;
  consistencyScore: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  earned: boolean;
  earnedDate?: string;
}

export interface Insight {
  id: string;
  type: 'warning' | 'tip' | 'praise';
  message: string;
  icon: string;
  priority: number;
}
