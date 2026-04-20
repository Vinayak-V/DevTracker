'use client';

import { useQuery } from '@tanstack/react-query';
import { getProjects } from '@/lib/api';

export default function ProjectsPage(): JSX.Element {
  const { data = [], isLoading } = useQuery({ queryKey: ['projects'], queryFn: getProjects });

  if (isLoading) return <p className="text-sm text-muted-foreground">Loading projects...</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Projects</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {data.map((project) => (
          <article key={project.id} className="rounded-xl border p-4">
            <h3 className="font-semibold">{project.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{project.description}</p>
            <p className="mt-2 text-sm">Progress: {project.progress}%</p>
            <div className="mt-2 h-2 rounded bg-muted"><div className="h-2 rounded bg-blue-600" style={{ width: `${project.progress}%` }} /></div>
          </article>
        ))}
      </div>
    </div>
  );
}
