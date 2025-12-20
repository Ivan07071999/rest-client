'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useAppDispatch } from '@/features/hooks/redux';
import { currentContainerSlice } from '@/shared/store/reducers/containerSwitcher';
import styles from './TabList.module.css';

const TabList = () => {
  const t = useTranslations('tabs');
  const dispatch = useAppDispatch();
  const { switchContainer } = currentContainerSlice.actions;
  const buttons = [t('headers'), t('body'), t('codeSnippet')];
  const [activeButton, setActiveButton] = useState<string | null>(buttons[0]);

  const handleContainerChange = (button: string, index: number) => {
    setActiveButton(button);
    dispatch(switchContainer(index));
  };

  return (
    <div className={styles['tab-list-container']}>
      {buttons.map((button, index) => (
        <button
          key={index}
          onClick={() => handleContainerChange(button, index)}
          className={`${styles['button']} ${
            activeButton === button ? styles.active : ''
          }`}
        >
          {button}
        </button>
      ))}
    </div>
  );
};

export default TabList;
