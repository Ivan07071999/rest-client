import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function NotFound() {

  const t = useTranslations('404');

  return (
    <div className="wrapper404">
      <h2 className="head404">{t('title')}</h2>
      <p className="description404">{t('description')}</p>
      <Link className="link" href="/">
        {t('link')}
      </Link>
    </div>
  );
}
