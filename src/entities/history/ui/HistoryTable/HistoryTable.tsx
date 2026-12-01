'use client';

import { historyEntryType } from '../../model/types';
import styles from './HIstoryTable.module.css';

const HistoryTable = ({
  data,
  onOpen,
}: {
  data: historyEntryType;
  onOpen: (entry: historyEntryType) => void;
}) => {
  const statusStyleClass = styles[`status-${data.status.toString()[0]}`];

  return (
    <tr className={styles.row} onClick={() => onOpen(data)}>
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
