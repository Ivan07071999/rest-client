'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';

export default function LocaleSwitcher() {
  const pathname = usePathname();
  const locale = useLocale();

  const pathWithoutLocale = pathname.replace(`/${locale}`, '');

  return (
    <div>
      <Link href={`/en${pathWithoutLocale}`}>English</Link>
      <Link href={`/ru${pathWithoutLocale}`}>Русский</Link>
    </div>
  );
}
