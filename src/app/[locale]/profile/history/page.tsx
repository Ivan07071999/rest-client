import { getServerSession } from 'next-auth';
import { getUserHistory } from '@/features/history';
import { authConfig } from '@/shared/config';
import History from '@/widgets/History';

export default async function HistoryPage() {
  const session = await getServerSession(authConfig);
  const userId = session?.user?.id;

  if (!userId) {
    return <History />;
  }

  const data = await getUserHistory(Number(userId));

  return <History data={data ?? []} />;
}
