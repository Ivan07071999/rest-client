import { historyEntryType } from '@/entities/SendForm/SendForm';
import { prisma } from '@/prisma-db';

export const getUserHistory = async (
  id: number
): Promise<historyEntryType[] | undefined> => {
  try {
    const data = await prisma.history.findMany({
      where: { userId: id },
      orderBy: { time: 'desc' },
    });

    return data;
  } catch (error) {
    if (error instanceof Error) {
      new Error('Failed to load history', error);
    }
  }
};
