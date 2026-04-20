'use client';

export default function DashboardError({ reset }: { reset: () => void }): JSX.Element {
  return (
    <div className="rounded-xl border border-red-300 bg-red-50 p-6 text-red-700">
      <h2 className="text-lg font-semibold">Dashboard failed to load</h2>
      <button type="button" onClick={reset} className="mt-3 rounded-md border px-3 py-1 text-sm">Try again</button>
    </div>
  );
}
