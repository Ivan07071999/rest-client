import { Suspense } from 'react';
import { getServerSession, Session } from 'next-auth';
import Loader from '@/shared/ui/Loader/Loader';
import History from '@/widgets/History/History';
import { authConfig } from '@/shared/config/auth';
import { getUserHistory } from '@/features/history/getUserHistory';

const HistoryPage = async () => {
  const session: Session | null = await getServerSession(authConfig);
  console.log('history session', session);
  if (!session) return <div>No history</div>;

  const data = await getUserHistory(Number(session.user.id));
  console.log("HISTORY", data);

  return (
    <section>
      <Suspense fallback={<Loader />}>
        <History data={data} />
      </Suspense>
    </section>
  );
};

export default HistoryPage;
