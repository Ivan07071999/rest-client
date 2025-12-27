import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL,
});

export const prisma = new PrismaClient({ adapter });

// const addUsers = async () => {
//   const count = await prisma.user.count();
//   if (count === 0) {
//     await prisma.user.create({
//       data: {
//         email: 'gonGondon@mail.ru',
//         password: '123qwer',
//         username: 'gonGondon',
//         history: {
//           create: [
//             {
//               method: 'GET',
//               endpoint: '/api/example',
//               status: '200 OK',
//               duration: '120ms',
//               size: '2KB',
//               time: '2025-12-27T12:00:00Z',
//             },
//             {
//               method: 'POST',
//               endpoint: '/api/example',
//               status: '201 Created',
//               duration: '150ms',
//               size: '3KB',
//               time: '2025-12-27T12:05:00Z',
//             },
//           ],
//         },
//       },
//     });

//     await prisma.user.create({
//       data: {
//         email: 'gonGondon1@mail.ru',
//         password: '123qwer',
//         username: 'gonGondon1',
//         history: {
//           create: [
//             {
//               method: 'PUT',
//               endpoint: '/api/example/1',
//               status: '204 No Content',
//               duration: '90ms',
//               size: '1KB',
//               time: '2025-12-27T13:00:00Z',
//             },
//           ],
//         },
//       },
//     });

//     await prisma.user.create({
//       data: {
//         email: 'gonGondon2@mail.ru',
//         password: '123qwer',
//         username: 'gonGondon2',
//         history: {
//           create: [
//             {
//               method: 'DELETE',
//               endpoint: '/api/example/2',
//               status: '200 OK',
//               duration: '180ms',
//               size: '0KB',
//               time: '2025-12-27T14:00:00Z',
//             },
//           ],
//         },
//       },
//     });
//   }
// };

// addUsers()
//   .then(() => console.log('Пользователи с историей успешно добавлены'))
//   .catch((err) => console.error('Ошибка добавления пользователей:', err))
//   .finally(() => prisma.$disconnect());

// CRUD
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

// export async function addUser(
//   email: string,
//   password: string,
//   username: string,
//   history: any[]
// ) {
//   return prisma.user.create({
//     data: { email, password, history, username },
//   });
// }
