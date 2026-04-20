import { z } from 'zod';

export const addSkillSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  category: z.enum(['Technical Skills', 'Non-Technical Skills', 'Extracurricular Skills']),
  subCategory: z.string().min(1, 'Sub-category is required'),
  targetHours: z.coerce.number().gt(0, 'Target hours must be greater than 0'),
  color: z.string().min(1, 'Color is required'),
});

export const logTimeSchema = z.object({
  skillId: z.string().min(1, 'Skill is required'),
  date: z.string().refine((value) => new Date(value).getTime() <= Date.now(), 'Date cannot be in the future'),
  hours: z.coerce.number().min(0.5, 'Minimum 0.5 hours').max(16, 'Maximum 16 hours'),
  notes: z.string().optional().default(''),
  tasksCompleted: z.coerce.number().min(0),
});
