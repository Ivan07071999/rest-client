'use client';

import { Session } from "next-auth";
import { useTranslations } from "next-intl";
import Tabs from "@/entities/Tabs/Tabs";
import './UserProfile.css';

const UserProfile = ({ session }: { session: Session | null }) => {

  const t = useTranslations('ProfilePage');
  return (
    <div className="profile-elements">
      <h1>
        {t('head')}, {session?.user?.name || session?.user?.username}
      </h1>
      <Tabs />
    </div>

  );
};

export default UserProfile;
