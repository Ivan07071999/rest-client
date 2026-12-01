'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useEffect } from 'react';
import styles from './HomeSection.module.css';

const HomeSection = () => {
  const t = useTranslations('HomeSection');
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'authenticated') {
      router.push('/profile');
    }
  }, [router, status]);

  return (
    <section>
      <h1>{t('head')}</h1>
      <p className={styles.description}>{t('description')}</p>
      <p>{t('title')}</p>
    </section>
  );
};

export default HomeSection;
