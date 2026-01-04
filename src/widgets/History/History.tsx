'use client';

import { useTranslations } from 'next-intl';
import HistoryTable from '@/entities/HistoryTable/HistoryTable';
import { historyEntryType } from '@/entities/SendForm/SendForm';
import styles from './History.module.css';

type HistoryProps = { data?: historyEntryType[] };

const History = ({ data } : HistoryProps) => {
  const t = useTranslations('HistoryPage');
  const rows = data ?? [];

  if (data?.length === 0 || !data) return <h1>{t('noHistory')}</h1>;

  return (
    <>
      <h1 className={styles.pageTitle}>{t('head')}</h1>
      <p className={styles.pageDesc}>{t('description')}</p>
      <div className={styles.card}>
        <div className={styles.head}>
          <div>
            <div className={styles.title}>{t('table.title')}</div>
          </div>
        </div>

        <div className={styles.scroll}>
          <table className={styles.table}>
            <thead>
              <tr className={styles.headerRow}>
                <th>{t('table.method')}</th>
                <th>{t('table.endpoint')}</th>
                <th>{t('table.status')}</th>
                <th className={styles.colDuration}>{t('table.duration')}</th>
                <th className={styles.colSize}>{t('table.size')}</th>
                <th className={styles.colTime}>{t('table.time')}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((item) => (
                <HistoryTable key={item.id} data={item} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default History;
