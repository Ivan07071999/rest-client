'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/features/hooks/redux';
import { variablesSlice } from '@/shared/store/reducers/variables';
import selectImg from '../../../public/check_20dp_E3E3E3_FILL0_wght400_GRAD0_opsz20.png';
import imgDelete from '../../../public/delete_20dp_E3E3E3_FILL0_wght400_GRAD0_opsz20.png';
import styles from './VariablesItem.module.css';

const VariablesItem = () => {
  const t = useTranslations('Variables');
  const dispatch = useAppDispatch();
  const { variables } = useAppSelector((state) => state.variablesSlice);
  const {
    deleteVariable,
    selectVariable,
    changeFirstInputValue,
    changeSecondInputValue,
    setVariablesObj,
  } = variablesSlice.actions;

  const handleDeleteVariable = (index: number) => {
    dispatch(deleteVariable(index));
  };

  const handleSelectVariable = (index: number) => {
    dispatch(selectVariable(index));
  };

  const handleVariableChange = (value: string, index: number) => {
    dispatch(changeFirstInputValue({ value, index }));
  };

  const handleValueChange = (value: string, index: number) => {
    dispatch(changeSecondInputValue({ value, index }));
  };

  useEffect(() => {
    const selectedVariables = variables.filter((variable) => variable.selected);
    const variablesObj = selectedVariables.reduce((acc, cur) => {
      return {
        ...acc,
        [cur.variable]: cur.value,
      };
    }, {});

    dispatch(setVariablesObj(variablesObj));
  }, [dispatch, selectVariable, setVariablesObj, variables]);

  return (
    <>
      {variables.map((variable, index) => (
        <div key={variable.id} className={styles.tr}>
          <button
            className={styles['select-button']}
            onClick={() => handleSelectVariable(index)}
          >
            {variable.selected ? (
              <Image src={selectImg} alt="select" width={20} height={20} />
            ) : (
              <div></div>
            )}
          </button>
          <input
            className={styles.input}
            placeholder={t('variable')}
            value={variable.variable}
            onChange={(e) => handleVariableChange(e.target.value, index)}
          />
          <input
            className={styles.input}
            placeholder={t('value')}
            value={variable.value}
            onChange={(e) => handleValueChange(e.target.value, index)}
          />
          <button
            className={styles['delete-button']}
            onClick={() => handleDeleteVariable(variable.id)}
          >
            <Image src={imgDelete} alt="delete" width={20} height={20} />
          </button>
        </div>
      ))}
    </>
  );
};

export default VariablesItem;
