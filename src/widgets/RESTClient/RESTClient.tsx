'use client';

import { useTranslations } from 'use-intl';
import SendForm from '@/entities/SendForm/SendForm';
import TabList from '@/entities/TabList/TabList';
import Response from '@/entities/Response/Response';
import './RESTClient.css';
import Switcher from '@/entities/Switcher';
import { getSnippet } from '@/features/requests/snippets';

const RESTClient = () => {

  const t = useTranslations('RestClientPage');
  return (
    <div className='rest-wrapper'>
      <div className='rest-head-container'>
        <h2 className="rest-subhead">{t('head')}</h2>
        <p className="rest-description">{t('description')}</p>
      </div>
      <div className="rest-container">
        <div className="request-container">
          <SendForm />
          <div>
            <TabList />
            <Switcher />
          </div>
        </div>
        <Response />
      </div>
    </div>
  );
};

export default RESTClient;
