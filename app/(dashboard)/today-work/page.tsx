'use client';

import { useMemo, useState } from 'react';
import { useSkills } from '@/hooks/useSkills';
import { useLogs } from '@/hooks/useLogs';
import { CATEGORY_TYPES, CHART_COLORS, SKILL_CATEGORIES } from '@/lib/constants';
import { SkillCategoryType } from '@/types';
import { useToast } from '@/hooks/useToast';

export default function TodayWorkPage(): JSX.Element {
  const { data: skills = [], createSkill } = useSkills();
  const { createLog } = useLogs();
  const { showSuccess, showError } = useToast();

  const [skillName, setSkillName] = useState('');
  const [category, setCategory] = useState<SkillCategoryType>('Technical Skills');
  const [subCategory, setSubCategory] = useState(SKILL_CATEGORIES['Technical Skills'][0]);
  const [targetHours, setTargetHours] = useState(40);

  const [selectedSkillId, setSelectedSkillId] = useState('');
  const [hours, setHours] = useState(1);
  const [notes, setNotes] = useState('');
  const [tasksCompleted, setTasksCompleted] = useState(1);

  const subCategories = useMemo(() => SKILL_CATEGORIES[category], [category]);

  const handleAddSkill = async (): Promise<void> => {
    try {
      if (!skillName.trim() || targetHours <= 0) {
        showError('Enter a valid skill name and target hours');
        return;
      }
      const timestamp = new Date().toISOString();
      await createSkill.mutateAsync({
        id: crypto.randomUUID(),
        name: skillName.trim(),
        category,
        subCategory,
        targetHours,
        hoursSpent: 0,
        color: CHART_COLORS[Math.floor(Math.random() * CHART_COLORS.length)],
        createdAt: timestamp,
        updatedAt: timestamp,
      });
      setSkillName('');
      setTargetHours(40);
      showSuccess('Skill added to your workspace');
    } catch (_error: unknown) {
      showError('Could not add skill');
    }
  };

  const handleLogWork = async (): Promise<void> => {
    try {
      if (!selectedSkillId || hours < 0.5 || hours > 16) {
        showError('Select a skill and enter 0.5 to 16 hours');
        return;
      }
      await createLog.mutateAsync({
        id: crypto.randomUUID(),
        skillId: selectedSkillId,
        date: new Date().toISOString(),
        hoursLogged: hours,
        notes,
        tasksCompleted,
      });
      setHours(1);
      setNotes('');
      setTasksCompleted(1);
      showSuccess('Today\u2019s work logged');
    } catch (_error: unknown) {
      showError('Could not log work');
    }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="rounded-xl border p-4">
        <h2 className="text-lg font-semibold">Create Skill</h2>
        <p className="mt-1 text-sm text-muted-foreground">Start by adding what you want to track.</p>

        <input value={skillName} onChange={(event) => setSkillName(event.target.value)} placeholder="Skill name" className="mt-3 w-full rounded-md border p-2" />
        <select value={category} onChange={(event) => { const next = event.target.value as SkillCategoryType; setCategory(next); setSubCategory(SKILL_CATEGORIES[next][0]); }} className="mt-2 w-full rounded-md border p-2">
          {CATEGORY_TYPES.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select value={subCategory} onChange={(event) => setSubCategory(event.target.value)} className="mt-2 w-full rounded-md border p-2">
          {subCategories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <input type="number" min={1} value={targetHours} onChange={(event) => setTargetHours(Number(event.target.value))} className="mt-2 w-full rounded-md border p-2" />

        <button type="button" onClick={handleAddSkill} className="mt-3 rounded-md bg-blue-600 px-3 py-2 text-sm text-white">Add Skill</button>
      </section>

      <section className="rounded-xl border p-4">
        <h2 className="text-lg font-semibold">Log Today&apos;s Work</h2>
        <p className="mt-1 text-sm text-muted-foreground">Record what you completed today.</p>

        <select value={selectedSkillId} onChange={(event) => setSelectedSkillId(event.target.value)} className="mt-3 w-full rounded-md border p-2">
          <option value="">Select a skill</option>
          {skills.map((skill) => <option key={skill.id} value={skill.id}>{skill.name}</option>)}
        </select>
        <input type="number" min={0.5} max={16} step={0.5} value={hours} onChange={(event) => setHours(Number(event.target.value))} className="mt-2 w-full rounded-md border p-2" />
        <textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Notes" className="mt-2 w-full rounded-md border p-2" />
        <input type="number" min={0} value={tasksCompleted} onChange={(event) => setTasksCompleted(Number(event.target.value))} className="mt-2 w-full rounded-md border p-2" />

        <button type="button" onClick={handleLogWork} className="mt-3 rounded-md bg-emerald-600 px-3 py-2 text-sm text-white" disabled={!skills.length}>
          {skills.length ? 'Log Work' : 'Add a skill first'}
        </button>
      </section>
    </div>
  );
}
