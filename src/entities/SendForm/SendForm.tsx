'use client';

import { useTranslations } from 'next-intl';
import { useAppDispatch, useAppSelector } from '@/features/hooks/redux';
import { requestSlice } from '@/shared/store/reducers/requestSlice';
import { HandleRequestMethod } from '@/features/requests/requestMethodHandler';
import { createHistoryEntry, saveHistoryToDataBase } from '@/features/requests/requestHelpers';
import { resolveUrl } from '../../features/validation/urlTransformer';
import styles from './SendForm.module.css';

export type HistoryBodyItem = Record<string, string>;
export type HistoryHeaderItem = {
  key: string;
  value: string;
};

export type historyEntryType = {
  id?: number | string;
  method: string;
  endpoint: string;
  status: string | number;
  duration: string | number;
  size: string | number;
  time: string;
  body?: unknown | null;
  headers?: HistoryHeaderItem[] | null;
  data: unknown | null;
};

export interface ApiError extends Error {
  status?: number;
  response?: {
    status?: number;
    data?: unknown;
  };
}

const SendForm = () => {
  const t = useTranslations();
  const dispatch = useAppDispatch();
  const { variablesObj } = useAppSelector((state) => state.variablesSlice);
  const { methods, currentMethod, body, inputValue } = useAppSelector(
    (state) => state.requestSlice
  );
  const { headers, userId } = useAppSelector((state) => state.itemsSlice);
  const { selectMethod, changeInputValue, setApiState, setResponseStatus } =
    requestSlice.actions;

  const handleMethodChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(selectMethod(event.target.value));
  };

  const handleInputValue = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value;
    dispatch(changeInputValue(inputValue));
  };

  const { executeRequest } = HandleRequestMethod();

  const handleFetchClick = async (): Promise<void> => {
    console.log('click');
    const url = resolveUrl(inputValue, variablesObj);
    console.log('URL', url);

    const params = {
      url: url,
      headers: headers,
      body: body,
    };
    console.log('params', params);

    let result;
    //let isError = false;
    let finalStatus = 500;

    try {
      console.log('ЗАПУСК МЕТОДА:', currentMethod);
      result = await executeRequest(currentMethod, url, params);

      console.log('RESULT', result);
      console.log('Статус ответа:', result.data.status);
      console.log('Данные:', result.data.payload);

      finalStatus = result.data.status;

      dispatch(
        setApiState({
          apiIsLoading: false,
          apiIsError: false,
          apiData: result.data.payload,
        })
      );
      dispatch(setResponseStatus(finalStatus));
    } catch (err) {
      //isError = true;
      console.error('ОШИБКА ЗАПРОСА:', err);

      const error = err as ApiError;

      finalStatus = error.status || error.response?.status || 500;

      dispatch(setResponseStatus(finalStatus));

      dispatch(
        setApiState({
          apiIsLoading: false,
          apiIsError: true,
          apiError: {
            status: finalStatus,
            message: error.message || 'Unknown error',
          },
          apiData: null,
        })
      );
    }
    const historyEntry = createHistoryEntry(
      currentMethod,
      url,
      result,
      body,
      headers
    );

    console.log('Отправляем в БД:', historyEntry);
    if (userId) await saveHistoryToDataBase(historyEntry, userId);
  };

  return (
    <form className={styles['send-form']} onSubmit={(e) => e.preventDefault()}>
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
        value={inputValue}
        onChange={handleInputValue}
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
