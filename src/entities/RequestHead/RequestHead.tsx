'use client';

import { useTranslations } from 'next-intl';
import { useAppDispatch, useAppSelector } from '@/features/hooks/redux';
import { IItem } from '@/shared/store/reducers/types/headerItems';
import { headerItemsSlice } from '@/shared/store/reducers/headerItemsSlice';
import styles from './RequestHead.module.css';

const RequestHead = () => {
  const t = useTranslations('RequestHeaders');
  const { items } = useAppSelector((state) => state.itemsSlice);
  const { addItem } = headerItemsSlice.actions;
  const dispatch = useAppDispatch();

  const handleAddItem = () => {
    console.log('add');

    const lastId = (items.at(-1)?.id ?? 0) + 1;

    const newItem: IItem = {
      id: lastId,
      selected: false,
      firstInput: {
        value: '',
        placeholder: 'header',
      },
      secondInput: {
        value: '',
        placeholder: 'value',
      },
    };

    dispatch(addItem(newItem));
  };
  return (
    <div className={styles['head-container']}>
      <h2 className={styles['request-head']}>{t('head')}</h2>
      <button onClick={handleAddItem} className={styles.button}>+</button>
    </div>
  );
};

export default RequestHead;
