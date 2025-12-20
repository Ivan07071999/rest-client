'use client';

import { useTranslations } from 'next-intl';
import styles from './SendForm.module.css';

const SendForm = () => {
  const t = useTranslations();
  return (
    <form className={styles['send-form']}>
      <button className={styles['method-button']}>GET</button>
      <input className={styles['send-input']} type="text" />
      <button className={styles['send-button']}>{t('sendButton')}</button>
    </form>
  );
};

export default SendForm;
