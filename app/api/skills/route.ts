import { NextResponse } from 'next/server';
import { createSkillData, getSkillsData } from '@/lib/server-data';
import { Skill } from '@/types';

export async function GET(): Promise<NextResponse> {
  try {
    const data = await getSkillsData();
    return NextResponse.json(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch skills';
    return NextResponse.json({ message }, { status: 500 });
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = (await request.json()) as Skill;
    const created = await createSkillData(body);
    return NextResponse.json(created, { status: 201 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to add skill';
    return NextResponse.json({ message }, { status: 500 });
  }
}
