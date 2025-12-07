'use client';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import LocaleSwitcher from '@/shared/LocaleSwitcher/LocaleSwitcher';
import logo from '../../../../public/logo.png';
import MyButton from '../MyButton/MyButton';
import styles from './Header.module.css';

export const Header = () => {
  const t = useTranslations();
  return (
    <header className={styles.header}>
      <div className={styles['logo-container']}>
        <Image src={logo} alt={'logo'} width={40} height={40} loading="eager" />
        <h2>{t('Header.title')}</h2>
      </div>
      <LocaleSwitcher />
      <div className={styles['buttons-container']}>
        <MyButton>{t('Header.buttons.sing-in')}</MyButton>
        <Link href="/registr">
          <MyButton>{t('Header.buttons.sing-up')}</MyButton>
        </Link>
      </div>
    </header>
  );
};
