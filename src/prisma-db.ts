import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL,
});

export const prisma = new PrismaClient({ adapter });

export async function getUsers() {
  return prisma.user.findMany({
    include: { history: true },
  });
}

export async function getUser(id: number) {
  return prisma.user.findUnique({
    where: { id },
    include: { history: true },
  });
}
