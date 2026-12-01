'use client';

import { useTranslations } from 'next-intl';
import { useSession } from 'next-auth/react';
import { useAppDispatch, useAppSelector } from '@/shared/store';
import { requestSlice } from '@/entities/request';
import {
  ApiResponseData,
  createHistoryEntry,
  HandleRequestMethod,
  QueryResult,
  saveHistoryToDataBase,
} from '@/features/send-request';
import { resolveUrl } from '@/features/validation';
import styles from './SendForm.module.css';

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
    const url = resolveUrl(inputValue, variablesObj);

    const params = {
      url: url,
      headers: headers,
      body: body,
    };

    let result: QueryResult | ApiResponseData;
    let finalStatus: string | number;

    try {
      result = (await executeRequest(currentMethod, url, params)) as
        | QueryResult
        | ApiResponseData;
      if (result.error) {
        throw result;
      }

      if (result.data) {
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
