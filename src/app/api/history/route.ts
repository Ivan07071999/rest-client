// src/app/api/history/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/prisma-db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    let history;

    if (userId) {
      history = await prisma.history.findMany({
        where: { userId: Number(userId) },
        orderBy: { time: 'desc' },
      });
    } else {
      history = await prisma.history.findMany({
        orderBy: { time: 'desc' },
      });
    }

    return NextResponse.json(history);
  } catch (error) {
    console.error('Ошибка при получении истории:', error);
    return NextResponse.json(
      { error: 'Не удалось загрузить историю' },
      { status: 500 }
    );
  }
}
