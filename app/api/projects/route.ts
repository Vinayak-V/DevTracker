import { NextResponse } from 'next/server';
import { getProjectsData } from '@/lib/server-data';

export async function GET(): Promise<NextResponse> {
  try {
    const data = await getProjectsData();
    return NextResponse.json(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch projects';
    return NextResponse.json({ message }, { status: 500 });
  }
}
