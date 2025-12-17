'use client';

import { useTranslations } from "next-intl";

const Response = () => {
  const t = useTranslations('Response');
  return (
    <div>
      <span>{t('status')}:</span>
      <p>{t('body')}:</p>
    </div>
  );
};

export default Response;
