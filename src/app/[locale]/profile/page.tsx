import { getServerSession, Session } from 'next-auth';
import { Provider } from 'react-redux';
import { authConfig } from '@/shared/config/auth';
import UserProfile from '@/widgets/UserProfile/UserProfile';
import { setupStore } from '@/shared/store/store';

const store = setupStore();

export default async function Profile() {
  const session: Session | null = await getServerSession(authConfig);
  console.log('session', session);

  return (
    <section>
      <UserProfile session={session} />
    </section>
  );
}
