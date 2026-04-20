'use client';

import Sidebar from '@/components/layout/Sidebar';
import Topbar from '@/components/layout/Topbar';
import { useAppStore } from '@/store/useAppStore';
import FirstLoginHint from '@/components/features/FirstLoginHint';

export default function DashboardLayout({ children }: { children: React.ReactNode }): JSX.Element {
  const { sidebarMinimized } = useAppStore();

  return (
    <div className="min-h-screen bg-background">
      <FirstLoginHint />
      <Sidebar />
      <div className={sidebarMinimized ? 'lg:pl-[86px]' : 'lg:pl-[260px]'}>
        <Topbar />
        <main className="animate-fade-in overflow-x-hidden p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
