import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/prisma-db';
import { authConfig } from '@/shared/config';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authConfig);
    const userId = session?.user?.id;

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { historyEntry } = body;

    if (!historyEntry) {
      return NextResponse.json({ error: 'No data available' }, { status: 400 });
    }

    await prisma.user.update({
      where: { id: Number(userId) },
      data: {
        history: {
          create: {
            method: historyEntry.method,
            endpoint: historyEntry.endpoint,
            status: historyEntry.status,
            duration: historyEntry.duration,
            size: historyEntry.size,
            time: historyEntry.time,
            data: historyEntry.data,
            body: historyEntry.body,
            headers: historyEntry.headers,
          },
        },
      },
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error('Error adding history:', error);
    return NextResponse.json(
      { error: 'Failed to add story' },
      { status: 500 }
    );
  }
}
