'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addSkill, getSkills } from '@/lib/api';
import { Skill } from '@/types';
import { useAppStore } from '@/store/useAppStore';

const QUERY_KEY = ['skills'];

export function useSkills() {
  const queryClient = useQueryClient();
  const { addSkill: addSkillToStore, setSaving } = useAppStore();

  const query = useQuery({ queryKey: QUERY_KEY, queryFn: getSkills });

  const createSkill = useMutation({
    mutationFn: addSkill,
    onMutate: async (newSkill) => {
      setSaving(true);
      await queryClient.cancelQueries({ queryKey: QUERY_KEY });
      const previous = queryClient.getQueryData<Skill[]>(QUERY_KEY) ?? [];
      queryClient.setQueryData<Skill[]>(QUERY_KEY, [newSkill, ...previous]);
      addSkillToStore(newSkill);
      return { previous };
    },
    onError: (_error, _variables, context) => {
      queryClient.setQueryData(QUERY_KEY, context?.previous ?? []);
    },
    onSettled: () => {
      setSaving(false);
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });

  return { ...query, createSkill };
}
