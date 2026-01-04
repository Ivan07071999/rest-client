import { getServerSession, Session } from 'next-auth';
import { Suspense } from 'react';
import { authConfig } from '@/shared/config/auth';
import UserProfile from '@/widgets/UserProfile/UserProfile';
import Loader from '@/shared/ui/Loader/Loader';

export default async function Profile() {
  const session: Session | null = await getServerSession(authConfig);
  console.log('session', session);

  return (
    <section>
      <Suspense fallback={<Loader />}>
        <UserProfile session={session} />
      </Suspense>
    </section>
  );
}
