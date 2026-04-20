'use client';

import { create } from 'zustand';
import { DailyLog, DateRange, Skill } from '@/types';

interface AppStore {
  selectedSkill: string | null;
  dateRange: DateRange;
  sidebarOpen: boolean;
  sidebarMinimized: boolean;
  saving: boolean;
  localSkills: Skill[];
  localLogs: DailyLog[];
  isAuthenticated: boolean;
  userName: string;
  userEmail: string;
  setSelectedSkill: (skillId: string | null) => void;
  setDateRange: (range: DateRange) => void;
  setSidebarOpen: (open: boolean) => void;
  setSidebarMinimized: (minimized: boolean) => void;
  toggleSidebarMinimized: () => void;
  setSaving: (saving: boolean) => void;
  addSkill: (skill: Skill) => void;
  addLog: (log: DailyLog) => void;
  login: (userName: string, userEmail: string) => void;
  logout: () => void;
}

export const useAppStore = create<AppStore>((set) => ({
  selectedSkill: null,
  dateRange: '7d',
  sidebarOpen: false,
  sidebarMinimized: false,
  saving: false,
  localSkills: [],
  localLogs: [],
  isAuthenticated: false,
  userName: '',
  userEmail: '',
  setSelectedSkill: (selectedSkill) => set({ selectedSkill }),
  setDateRange: (dateRange) => set({ dateRange }),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  setSidebarMinimized: (sidebarMinimized) => set({ sidebarMinimized }),
  toggleSidebarMinimized: () => set((state) => ({ sidebarMinimized: !state.sidebarMinimized })),
  setSaving: (saving) => set({ saving }),
  addSkill: (skill) => set((state) => ({ localSkills: [...state.localSkills, skill] })),
  addLog: (log) => set((state) => ({ localLogs: [...state.localLogs, log] })),
  login: (userName, userEmail) => set({ isAuthenticated: true, userName, userEmail }),
  logout: () => set({ isAuthenticated: false, userName: '', userEmail: '' }),
}));
