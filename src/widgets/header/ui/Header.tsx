'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { LocaleSwitcher } from '@/features/switch-locale';
import { Tabs } from '@/shared/ui';
import logo from '../../../../public/logo.png';
import Navigation from './Navigation/Navigation';
import styles from './Header.module.css';

export const Header = () => {
  const t = useTranslations();
  const router = useRouter();
  return (
    <header className={styles.header}>
      <div className={styles['header-content']}>
        <div className={styles['logo-container']} onClick={() => router.push('/')}>
          <Image className={styles.logo}
            src={logo}
            alt={'logo'}
            loading="eager"
          />
          <h2>{t('Header.title')}</h2>
        </div>
        <div className={styles.links}>
          <Tabs />
          <span className={styles.divider} aria-hidden="true" />
          <LocaleSwitcher />
          <Navigation />
        </div>
      </div>
    </header>
  );
};
