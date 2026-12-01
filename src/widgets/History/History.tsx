'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { historyEntryType, HistoryTable } from '@/entities/history';
import { headerItemsSlice, requestSlice } from '@/entities/request';
import { useAppDispatch } from '@/shared/store';
import styles from './History.module.css';

type HistoryProps = { data?: historyEntryType[] };

const History = ({ data } : HistoryProps) => {
  const t = useTranslations('HistoryPage');
  const router = useRouter();
  const dispatch = useAppDispatch();
  const rows = data ?? [];
  const {
    setBody,
    setResponseStatus,
    changeInputValue,
    setApiState,
    selectMethod,
  } = requestSlice.actions;
  const { setHeaders } = headerItemsSlice.actions;

  const openEntry = (entry: historyEntryType) => {
    dispatch(
      setApiState({
        apiIsLoading: false,
        apiIsError: false,
        apiData: entry.data,
      })
    );
    if (entry.body) {
      const bodyString =
        typeof entry.body === 'object'
          ? JSON.stringify(entry.body, null, 2)
          : String(entry.body || '');
      dispatch(setBody(bodyString));
    }
    if (entry.headers) dispatch(setHeaders(entry.headers));
    dispatch(selectMethod(entry.method));
    dispatch(setResponseStatus(entry.status));
    dispatch(changeInputValue(entry.endpoint));
    router.push('/profile/rest-client');
  };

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
                <HistoryTable key={item.id} data={item} onOpen={openEntry} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default History;
