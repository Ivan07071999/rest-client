import styles from './RequestHead.module.css';

const RequestHead = () => {
  return (
    <div className={styles['head-container']}>
      <h3 className={styles['request-head']}>Request Headers</h3>
      <button className={styles.button}>+</button>
    </div>
  );
};

export default RequestHead;
