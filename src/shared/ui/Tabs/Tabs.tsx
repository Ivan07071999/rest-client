'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navControlClass } from '../MyButton/MyButton';
import styles from './Tabs.module.css';

const items = [
  { href: '/profile/rest-client', label: 'client' },
  { href: '/profile/history', label: 'history' },
  { href: '/profile/variables', label: 'variables' },
] as const;

const Tabs = () => {
  const t = useTranslations('ProfilePage.tabs');
  const menu = useTranslations('Header');
  const pathname = usePathname();

  return (
    <div className={styles.tabs} key={pathname}>
      <input
        id="section-menu"
        className={styles.toggle}
        type="checkbox"
      />
      <label className={styles.burger} htmlFor="section-menu">
        <span className={styles.icon} aria-hidden="true" />
        <span className={styles.srOnly}>{menu('menu')}</span>
      </label>
      <label
        className={styles.backdrop}
        htmlFor="section-menu"
        aria-hidden="true"
      />
      <div className={styles.panel}>
        {items.map((item) => {
          const active = pathname.endsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={navControlClass('nav', active)}
            >
              {t(item.label)}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Tabs;
