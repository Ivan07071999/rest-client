'use client';

import Image from 'next/image';
import { useTranslations } from 'use-intl';
import { useAppDispatch, useAppSelector } from '@/features/hooks/redux';
import { requestSlice } from '@/shared/store/reducers/requestSlice';
import img from '../../../../public/stars_2_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.png';
import styles from './BodyRequest.module.css';

const BodyRequest = () => {
  const t = useTranslations();
  const dispatch = useAppDispatch();
  const { bodyType, isJSON, body } = useAppSelector(
    (state) => state.requestSlice
  );
  const { setBodyType } = requestSlice.actions;

  const handleBodyTypeChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    dispatch(setBodyType(event.target.value));
  };

  return (
    <div className={styles['body-head-wrapper']}>
      <h2 className={styles.head}>{t('requestBody')}</h2>
      <div className={styles['buttons-container']}>
        <span className={styles['error-json']}>
          {bodyType === 'JSON' && isJSON && body && t('errorJSON')}
        </span>
        <button className={styles.button}>
          <Image src={img} alt="star" />
        </button>
        <select
          className={styles.select}
          name="selectType"
          onChange={handleBodyTypeChange}
          value={bodyType}
        >
          <option value="JSON">JSON</option>
          <option value="TEXT">TEXT</option>
        </select>
      </div>
    </div>
  );
};

export default BodyRequest;
