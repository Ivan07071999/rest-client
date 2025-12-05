import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
//import { usePathname } from 'next/navigation';

export default function Navigation() {
  // const t = useTranslations('Navigation');
  // const locale = useLocale();
  // //const pathname = usePathname();

  // const pathWithoutLocale = pathname.replace(`/${locale}`, '');

  // return (
  //   <nav>
  //     <Link
  //       href={`/${locale}`}
  //       className={pathWithoutLocale === '' ? 'active' : ''}
  //     >
  //       {t('home')}
  //     </Link>
  //     <Link
  //       href={`/${locale}/about`}
  //       className={pathWithoutLocale === '/about' ? 'active' : ''}
  //     >
  //       {t('about')}
  //     </Link>
  //   </nav>
  // );
}
