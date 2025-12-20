'use client';

import Image from "next/image";
import { useTranslations } from "use-intl";
import img from '../../../../public/stars_2_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.png';
import styles from './BodyRequest.module.css';

const BodyRequest = () => {
  const t = useTranslations();
  return (
    <div className={styles['body-head-wrapper']}>
      <h2 className={styles.head}>{t('requestBody')}</h2>
      <div className={styles['buttons-container']}>
        <button className={styles.button}>
          <Image src={img} alt="star" />
        </button>
        <select className={styles.select} name="selectType">
          <option value="JSON">JSON</option>
          <option value="TEXT">TEXT</option>
        </select>
      </div>
    </div>
  );
};

export default BodyRequest;
