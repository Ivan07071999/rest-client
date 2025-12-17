import { getServerSession, Session } from 'next-auth';
import { authConfig } from '@/shared/config/auth';
import UserProfile from '@/widgets/UserProfile/UserProfile';

export default async function Profile() {
  const session: Session | null = await getServerSession(authConfig);
  console.log('session', session);

  return (
    <section>
      <UserProfile session={session} />
    </section>
  );
};
