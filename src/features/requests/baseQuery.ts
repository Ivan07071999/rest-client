import { fetchBaseQuery, BaseQueryFn, FetchBaseQueryError, FetchArgs } from '@reduxjs/toolkit/query/react';

interface ApiResponse {
  status: number | string | undefined;
  payload: unknown;
}

interface ApiError {
  status: number | string;
  payload: FetchBaseQueryError;
}

export const baseQueryWithStatus: BaseQueryFn<
  string | FetchArgs,
  ApiResponse,
  ApiError,
  object
> = async (args, api, extraOptions) => {
  const rawBaseQuery = fetchBaseQuery({ baseUrl: '' });
  const result = await rawBaseQuery(args, api, extraOptions);

  let statusCode: number | string | undefined;

  if (result.meta?.response) {
    statusCode = result.meta.response.status;
  } else if (result.error) {
    const errorWithStatus = result.error as FetchBaseQueryError & {
      originalStatus?: number;
    };
    statusCode = errorWithStatus.originalStatus ?? errorWithStatus.status;
  }

  if (result.data) {
    return {
      data: {
        status: statusCode,
        payload: result.data,
      } as ApiResponse ,
      meta: result.meta,
    };
  }

  if (result.error) {
    return {
      error: {
        status: statusCode ?? 'NETWORK_ERROR',
        payload: result.error,
      },
      meta: result.meta,
    };
  }

  throw new Error('Error response');
};
