import { NextResponse } from 'next/server';
import { getStreakData } from '@/lib/server-data';

export async function GET(): Promise<NextResponse> {
  try {
    const data = await getStreakData();
    return NextResponse.json(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch streak';
    return NextResponse.json({ message }, { status: 500 });
  }
}
