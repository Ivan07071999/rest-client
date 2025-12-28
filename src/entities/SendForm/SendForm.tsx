'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/features/hooks/redux';
import { requestSlice } from '@/shared/store/reducers/requestSlice';
import { HandleRequestMethod } from '@/features/requests/requestMethodHandler';
import styles from './SendForm.module.css';

export type historyEntryType = {
  id?: number | string;
  method: string;
  endpoint: string;
  status: string | number;
  duration: string | number;
  size: string | number;
  time: string | Date;
};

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
  const { selectMethod, changeInputValue, setApiState, setResponseStatus } =
    requestSlice.actions;

  const handleMethodChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(selectMethod(event.target.value));
  };

  const { executeRequest } = HandleRequestMethod();

  const handleFetchClick = async (): Promise<void> => {
    if (!value) return;
    dispatch(changeInputValue(value));

    const params = {
      url: value,
      headers: headers,
      body: body,
    };
    let result;

    try {
      console.log('ЗАПУСК МЕТОДА:', currentMethod);
      result = await executeRequest(currentMethod, value, params);

      console.log('RESULT', result);
      console.log('Статус ответа:', result.data.status);
      console.log('Данные:', result.data.payload);

      dispatch(
        setApiState({
          apiIsLoading: false,
          apiIsError: false,
          apiData: result.data.payload,
        })
      );
      dispatch(setResponseStatus(result.data.status));
    } catch (err) {
      // console.error('FAILED FETCH', err);
      // console.error('Ошибка:', err);
      dispatch(
        setResponseStatus(result.error.status || result.error.originalStatus)
      );
    }
    const historyEntry: historyEntryType = {
      method: currentMethod,
      endpoint: value,
      status: String(
        result.data?.status ??
          result.error?.status ??
          result.error?.originalStatus ??
          500
      ),
      duration: String(
        result.fulfilledTimeStamp - result.startedTimeStamp || 3
      ),
      size: String(new TextEncoder().encode(result.data).length),
      time: new Date(Date.now()).toLocaleString(),
    };
    console.log('Entry', historyEntry);

    try {
      const response = await fetch('/api/history/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 2,
          historyEntry,
        }),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Ошибка добавления истории');
      }
      const result = await response.json();
      console.log('История успешно добавлена:', result);
    } catch (err) {
      console.error('Ошибка:', err);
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
