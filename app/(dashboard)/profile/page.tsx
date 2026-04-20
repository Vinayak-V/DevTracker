'use client';

import Link from 'next/link';
import { useAppStore } from '@/store/useAppStore';

export default function ProfilePage(): JSX.Element {
  const { userName, userEmail, isAuthenticated, logout } = useAppStore();

  return (
    <div className="mx-auto max-w-2xl space-y-4 rounded-xl border p-6">
      <h2 className="text-xl font-semibold">Profile</h2>
      <p className="text-sm text-muted-foreground">Username: {userName || 'Not set'}</p>
      <p className="text-sm text-muted-foreground">Email: {userEmail || 'Not set'}</p>
      <p className="text-sm text-muted-foreground">Status: {isAuthenticated ? 'Logged in' : 'Guest'}</p>
      <div className="flex gap-2">
        {!isAuthenticated && <Link href="/login" className="rounded-md bg-blue-600 px-3 py-1 text-sm text-white">Login</Link>}
        <Link href="/register" className="rounded-md border px-3 py-1 text-sm">Register</Link>
        {isAuthenticated && <button type="button" className="rounded-md border px-3 py-1 text-sm" onClick={logout}>Logout</button>}
      </div>
    </div>
  );
}
