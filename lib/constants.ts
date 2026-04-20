import { DateRange, SkillCategoryType } from '@/types';

export const SKILL_CATEGORIES: Record<SkillCategoryType, string[]> = {
  'Technical Skills': [
    'Coding', 'DevOps', 'Data Science', 'AI', 'DBMS', 'Design', 'Creative', 'IT', 'Security', 'Marketing', 'Sales', 'Finance', 'Legal', 'Science', 'Engineering', 'Craft', 'Trades',
  ],
  'Non-Technical Skills': [
    'Writing', 'Speaking', 'Mentoring', 'Networking', 'Problem-solving', 'Critical thinking', 'Time management', 'Learning speed', 'Negotiation',
  ],
  'Extracurricular Skills': [
    'Focus', 'Fitness & Sports', 'Arts', 'Performance', 'Visual Arts', 'Languages', 'Community & Impact', 'Outdoor & Survival', 'Life Skills', 'Wellness',
  ],
};

export const CATEGORY_TYPES = Object.keys(SKILL_CATEGORIES) as SkillCategoryType[];

export const CHART_COLORS = ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'] as const;

export const STATUS_TYPES = ['planned', 'active', 'completed', 'paused'] as const;

export const DATE_RANGES: DateRange[] = ['7d', '30d', '90d'];
