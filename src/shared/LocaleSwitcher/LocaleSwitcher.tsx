'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import React from 'react';
import styles from './LocaleSwitcher.module.css';

export default function LocaleSwitcher() {
  const pathname = usePathname();
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslations();

  const pathWithoutLocale = pathname.replace(`/${locale}`, '');

  const handleLocaleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newLocale = event?.target.value;
    router.push(`/${newLocale}${pathWithoutLocale}`);
  };

  return (
    <div className={styles['switch-lang-container']}>
      <span>{t('Header.switcher')}</span>
      <select
        className={styles.select}
        name="select"
        value={locale}
        onChange={handleLocaleChange}
      >
        <option className={styles.option} value="en">
          English
        </option>
        <option className={styles.option} value="ru">
          Русский
        </option>
      </select>
    </div>
  );
}
