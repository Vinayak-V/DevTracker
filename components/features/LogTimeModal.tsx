'use client';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { logTimeSchema } from '@/lib/validations';
import { useLogs } from '@/hooks/useLogs';
import { useToast } from '@/hooks/useToast';

type LogTimeInput = z.input<typeof logTimeSchema>;
type LogTimeOutput = z.output<typeof logTimeSchema>;

interface LogTimeModalProps { open: boolean; onOpenChange: (open: boolean) => void; preselectedSkillId: string; }

export default function LogTimeModal({ open, onOpenChange, preselectedSkillId }: LogTimeModalProps): JSX.Element | null {
  const { createLog } = useLogs();
  const { showSuccess } = useToast();
  const form = useForm<LogTimeInput, unknown, LogTimeOutput>({ resolver: zodResolver(logTimeSchema), defaultValues: { skillId: preselectedSkillId, date: new Date().toISOString().slice(0,10), hours: 1, notes: '', tasksCompleted: 0 }, mode: 'onChange' });

  const onSubmit = form.handleSubmit(async (values) => {
    await createLog.mutateAsync({ id: crypto.randomUUID(), skillId: values.skillId, date: new Date(values.date).toISOString(), hoursLogged: values.hours, notes: values.notes ?? '', tasksCompleted: values.tasksCompleted });
    showSuccess('Time logged');
    onOpenChange(false);
  });

  if (!open) return null;
  return <div className="fixed inset-0 z-50 grid place-items-center bg-black/40"><form className="w-full max-w-md rounded-xl border bg-background p-4" onSubmit={onSubmit}><h3 className="mb-2 font-semibold">Log Time</h3><input type="date" className="w-full rounded border p-2" {...form.register('date')} /><input type="number" step="0.5" className="mt-2 w-full rounded border p-2" {...form.register('hours')} /><textarea className="mt-2 w-full rounded border p-2" {...form.register('notes')} /><input type="number" className="mt-2 w-full rounded border p-2" {...form.register('tasksCompleted')} /><div className="mt-3 flex justify-end gap-2"><button type="button" onClick={() => onOpenChange(false)} className="rounded border px-3 py-1">Cancel</button><button type="submit" className="rounded bg-blue-600 px-3 py-1 text-white">Save</button></div></form></div>;
}
