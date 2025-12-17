import styles from './SendForm.module.css';

const SendForm = () => {
  return (
    <form className={styles['send-form']}>
      <button className={styles['method-button']}>GET</button>
      <input className={styles['send-input']} type="text" />
      <button className={styles['send-button']}>Send</button>
    </form>
  );
};

export default SendForm;
