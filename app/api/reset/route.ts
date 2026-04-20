import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';

export async function POST(): Promise<NextResponse> {
  try {
    const db = await getDb();
    await Promise.all([
      db.collection('skills').deleteMany({}),
      db.collection('logs').deleteMany({}),
      db.collection('projects').deleteMany({}),
    ]);

    return NextResponse.json({ message: 'Workspace cleared' });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to reset workspace';
    return NextResponse.json({ message }, { status: 500 });
  }
}
