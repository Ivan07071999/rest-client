'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import LocaleSwitcher from '@/shared/LocaleSwitcher/LocaleSwitcher';
import Tabs from '@/entities/Tabs/Tabs';
import logo from '../../../../public/logo.png';
import Navigation from '../Navigation/Navigation';
import styles from './Header.module.css';

export const Header = () => {
  const t = useTranslations();
  return (
    <header className={styles.header}>
      <div className={styles['header-content']}>
        <div className={styles['logo-container']}>
          <Image
            src={logo}
            alt={'logo'}
            width={40}
            height={40}
            loading="eager"
          />
          <h2>{t('Header.title')}</h2>
        </div>
        <div className={styles.links}>
          <Tabs />
          <LocaleSwitcher />
          <Navigation />
        </div>
      </div>
    </header>
  );
};
