'use client';
import styles from './HIstoryTable.module.css';

const HistoryTable = (data) => {
  console.log('dataitem', data);

  return (
    <tr className={styles['table-row']}>
      <td className={styles.method}>{data.data.method}</td>
      <td className={styles.endpoint}>{data.data.endpoint}</td>
      <td className={styles.status}>{data.data.status}</td>
      <td className={styles.duration}>{data.data.duration}</td>
      <td className={styles.size}>{data.data.size}</td>
      <td className={styles.time}>{data.data.time}</td>
    </tr>
  );
};

export default HistoryTable;
