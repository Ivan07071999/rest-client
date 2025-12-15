'use client';

import { useSession, signOut } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import MyButton from '../MyButton/MyButton';
import './Navigation.css';

const Navigation = () => {
  const t = useTranslations('Header.buttons');
  const session = useSession();

  //console.log(session);

  return (
    <nav className='navigation'>
      {session?.data ? (
        <Link href="#" onClick={() => signOut({ callbackUrl: '/' })}>
          <MyButton>{t('signout')}</MyButton>
        </Link>
      ) : (
        <>
          <Link href="/signin">
            <MyButton>{t('signin')}</MyButton>
          </Link>
          <Link href="/signup">
            <MyButton>{t('signUp')}</MyButton>
          </Link>
        </>
      )}
    </nav>
  );
};

export default Navigation;
