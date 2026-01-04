'use client';

import { useTranslations } from 'next-intl';
import { useSession } from 'next-auth/react';
import { useAppDispatch, useAppSelector } from '@/features/hooks/redux';
import { requestSlice } from '@/shared/store/reducers/requestSlice';
import {
  HandleRequestMethod,
  QueryResult,
} from '@/features/requests/requestMethodHandler';
import {
  ApiResponseData,
  createHistoryEntry,
  saveHistoryToDataBase,
} from '@/features/requests/requestHelpers';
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
  error: {
    payload: unknown;
    status: string | number;
  };
  response?: {
    status?: number;
    data?: unknown;
  };
}

const SendForm = () => {
  const { data: session } = useSession();
  console.log('сессия', session?.user.id);

  const t = useTranslations();
  const dispatch = useAppDispatch();
  const { variablesObj } = useAppSelector((state) => state.variablesSlice);
  const { methods, currentMethod, body, inputValue } = useAppSelector(
    (state) => state.requestSlice
  );
  const { headers } = useAppSelector((state) => state.itemsSlice);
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

    let result: QueryResult | ApiResponseData;
    let finalStatus: string | number;

    try {
      console.log('ЗАПУСК МЕТОДА:', currentMethod);
      result = (await executeRequest(currentMethod, url, params)) as
        | QueryResult
        | ApiResponseData;
      if (result.error) {
        throw result;
      }
      console.log('Catch не отработал');

      console.log('RESULT', result);
      if (result.data) {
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
      }
    } catch (err) {
      //isError = true;
      console.error('ОШИБКА ЗАПРОСА:', err);

      const error = err as ApiError;

      finalStatus = error.error.status || error.response?.status || 500;
      console.log('err status', finalStatus);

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
      result = {
        isError: true,
        isSuccess: false,
        isLoading: false,
        isUninitialized: false,
        requestId: '',
        // error: error,
        data: undefined,
      };
    }
    const historyEntry = createHistoryEntry(
      currentMethod,
      url,
      result,
      body,
      headers
    );

    console.log('Отправляем в БД:', historyEntry);
    if (session?.user.id)
      await saveHistoryToDataBase(historyEntry, session?.user.id);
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
