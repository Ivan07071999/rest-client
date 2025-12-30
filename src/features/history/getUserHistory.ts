import { historyEntryType, HistoryHeaderItem } from '@/entities/SendForm/SendForm';
import { prisma } from '@/prisma-db';

export const getUserHistory = async (
  id: number
): Promise<historyEntryType[] | undefined> => {
  try {
    const data = await prisma.history.findMany({
      where: { userId: id },
      orderBy: { time: 'desc' },
    });

    const formattedData: historyEntryType[] = data.map((item) => ({
      ...item,
      headers: item.headers as HistoryHeaderItem[]
    }));

    return formattedData;
  } catch (error) {
    if (error instanceof Error) {
      new Error('Failed to load history', error);
    }
  }
};
