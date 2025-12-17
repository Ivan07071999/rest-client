'use client';

import { useTranslations } from 'use-intl';
import SendForm from '@/entities/SendForm/SendForm';
import TabList from '@/entities/TabList/TabList';
import RequestHead from '@/entities/RequestHead/RequestHead';
import RequestContainer from '@/entities/RequestContainer/RequestContainer';

const RESTClient = () => {
  const t = useTranslations('RestClientPage');
  return (
    <div>
      <h2>{t('head')}</h2>
      <p>{t('description')}</p>
      <div>
        <SendForm />
        <TabList />
        <RequestHead />
        <RequestContainer />
      </div>
    </div>
  );
};

export default RESTClient;
