'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import img from '../../../../public/content_copy_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.png';
import styles from './Snippet.module.css';

const SnippetHead = () => {
  const t = useTranslations();

  return (
    <div className={styles.container}>
      <h2 className={styles.head}>{t('snippetCode')}</h2>
      <div className={styles['buttons-container']}>
        <button className={styles.button}>
          <Image src={img} alt="copy" />
        </button>
        <select className={styles.select} name="selectType">
          <option value="JSON">JSON</option>
          <option value="TEXT">TEXT</option>
        </select>
      </div>
    </div>
  );
};

export default SnippetHead;
