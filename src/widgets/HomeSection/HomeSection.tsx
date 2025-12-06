'use client';

import { useTranslations } from 'next-intl';
import styles from './HomeSection.module.css';

const HomeSection = () => {
  const t = useTranslations('HomeSection');

  return (
    <section className={styles['home-section']}>
      <h1>{t('head')}</h1>
      <p>{t('title')}</p>
    </section>
  );
};

export default HomeSection;
