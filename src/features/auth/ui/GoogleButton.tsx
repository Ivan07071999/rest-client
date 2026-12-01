'use client';

import { signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { ReactNode } from 'react';
import ico from '../../../../public/img.icons8.png';
import styles from './GoogleButton.module.css';

const GoogleButton = ({ children }: { children: ReactNode }) => {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/profile';
  console.log('searchparrams', callbackUrl);

  return (
    <button className={styles['google-button']} onClick={() => signIn('google', { callbackUrl })}>
      <Image src={ico} alt='google icon' width={15} height={15}/>
      {children}
    </button>
  );
};

export default GoogleButton;
