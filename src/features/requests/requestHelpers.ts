import {
  historyEntryType,
  HistoryHeaderItem,
} from '@/entities/SendForm/SendForm';
import { QueryResult } from './requestMethodHandler';

type ServerData = unknown;

export interface ApiResponseData {
  endpointName: string;
  fulfilledTimeStamp?: number;
  isError: boolean;
  isLoading: boolean;
  isSuccess: boolean;
  isUninitialized: boolean;
  originalArgs: string;
  requestId: number | string;
  startedTimeStamp?: number;
  status: string;
  error?: {
    error?: {
      payload?: unknown;
      status: number | string
    }
  };
  data: RequestResult;
}

interface RequestResult {
  payload: ServerData | null;
  status: number;
}

const parseBody = (body: string) => {
  if (body && typeof body === 'string' && body.trim() !== '') {
    try {
      return JSON.parse(body);
    } catch (err) {
      if (err instanceof Error) return body;
    }
  }
};

export const createHistoryEntry = (
  method: string,
  endpoint: string,
  apiResponse: ApiResponseData | QueryResult,
  rawBody: string,
  headers: HistoryHeaderItem[] | null
) => {
  console.log('API RESPONSE', apiResponse);

  const dataPayload =
    !apiResponse?.isError && apiResponse?.data?.payload
      ? apiResponse.data.payload
      : {};

  const processedBody = parseBody(rawBody);
  const processedHeaders = headers && headers.length > 0 ? headers : [];
  const dataSize = String(JSON.stringify(dataPayload).length);
  const duration =
    apiResponse.fulfilledTimeStamp && apiResponse.startedTimeStamp
      ? String(apiResponse.fulfilledTimeStamp - apiResponse.startedTimeStamp)
      : '0';

  return {
    method,
    endpoint,
    status: String(
      apiResponse?.data?.status || apiResponse.error?.error?.status || 500
    ),
    duration,
    size: dataSize,
    time: new Date().toLocaleString(),
    data: dataPayload,
    body: processedBody,
    headers: processedHeaders,
  };
};

export const saveHistoryToDataBase = async (
  historyEntry: historyEntryType,
  id: number
) => {
  console.log('ID', id);

  try {
    const response = await fetch('/api/history/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: id,
        historyEntry,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Error saving history');
    }
    return response.json();
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error('Error saving history', err);
    }
  }
};
