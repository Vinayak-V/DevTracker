'use client';

import Link from 'next/link';

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }): JSX.Element {
  return (
    <html lang="en">
      <body className="grid min-h-screen place-items-center p-4">
        <div className="max-w-md rounded-xl border p-6 text-center">
          <svg aria-hidden="true" viewBox="0 0 120 120" className="mx-auto mb-3 size-20"><circle cx="60" cy="60" r="54" fill="#DBEAFE" /><rect x="40" y="35" width="40" height="50" rx="8" fill="#2563EB" /><circle cx="52" cy="53" r="4" fill="white" /><circle cx="68" cy="53" r="4" fill="white" /></svg>
          <h2 className="text-xl font-semibold">Something went wrong</h2>
          <p className="mt-1 text-sm text-muted-foreground">The robot had a hiccup. Please try again.</p>
          <div className="mt-4 flex justify-center gap-2">
            <button type="button" onClick={reset} className="rounded-md border px-3 py-1">Try again</button>
            <Link href="/dashboard" className="rounded-md bg-blue-600 px-3 py-1 text-white">Go to Dashboard</Link>
          </div>
        </div>
      </body>
    </html>
  );
}
