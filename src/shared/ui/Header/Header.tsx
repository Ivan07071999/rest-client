'use client';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import logo from '../../../../public/logo.png';
import styles from './Header.module.css';

export const Header = () => {
  const t = useTranslations();
  return (
    <header className={styles.header}>
      <Image src={logo} alt={'logo'} width={40} height={40} loading="eager" />
      <h2>{t('Header.title')}</h2>
    </header>
  );
};
