'use client';

import { useMemo, useState } from 'react';
import AddSkillModal from '@/components/features/AddSkillModal';
import SkillCard from '@/components/features/SkillCard';
import { useSkills } from '@/hooks/useSkills';
import { CATEGORY_TYPES, SKILL_CATEGORIES } from '@/lib/constants';
import { SkillCategoryType } from '@/types';

export default function SkillsPage(): JSX.Element {
  const [category, setCategory] = useState<'all' | SkillCategoryType>('all');
  const [subCategory, setSubCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'hours' | 'recent' | 'progress'>('hours');
  const [open, setOpen] = useState(false);
  const skillsQuery = useSkills();

  const availableSubCategories = useMemo(() => {
    if (category === 'all') return [];
    return SKILL_CATEGORIES[category];
  }, [category]);

  const filtered = useMemo(() => {
    const skills = skillsQuery.data ?? [];
    const byCategory = category === 'all' ? skills : skills.filter((skill) => skill.category === category);
    const bySubCategory = subCategory === 'all' ? byCategory : byCategory.filter((skill) => skill.subCategory === subCategory);

    return [...bySubCategory].sort((a, b) => {
      if (sortBy === 'hours') return b.hoursSpent - a.hoursSpent;
      if (sortBy === 'recent') return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      return b.hoursSpent / b.targetHours - a.hoursSpent / a.targetHours;
    });
  }, [skillsQuery.data, category, subCategory, sortBy]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <select
          value={category}
          onChange={(event) => {
            const nextValue = event.target.value as 'all' | SkillCategoryType;
            setCategory(nextValue);
            setSubCategory('all');
          }}
          className="rounded-md border px-2 py-1 text-sm"
          aria-label="Filter by category"
        >
          <option value="all">All categories</option>
          {CATEGORY_TYPES.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>

        <select
          value={subCategory}
          onChange={(event) => setSubCategory(event.target.value)}
          className="rounded-md border px-2 py-1 text-sm"
          aria-label="Filter by sub-category"
          disabled={category === 'all'}
        >
          <option value="all">All sub-categories</option>
          {availableSubCategories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>

        <select value={sortBy} onChange={(event) => setSortBy(event.target.value as 'hours' | 'recent' | 'progress')} className="rounded-md border px-2 py-1 text-sm" aria-label="Sort skills">
          <option value="hours">Most hours</option>
          <option value="recent">Recently active</option>
          <option value="progress">Progress %</option>
        </select>

        <button type="button" onClick={() => setOpen(true)} className="rounded-md bg-blue-600 px-3 py-1 text-sm text-white">Add Skill</button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((skill) => <SkillCard key={skill.id} skill={skill} />)}
      </div>
      <AddSkillModal open={open} onOpenChange={setOpen} />
    </div>
  );
}
