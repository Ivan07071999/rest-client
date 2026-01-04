'use client';

import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/features/hooks/redux';
import { requestSlice } from '@/shared/store/reducers/requestSlice';
import { headerItemsSlice } from '@/shared/store/reducers/headerItemsSlice';
import { historyEntryType } from '../SendForm/SendForm';
import styles from './HIstoryTable.module.css';

const HistoryTable = ({ data }: { data: historyEntryType }) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const {
    setBody,
    setResponseStatus,
    changeInputValue,
    setApiState,
    selectMethod,
  } = requestSlice.actions;
  const { setHeaders } = headerItemsSlice.actions;
  const statusStyleClass = styles[`status-${data.status.toString()[0]}`];

  const handleRowClick = () => {
    dispatch(
      setApiState({
        apiIsLoading: false,
        apiIsError: false,
        apiData: data.data,
      })
    );
    if (data.body) {
      const bodyString: string =
        typeof data.body === 'object'
          ? JSON.stringify(data.body, null, 2)
          : String(data.body || '');

      dispatch(setBody(bodyString));
    }
    if (data.headers) dispatch(setHeaders(data.headers));
    dispatch(selectMethod(data.method));
    dispatch(setResponseStatus(data.status));
    dispatch(changeInputValue(data.endpoint));
    router.push('/profile/RESTClient');
  };

  return (
    <tr className={styles.row} onClick={handleRowClick}>
      <td className={`${styles.cell} ${styles.method}`}>
        <span className={`${styles.methodBadge} ${styles[data.method]}`}>{data.method}</span>
      </td>
      <td className={`${styles.cell} ${styles.endpoint}`}>{data.endpoint}</td>
      <td className={`${styles.cell} ${styles.status}`}>
        <span className={styles.statusPill}>
          <span className={`${styles.dot} ${statusStyleClass}`} />
          {data.status}
        </span>
      </td>
      <td className={`${styles.cell} ${styles.duration}`}>{data.duration} ms</td>
      <td className={`${styles.cell} ${styles.size}`}>{data.size} B</td>
      <td className={`${styles.cell} ${styles.time}`}>{data.time}</td>
    </tr>
  );
};

export default HistoryTable;
