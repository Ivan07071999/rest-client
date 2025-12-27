import { prisma } from "@/prisma-db";

type TypeOfData = {
  method: string;
  endpoint: string;
  status: string;
  duration: string;
  size: string;
  time: string;
};

export async function addHistoryToUser(userId: number, data: TypeOfData) {
  try {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        history: {
          create: {
            method: data.method,
            endpoint: data.endpoint,
            status: data.status,
            duration: data.duration,
            size: data.size,
            time: data.time,
          }
        }
      },
      include: { history: true }
    });
    return updatedUser;
  } catch (err) {
    console.error('ошибка добавления истории', err);
    throw new Error('Не удалось добавить историю');
  }
};
