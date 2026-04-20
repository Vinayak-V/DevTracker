'use client';

import { WifiOff, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function OfflineBanner(): JSX.Element | null {
  const [isOffline, setIsOffline] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onOnline = (): void => {
      setIsOffline(false);
      setDismissed(false);
    };
    const onOffline = (): void => setIsOffline(true);

    setIsOffline(!window.navigator.onLine);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  if (!isOffline || dismissed) return null;

  return (
    <div className="fixed inset-x-0 top-0 z-50 border-b border-yellow-300 bg-yellow-100 px-4 py-2 text-sm text-yellow-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
        <p className="flex items-center gap-2"><WifiOff className="size-4" /> You’re offline. Changes will sync when reconnected.</p>
        <button type="button" aria-label="Dismiss offline banner" onClick={() => setDismissed(true)}><X className="size-4" /></button>
      </div>
    </div>
  );
}
