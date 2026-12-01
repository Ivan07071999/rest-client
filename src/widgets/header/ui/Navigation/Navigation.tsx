'use client';

import { useSession, signOut } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MyButton, navControlClass } from '@/shared/ui';
import './Navigation.css';

const Navigation = () => {
  const t = useTranslations('Header.buttons');
  const session = useSession();
  const pathname = usePathname();

  return (
    <div className="navigation">
      {session?.data ? (
        <MyButton
          variant="primary"
          onClick={() => signOut({ callbackUrl: '/' })}
        >
          {t('signout')}
        </MyButton>
      ) : (
        <>
          <Link
            href="/signin"
            aria-current={
              pathname.endsWith('/signin') ? 'page' : undefined
            }
            className={navControlClass(
              'nav',
              pathname.endsWith('/signin')
            )}
          >
            {t('signin')}
          </Link>
          <Link
            href="/signup"
            aria-current={
              pathname.endsWith('/signup') ? 'page' : undefined
            }
            className={navControlClass(
              'primary',
              pathname.endsWith('/signup')
            )}
          >
            {t('signUp')}
          </Link>
        </>
      )}
    </div>
  );
};

export default Navigation;
