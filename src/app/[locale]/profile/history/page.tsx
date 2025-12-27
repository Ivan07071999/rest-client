import { Suspense } from 'react';
import Loader from '@/shared/ui/Loader/Loader';
import History from '@/widgets/History/History';
import { prisma } from '@/prisma-db';

const HistoryPage = async () => {
  let data: any[] = [];

  try {
    data = await prisma.history.findMany({
      where: { userId: 2 },
      orderBy: { time: 'desc' },
    });

    console.log('История пользователя:', data);
  } catch (error) {
    console.error('Ошибка получения истории', error);
  }

  return (
    <section>
      <Suspense fallback={<Loader />}>
        <History data={data} />
      </Suspense>
    </section>
  );
};

export default HistoryPage;
