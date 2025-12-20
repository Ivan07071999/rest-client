'use client';

import { useTranslations } from "next-intl";
import styles from './Response.module.css';

const Response = () => {
  const t = useTranslations('Response');
  return (
    <div className={styles['response-container']}>
      <div className={styles['response-head']}>
        <h3 className={styles['resp-head']}>{t('head')}</h3>
        <span className={styles.badge}>200 OK</span>
      </div>
      <div className={styles.response}>
      </div>
    </div>
  );
};

export default Response;
