import styles from './Loader.module.css';

const Loader = () => {
  return (
    <div className={styles.loader}>
      <span className={styles.shadow}></span>
      <span className={styles.shadow}></span>
      <span className={styles.shadow}></span>
      <span className={styles.dot}></span>
      <span className={styles.text}>&nbsp;&nbsp;&nbsp;loading...</span>
    </div>
  );
};

export default Loader;
