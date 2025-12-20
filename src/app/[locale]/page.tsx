import { getUsers } from '@/prisma-db';
import HomeSection from '@/widgets/HomeSection/HomeSection';

export default async function Page() {
  const users = await getUsers();
  console.log('users', users);

  return <HomeSection />;
}
