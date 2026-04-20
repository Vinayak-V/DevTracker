'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';

const FIRST_LOGIN_USERS_KEY = 'devtrackr-known-users';
const FIRST_LOGIN_HINT_KEY = 'devtrackr-show-start-fresh-hint';

export default function LoginPage(): JSX.Element {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAppStore();
  const router = useRouter();

  return (
    <main className="grid min-h-screen place-items-center p-4">
      <form
        className="w-full max-w-md space-y-3 rounded-xl border p-5"
        onSubmit={(event) => {
          event.preventDefault();
          if (name.trim() && email.trim() && password.trim()) {
            const knownUsers = JSON.parse(window.localStorage.getItem(FIRST_LOGIN_USERS_KEY) ?? '[]') as string[];
            const normalizedEmail = email.trim().toLowerCase();
            const isFirstLogin = !knownUsers.includes(normalizedEmail);
            if (isFirstLogin) {
              window.localStorage.setItem(FIRST_LOGIN_USERS_KEY, JSON.stringify([...knownUsers, normalizedEmail]));
              window.sessionStorage.setItem(FIRST_LOGIN_HINT_KEY, '1');
            }
            login(name.trim(), email.trim());
            router.push('/dashboard');
          }
        }}
      >
        <h1 className="text-xl font-semibold">Login</h1>
        <input value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-md border p-2" placeholder="Name" />
        <input value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-md border p-2" placeholder="Email" type="email" />
        <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-md border p-2" placeholder="Password" />
        <button type="submit" className="w-full rounded-md bg-blue-600 p-2 text-white">Sign in</button>
      </form>
    </main>
  );
}
