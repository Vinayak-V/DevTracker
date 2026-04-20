'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addLog, getLogs } from '@/lib/api';
import { DailyLog } from '@/types';
import { useAppStore } from '@/store/useAppStore';

const QUERY_KEY = ['logs'];

export function useLogs() {
  const queryClient = useQueryClient();
  const { addLog: addLogToStore, setSaving, dateRange } = useAppStore();
  const query = useQuery({ queryKey: [...QUERY_KEY, dateRange], queryFn: () => getLogs(dateRange) });

  const createLog = useMutation({
    mutationFn: addLog,
    onMutate: async (newLog) => {
      setSaving(true);
      await queryClient.cancelQueries({ queryKey: QUERY_KEY });
      const previous = queryClient.getQueryData<DailyLog[]>([...QUERY_KEY, dateRange]) ?? [];
      queryClient.setQueryData<DailyLog[]>([...QUERY_KEY, dateRange], [newLog, ...previous]);
      addLogToStore(newLog);
      return { previous };
    },
    onError: (_error, _variables, context) => {
      queryClient.setQueryData([...QUERY_KEY, dateRange], context?.previous ?? []);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['skills'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      queryClient.invalidateQueries({ queryKey: ['streak'] });
    },
    onSettled: () => {
      setSaving(false);
    },
  });

  return { ...query, createLog };
}
