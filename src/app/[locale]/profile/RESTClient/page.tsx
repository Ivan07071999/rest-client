import { Suspense } from 'react';
import RESTClient from '@/widgets/RESTClient/RESTClient';
import Loader from '@/shared/ui/Loader/Loader';

const RESTClientPage = () => {
  return (

    <section>
      <Suspense fallback={<Loader />}>
        <RESTClient />
      </Suspense>
    </section>
  );
};

export default RESTClientPage;
