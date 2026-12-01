import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/prisma-db';
import { authConfig } from '@/shared/config';

export async function GET() {
  try {
    const session = await getServerSession(authConfig);
    const userId = session?.user?.id;

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const history = await prisma.history.findMany({
      where: { userId: Number(userId) },
      orderBy: { time: 'desc' },
    });

    return NextResponse.json(history);
  } catch (error) {
    console.error('Error getting history:', error);
    return NextResponse.json(
      { error: 'Failed to load history' },
      { status: 500 }
    );
  }
}
