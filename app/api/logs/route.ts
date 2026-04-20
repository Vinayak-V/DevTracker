import { NextResponse } from 'next/server';
import { createLogData, getLogsData } from '@/lib/server-data';
import { DateRange, DailyLog } from '@/types';

export async function GET(request: Request): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(request.url);
    const range = (searchParams.get('range') as DateRange | null) ?? '7d';
    const data = await getLogsData(range);
    return NextResponse.json(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch logs';
    return NextResponse.json({ message }, { status: 500 });
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = (await request.json()) as DailyLog;
    const created = await createLogData(body);
    return NextResponse.json(created, { status: 201 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to add log';
    return NextResponse.json({ message }, { status: 500 });
  }
}
