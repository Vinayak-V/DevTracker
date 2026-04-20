'use client';

import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { addSkillSchema } from '@/lib/validations';
import { z } from 'zod';
import { CATEGORY_TYPES, SKILL_CATEGORIES } from '@/lib/constants';
import { useSkills } from '@/hooks/useSkills';
import { useToast } from '@/hooks/useToast';
import { SkillCategoryType } from '@/types';

interface AddSkillModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type AddSkillInput = z.input<typeof addSkillSchema>;
type AddSkillOutput = z.output<typeof addSkillSchema>;

const colors = ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

export default function AddSkillModal({ open, onOpenChange }: AddSkillModalProps): JSX.Element | null {
  const { createSkill } = useSkills();
  const { showSuccess, showError } = useToast();

  const form = useForm<AddSkillInput, unknown, AddSkillOutput>({
    resolver: zodResolver(addSkillSchema),
    defaultValues: { name: '', category: 'Technical Skills', subCategory: 'Coding', targetHours: 40, color: colors[0] },
    mode: 'onChange',
  });

  const selectedCategory = form.watch('category') as SkillCategoryType;
  const subCategories = useMemo(() => SKILL_CATEGORIES[selectedCategory] ?? [], [selectedCategory]);

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      const timestamp = new Date().toISOString();
      await createSkill.mutateAsync({
        id: crypto.randomUUID(),
        name: values.name,
        category: values.category,
        subCategory: values.subCategory,
        targetHours: values.targetHours,
        hoursSpent: 0,
        color: values.color,
        createdAt: timestamp,
        updatedAt: timestamp,
      });
      showSuccess('Skill added');
      onOpenChange(false);
      form.reset();
    } catch (_error: unknown) {
      showError('Could not add skill');
    }
  });

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-xl border bg-background p-4">
        <h3 className="mb-3 text-lg font-semibold">Add Skill</h3>

        <input className={`w-full rounded-md border p-2 ${form.formState.errors.name ? 'border-red-500' : form.watch('name') ? 'border-emerald-500' : ''}`} placeholder="Skill name" {...form.register('name')} />
        <p className="mt-1 text-xs text-red-600 transition-opacity">{form.formState.errors.name?.message}</p>

        <select className={`mt-2 w-full rounded-md border p-2 ${form.formState.errors.category ? 'border-red-500' : 'border-emerald-500'}`} {...form.register('category')} onChange={(event) => { const nextCategory = event.target.value as SkillCategoryType; form.setValue('category', nextCategory); form.setValue('subCategory', SKILL_CATEGORIES[nextCategory][0]); }}>
          {CATEGORY_TYPES.map((category) => <option key={category} value={category}>{category}</option>)}
        </select>
        <p className="mt-1 text-xs text-red-600 transition-opacity">{form.formState.errors.category?.message}</p>

        <select className={`mt-2 w-full rounded-md border p-2 ${form.formState.errors.subCategory ? 'border-red-500' : form.watch('subCategory') ? 'border-emerald-500' : ''}`} {...form.register('subCategory')}>
          {subCategories.map((subCategory) => <option key={subCategory} value={subCategory}>{subCategory}</option>)}
        </select>
        <p className="mt-1 text-xs text-red-600 transition-opacity">{form.formState.errors.subCategory?.message}</p>

        <input type="number" className={`mt-2 w-full rounded-md border p-2 ${form.formState.errors.targetHours ? 'border-red-500' : 'border-emerald-500'}`} {...form.register('targetHours')} />
        <p className="mt-1 text-xs text-red-600 transition-opacity">{form.formState.errors.targetHours?.message}</p>

        <div className="mt-2 flex gap-2">{colors.map((color) => <button type="button" key={color} onClick={() => form.setValue('color', color)} className="size-7 rounded-full border" style={{ background: color }} aria-label={`Select ${color} color`} />)}</div>

        <div className="mt-4 flex justify-end gap-2">
          <button type="button" className="rounded-md border px-3 py-1" onClick={() => onOpenChange(false)}>Cancel</button>
          <button type="submit" className="rounded-md bg-blue-600 px-3 py-1 text-white">Save</button>
        </div>
      </form>
    </div>
  );
}
