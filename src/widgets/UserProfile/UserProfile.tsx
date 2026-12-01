'use client';

import { Session } from "next-auth";
import { useTranslations } from "next-intl";
import { headerItemsSlice } from "@/entities/request";
import { useAppDispatch } from "@/shared/store";
import { Tabs } from "@/shared/ui";
import './UserProfile.css';

const UserProfile = ({ session }: { session: Session | null }) => {
  const dispatch = useAppDispatch();
  const { setUserId } = headerItemsSlice.actions;
  dispatch(setUserId(session?.user.id));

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
