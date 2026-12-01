'use client';

import { Session } from 'next-auth';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { headerItemsSlice } from '@/entities/request';
import { useAppDispatch } from '@/shared/store';
import './UserProfile.css';

const UserProfile = ({ session }: { session: Session | null }) => {
  const dispatch = useAppDispatch();
  const { setUserId } = headerItemsSlice.actions;
  dispatch(setUserId(session?.user.id));

  const t = useTranslations('ProfilePage');
  const name = session?.user?.name || session?.user?.username;

  return (
    <div className="profile-elements">
      <h1>
        {t('head')}
        {name ? `, ${name}` : ''}
      </h1>
      <p className="profile-intro">{t('intro')}</p>
      <div className="profile-cards">
        <Link className="profile-card" href="/profile/rest-client">
          <h2>{t('cards.clientTitle')}</h2>
          <p>{t('cards.clientText')}</p>
        </Link>
        <Link className="profile-card" href="/profile/history">
          <h2>{t('cards.historyTitle')}</h2>
          <p>{t('cards.historyText')}</p>
        </Link>
        <Link className="profile-card" href="/profile/variables">
          <h2>{t('cards.variablesTitle')}</h2>
          <p>{t('cards.variablesText')}</p>
        </Link>
      </div>
    </div>
  );
};

export default UserProfile;
