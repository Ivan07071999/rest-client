import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/features/hooks/redux';
import { headerItemsSlice } from '@/shared/store/reducers/headerItemsSlice';
import imgDelete from '../../../public/delete_20dp_E3E3E3_FILL0_wght400_GRAD0_opsz20.png';
import imgSelect from '../../../public/check_20dp_E3E3E3_FILL0_wght400_GRAD0_opsz20.png';
import styles from './HeaderItem.module.css';

const HeaderItem = () => {
  const t = useTranslations('RequestHeaders');

  const { items, headers } = useAppSelector((state) => state.itemsSlice);

  const dispatch = useAppDispatch();
  const {
    deleteItem,
    selectItem,
    changeFirstInputValue,
    changeSecondInputValue,
    setHeaders,
  } = headerItemsSlice.actions;

  const handleFirstInputChange = (value: string, index: number) => {
    dispatch(changeFirstInputValue({ value, index }));
  };

  const handleSecondInputChange = (value: string, index: number) => {
    dispatch(changeSecondInputValue({ value, index }));
  };

  const handleDeleteItem = (itemId: number) => {
    dispatch(deleteItem(itemId));
  };

  const handleSelectItem = (index: number) => {
    dispatch(selectItem(index));
  };

  useEffect(() => {
    const selectedItems = items.filter((item) => item.selected);
    const headers = selectedItems.map((item) => {
      return { 'key': item.firstInput, 'value': item.secondInput };
    });

    dispatch(setHeaders(headers));
  }, [dispatch, items, setHeaders]);

  return (
    <>
      {items.map((item, index) => (
        <div key={item.id} className={styles['header-item']}>
          <button
            onClick={() => handleSelectItem(index)}
            className={styles['select-button']}
          >
            {item.selected ? (
              <Image src={imgSelect} alt="select" width={20} height={20} />
            ) : (
              <div></div>
            )}
          </button>
          <input
            onChange={(e) => handleFirstInputChange(e.target.value, index)}
            className={styles.input}
            value={item.firstInput}
            placeholder={t('headerInputPlaceholder')}
          />
          <input
            onChange={(e) => handleSecondInputChange(e.target.value, index)}
            className={styles.input}
            value={item.secondInput}
            placeholder={t('valueInputPlaceholder')}
          />
          <button
            className={styles['delete-button']}
            onClick={() => handleDeleteItem(item.id)}
          >
            <Image src={imgDelete} alt="select" width={20} height={20} />
          </button>
        </div>
      ))}
    </>
  );
};

export default HeaderItem;
