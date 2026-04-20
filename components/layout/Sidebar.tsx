'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bolt, ChevronsLeft, ChevronsRight, ClipboardList, LayoutDashboard, Menu, Settings, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/today-work', label: "Today's Work", icon: ClipboardList },
  { href: '/skills', label: 'Skills', icon: Bolt },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar(): JSX.Element {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen, sidebarMinimized, toggleSidebarMinimized, userName } = useAppStore();

  return (
    <>
      <button type="button" aria-label="Toggle sidebar" className="fixed left-4 top-4 z-40 rounded-md border bg-background p-2 lg:hidden" onClick={() => setSidebarOpen(true)}>
        <Menu className="size-4" />
      </button>
      <div className={cn('fixed inset-0 z-40 bg-black/50 lg:hidden', sidebarOpen ? 'block' : 'hidden')} onClick={() => setSidebarOpen(false)} role="presentation" />
      <aside className={cn('fixed left-0 top-0 z-50 h-screen border-r bg-background p-4 transition-all duration-300 lg:translate-x-0', sidebarMinimized ? 'w-[86px]' : 'w-[260px]', sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0')}>
        <div className="mb-8 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 overflow-hidden text-xl font-bold">
            <Bolt className="size-5 shrink-0 text-amber-500" />
            {!sidebarMinimized && <span>DevTrackr</span>}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Minimize sidebar" className="hidden rounded border p-1 lg:inline-flex" onClick={toggleSidebarMinimized}>
              {sidebarMinimized ? <ChevronsRight className="size-4" /> : <ChevronsLeft className="size-4" />}
            </button>
            <button type="button" aria-label="Close sidebar" className="lg:hidden" onClick={() => setSidebarOpen(false)}><X className="size-4" /></button>
          </div>
        </div>
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} className={cn('flex items-center rounded-md px-3 py-2 text-sm transition-colors', sidebarMinimized ? 'justify-center' : 'gap-2', active ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300' : 'hover:bg-muted')} title={item.label}>
                <Icon className="size-4 shrink-0" /> {!sidebarMinimized && item.label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/profile"
          className={cn(
            'absolute bottom-4 left-4 right-4 rounded-lg border p-3 transition-colors hover:bg-muted',
            sidebarMinimized ? 'px-2' : '',
          )}
          title="Open profile"
        >
          <div className={cn('flex items-center', sidebarMinimized ? 'justify-center' : 'gap-3')}>
            <div className="grid size-10 place-items-center rounded-full bg-muted font-semibold">DV</div>
            {!sidebarMinimized && (
              <div>
                <p className="text-sm font-medium">{userName || 'Guest User'}</p>
                <p className="text-xs text-muted-foreground">Free Plan</p>
              </div>
            )}
          </div>
        </Link>
      </aside>
    </>
  );
}
