import { Suspense } from 'react';
import Loader from '@/shared/ui/Loader/Loader';
import Variables from '@/widgets/Variables/Variables';

const VariablesPage = () => {
  return (
    <section>
      <Suspense fallback={<Loader />}>
        <Variables />
      </Suspense>
    </section>
  );
};

export default VariablesPage;
