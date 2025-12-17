'use client';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import MyButton from '@/shared/ui/MyButton/MyButton';
import styles from './Tabs.module.css';

const Tabs = () => {
  const t = useTranslations("ProfilePage.tabs");

  return (
    <div className={styles.tabs}>
      <Link href="/profile/RESTClient">
        <MyButton>{t('client')}</MyButton>
      </Link>
      <Link href="/profile/history">
        <MyButton>{t('history')}</MyButton>
      </Link>
      <Link href='/profile/variables'>
        <MyButton>{t('variables')}</MyButton>
      </Link>
    </div>
  );
};

export default Tabs;
