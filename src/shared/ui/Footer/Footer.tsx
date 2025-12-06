'use client';

import { useTranslations } from 'next-intl';
import styles from './Footer.module.css';

const Footer = () => {
  const t = useTranslations('Footer');

  return (
    <footer className={styles.footer}>
      <small>{t('title')}</small>
    </footer>
  );
};

export default Footer;
