import { getServerSession } from 'next-auth';
import { authConfig } from '@/shared/config';
import UserProfile from '@/widgets/UserProfile';

export default async function ProfilePage() {
  const session = await getServerSession(authConfig);

  return <UserProfile session={session} />;
}
