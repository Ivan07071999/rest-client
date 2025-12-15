import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL,
});

export const prisma = new PrismaClient({ adapter });

// const addUsers = async () => {
//   const count = await prisma.user.count();
//   if (count === 0) {
//     await prisma.user.createMany({
//       data: [
//         {
//           email: 'gonGondon@mail.ru',
//           password: '123qwer',
//           history: ['my reqest'],
//         },
//         {
//           email: 'gonGondon1@mail.ru',
//           password: '123qwer',
//           history: ['my reqest1'],
//         },
//         {
//           email: 'gonGondon2@mail.ru',
//           password: '123qwer',
//           history: ['my reqest2'],
//         },
//       ],
//     });
//   }
// };

// addUsers();

// CRUD
export async function getUsers() {
  return prisma.user.findMany();
}

export async function getUser(id: number) {
  return prisma.user.findUnique({
    where: { id },
  });
}

export async function addUser(
  email: string,
  password: string,
  username: string,
  history: string[]
) {
  return prisma.user.create({
    data: { email, password, history, username },
  });
}
