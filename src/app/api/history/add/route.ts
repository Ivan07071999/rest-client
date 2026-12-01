import { Prisma } from '@prisma/client';
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/prisma-db';
import { authConfig } from '@/shared/config';

type HeaderInput = {
  key: string;
  value: string;
};

function readText(value: unknown): string | null {
  if (typeof value === 'string' && value.trim() !== '') {
    return value;
  }
  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value);
  }
  return null;
}

function readHeaders(value: unknown): HeaderInput[] | null {
  if (value == null) {
    return [];
  }
  if (!Array.isArray(value)) {
    return null;
  }

  const headers: HeaderInput[] = [];
  for (const item of value) {
    if (typeof item !== 'object' || item === null) {
      return null;
    }
    const record = item as { key?: unknown; value?: unknown };
    if (typeof record.key !== 'string' || typeof record.value !== 'string') {
      return null;
    }
    headers.push({ key: record.key, value: record.value });
  }
  return headers;
}

function readJson(value: unknown): Prisma.InputJsonValue | null {
  if (value == null) {
    return null;
  }
  try {
    return JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authConfig);
    const userId = session?.user?.id;

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json() as { historyEntry?: unknown };
    const entry = body.historyEntry;

    if (typeof entry !== 'object' || entry === null) {
      return NextResponse.json(
        { error: 'History entry is incomplete' },
        { status: 400 }
      );
    }

    const record = entry as Record<string, unknown>;
    const method = readText(record.method);
    const endpoint = readText(record.endpoint);
    const status = readText(record.status);
    const duration = readText(record.duration);
    const size = readText(record.size);
    const time = readText(record.time);
    const headers = readHeaders(record.headers);

    if (
      !method ||
      !endpoint ||
      !status ||
      !duration ||
      !size ||
      !time ||
      !headers
    ) {
      return NextResponse.json(
        { error: 'History entry is incomplete' },
        { status: 400 }
      );
    }

    await prisma.user.update({
      where: { id: Number(userId) },
      data: {
        history: {
          create: {
            method,
            endpoint,
            status,
            duration,
            size,
            time,
            data: readJson(record.data) ?? Prisma.JsonNull,
            body: readJson(record.body) ?? Prisma.JsonNull,
            headers,
          },
        },
      },
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error('Error adding history:', error);
    return NextResponse.json(
      { error: 'Failed to add history' },
      { status: 500 }
    );
  }
}
