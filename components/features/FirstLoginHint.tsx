'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

const FIRST_LOGIN_HINT_KEY = 'devtrackr-show-start-fresh-hint';

export default function FirstLoginHint(): null {
  const router = useRouter();

  useEffect(() => {
    const shouldShow = window.sessionStorage.getItem(FIRST_LOGIN_HINT_KEY);
    if (shouldShow !== '1') return;

    toast.info('First login tip: open Settings and click "Start Fresh" to clear demo data.', {
      duration: 10000,
      action: {
        label: 'Open Settings',
        onClick: () => router.push('/settings'),
      },
    });

    window.sessionStorage.removeItem(FIRST_LOGIN_HINT_KEY);
  }, [router]);

  return null;
}
