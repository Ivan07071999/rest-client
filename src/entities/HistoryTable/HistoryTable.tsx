'use client';

import { historyEntryType } from '../SendForm/SendForm';
import styles from './HIstoryTable.module.css';

const HistoryTable = ({ data }: {data: historyEntryType}) => {

  return (
    <tr className={styles.row}>
      <td className={`${styles.cell} ${styles.method}`}>
        <span className={styles.methodBadge}>{data.method}</span>
      </td>
      <td className={`${styles.cell} ${styles.endpoint}`}>{data.endpoint}</td>
      <td className={`${styles.cell} ${styles.status}`}>
        <span className={styles.statusPill}>
          <span className={styles.dot} />
          {data.status}
        </span>
      </td>
      <td className={`${styles.cell} ${styles.duration}`}>{data.duration}</td>
      <td className={`${styles.cell} ${styles.size}`}>{data.size}</td>
      <td className={`${styles.cell} ${styles.time}`}>{data.time}</td>
    </tr>
  );
};

export default HistoryTable;
