'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/features/hooks/redux';
import { requestSlice } from '@/shared/store/reducers/requestSlice';
import { useLazyFetchByUrlQuery } from '@/shared/services/getData';
import { useDeleteResourceMutation } from '@/shared/services/deleteData';
import { useDynamicPostMutation } from '@/shared/services/postAPI';
import { useDynamicPutMutation } from '@/shared/services/putData';
import { useDynamicPatchMutation } from '@/shared/services/patchData';
import styles from './SendForm.module.css';

const SendForm = () => {
  const t = useTranslations();
  const [value, setValue] = useState(
    'https://jsonplaceholder.typicode.com/posts/1'
  );
  const { methods, currentMethod, body } = useAppSelector(
    (state) => state.requestSlice
  );
  const { headers } = useAppSelector((state) => state.itemsSlice);
  const dispatch = useAppDispatch();
  const { selectMethod, changeInputValue, setApiState } = requestSlice.actions;

  const handleMethodChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(selectMethod(event.target.value));
  };

  const [fetchData] = useLazyFetchByUrlQuery();
  const [deleteResource] = useDeleteResourceMutation();
  const [postData] = useDynamicPostMutation();
  const [putData] = useDynamicPutMutation();
  const [patchData] = useDynamicPatchMutation();

  const handleFetchClick = async (): Promise<void> => {
    if (!value) return;
    dispatch(changeInputValue(value));

    try {
      let result: unknown;
      const params = {
        url: value,
        headers: headers,
        body: body,
      };

      if (currentMethod === 'GET') {
        console.log('GET');
        result = await fetchData(value).unwrap();
      } else if (currentMethod === 'DELETE') {
        console.log('DELETE');
        result = await deleteResource(value).unwrap();
      } else if (currentMethod === 'POST') {
        console.log('POST');
        result = await postData(params).unwrap();
      } else if (currentMethod === 'PUT') {
        console.log('PUT');
        result = (await putData(params)).data.unwrap();
      } else if (currentMethod === 'PATCH') {
        console.log('PATCH');
        result = await patchData(params).unwrap();
      } else {
        console.log('ТЕКУЩИЙ МЕТОД', currentMethod, 'НЕ РЕАЛИЗОВАН');
        return;
      }
      console.log('RESULT', result);
      dispatch(
        setApiState({ apiIsLoading: false, apiIsError: false, apiData: result })
      );
    } catch (err) {
      console.error('FAILED FETCH');
      if (err instanceof Error) {
        throw new Error('FAILED FETCH');
      }
    }
  };

  return (
    <form className={styles['send-form']}>
      <select
        className={styles['method-button']}
        value={currentMethod}
        onChange={handleMethodChange}
        name="method"
      >
        {methods.map((method) => (
          <option key={method} value={method}>
            {method}
          </option>
        ))}
      </select>
      <input
        className={styles['send-input']}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button
        type="button"
        className={styles['send-button']}
        onClick={handleFetchClick}
      >
        {t('sendButton')}
      </button>
    </form>
  );
};

export default SendForm;
