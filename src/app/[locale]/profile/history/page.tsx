import { Suspense } from 'react';
import { getServerSession } from 'next-auth';
import { getUserHistory } from '@/features/history';
import { authConfig } from '@/shared/config';
import { Loader } from '@/shared/ui';
import History from '@/widgets/History';

async function HistoryContent() {
  const session = await getServerSession(authConfig);

  if (!session?.user?.id) {
    return <div>No history</div>;
  }

  const data = await getUserHistory(Number(session.user.id));

  return <History data={data} />;
}

const HistoryPage = () => {
  return (
    <section>
      <Suspense fallback={<Loader />}>
        <HistoryContent />
      </Suspense>
    </section>
  );
};

export default HistoryPage;
