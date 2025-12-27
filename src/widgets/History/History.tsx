'use client';

import { useTranslations } from 'next-intl';
import HistoryTable from '@/entities/HistoryTable/HistoryTable';
import styles from './History.module.css';

const History = (data) => {
  const t = useTranslations('HistoryPage');
  console.log('client data', data);

  return (
    <>
      <h1>{t('head')}</h1>
      <p>{t('description')}</p>
      <div className={styles.container}>
        <div className={styles.head}>{t('table.title')}</div>
        <table className={styles.table}>
          <thead>
            <tr className={styles['table-row']}>
              <th>method</th>
              <th>endpoint</th>
              <th>status</th>
              <th>duration</th>
              <th>size</th>
              <th>time</th>
            </tr>
          </thead>
          <tbody>
            {data.data.map((item) => (
              <HistoryTable key={item.id} data={item} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default History;
