import { getServerSession } from 'next-auth';
import { authConfig } from '@/shared/config/auth';

export default async function Profile() {
  const session = await getServerSession(authConfig);
  console.log('session', session);

  return (
    <section>
      <h1>Profile of {session?.user?.name}</h1>
    </section>
  );
};
