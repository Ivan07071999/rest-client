'use client';

import { useTranslations } from 'next-intl';
import VariablesItem from '@/entities/VariablesItem/VariablesItem';
import { useAppDispatch, useAppSelector } from '@/features/hooks/redux';
import { variablesSlice } from '@/shared/store/reducers/variables';
import styles from './Variables.module.css';

const Variables = () => {
  const t = useTranslations('Variables');
  const dispatch = useAppDispatch();
  const { addVariable } = variablesSlice.actions;
  const { variables } = useAppSelector((state) => state.variablesSlice);

  const addNewVariable = () => {
    const lastId = (variables.at(-1)?.id ?? 0) + 1;
    const newVariable = {
      id: lastId,
      selected: false,
      variable: '',
      value: ''
    };

    dispatch(addVariable(newVariable));
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{t('head')}</h1>
      <p className={styles.subtitle}>{t('description')}</p>
      <div className={styles.card}>
        <div className={styles['card-header']}>
          <div className={styles['card-title']}>{t('head')}</div>
          <button className={styles.btn} onClick={addNewVariable}>
            +
          </button>
        </div>
        <div className={styles.table}>
          <div className={styles['table-head']}>
            <div className={`${styles.th} ${styles['th-sm']}`} />
            <div className={styles.th}>{t('variable')}</div>
            <div className={styles.th}>{t('value')}</div>
            <div className={`${styles.th} ${styles['th-sm']}`} />
          </div>
          <div className={styles['table-body']}>
            <VariablesItem />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Variables;
