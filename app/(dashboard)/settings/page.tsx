'use client';

import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { startFresh } from '@/lib/api';
import { useToast } from '@/hooks/useToast';
import { useAppStore } from '@/store/useAppStore';

export default function SettingsPage(): JSX.Element {
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [isResetting, setIsResetting] = useState(false);
  const queryClient = useQueryClient();
  const { showError, showSuccess } = useToast();
  const { setSaving } = useAppStore();

  const handleStartFresh = async (): Promise<void> => {
    const confirmed = window.confirm('This will clear all your skills, logs, and projects. Continue?');
    if (!confirmed) return;

    try {
      setSaving(true);
      setIsResetting(true);
      await startFresh();
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['skills'] }),
        queryClient.invalidateQueries({ queryKey: ['logs'] }),
        queryClient.invalidateQueries({ queryKey: ['projects'] }),
        queryClient.invalidateQueries({ queryKey: ['stats'] }),
        queryClient.invalidateQueries({ queryKey: ['streak'] }),
      ]);
      showSuccess('Workspace reset successfully');
    } catch (_error: unknown) {
      showError('Could not reset workspace');
    } finally {
      setSaving(false);
      setIsResetting(false);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Settings</h2>
      <label className="flex items-center gap-2 rounded-xl border p-4">
        <input type="checkbox" checked={emailUpdates} onChange={(event) => setEmailUpdates(event.target.checked)} />
        Email weekly productivity summary
      </label>
      <section className="rounded-xl border border-red-200 p-4">
        <h3 className="font-semibold text-red-700">Danger Zone</h3>
        <p className="mt-1 text-sm text-muted-foreground">One-click reset clears your current workspace data and starts fresh.</p>
        <button
          type="button"
          onClick={handleStartFresh}
          disabled={isResetting}
          className="mt-3 rounded-md bg-red-600 px-3 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isResetting ? 'Resetting...' : 'Start Fresh'}
        </button>
      </section>
    </div>
  );
}
