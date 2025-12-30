'use client';

import { Session } from "next-auth";
import { useTranslations } from "next-intl";
import Tabs from "@/entities/Tabs/Tabs";
import './UserProfile.css';
import { useAppDispatch } from "@/features/hooks/redux";
import { headerItemsSlice } from "@/shared/store/reducers/headerItemsSlice";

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
