'use client';

export default function TodayWorkError({ reset }: { reset: () => void }): JSX.Element {
  return (
    <div className="rounded-xl border border-red-300 bg-red-50 p-4">
      <p className="text-sm text-red-700">Could not load Today&apos;s Work.</p>
      <button type="button" className="mt-2 rounded border px-3 py-1 text-sm" onClick={reset}>Try again</button>
    </div>
  );
}
