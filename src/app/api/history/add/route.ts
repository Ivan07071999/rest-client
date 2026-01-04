import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/prisma-db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, historyEntry } = body;

    if (!userId || !historyEntry) {
      return NextResponse.json({ error: 'No data available' }, { status: 400 });
    }
    const updatedUser = await prisma.user.update({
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
      include: { history: true },
    });

    return NextResponse.json(updatedUser, { status: 200 });
  } catch (error) {
    console.error('Error adding history:', error);
    return NextResponse.json(
      { error: 'Failed to add story' },
      { status: 500 }
    );
  }
}
