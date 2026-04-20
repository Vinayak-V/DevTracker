import { NextResponse } from 'next/server';
import { getUserStatsData } from '@/lib/server-data';
import { DateRange } from '@/types';

export async function GET(request: Request): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(request.url);
    const range = (searchParams.get('range') as DateRange | null) ?? '7d';
    const data = await getUserStatsData(range);
    return NextResponse.json(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch stats';
    return NextResponse.json({ message }, { status: 500 });
  }
}
