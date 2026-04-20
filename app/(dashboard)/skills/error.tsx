'use client';

export default function SkillsError({ reset }: { reset: () => void }): JSX.Element {
  return <div className='rounded-xl border border-red-300 bg-red-50 p-4'><p>Could not load skills.</p><button type='button' className='mt-2 rounded border px-3 py-1' onClick={reset}>Try again</button></div>;
}
