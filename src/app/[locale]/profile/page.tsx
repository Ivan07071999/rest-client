import { Suspense } from 'react';
import { getServerSession } from 'next-auth';
import { authConfig } from '@/shared/config';
import { Loader } from '@/shared/ui';
import UserProfile from '@/widgets/UserProfile';

async function ProfileContent() {
  const session = await getServerSession(authConfig);

  return <UserProfile session={session} />;
}

export default function Profile() {
  return (
    <section>
      <Suspense fallback={<Loader />}>
        <ProfileContent />
      </Suspense>
    </section>
  );
}
