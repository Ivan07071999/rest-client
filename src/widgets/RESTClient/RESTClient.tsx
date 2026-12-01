'use client';

import { useTranslations } from 'use-intl';
import './RESTClient.css';
import Response from './ui/Response/Response';
import SendForm from './ui/SendForm/SendForm';
import Switcher from './ui/Switcher';
import TabList from './ui/TabList/TabList';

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
