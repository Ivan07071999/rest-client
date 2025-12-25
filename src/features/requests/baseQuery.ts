import { fetchBaseQuery, BaseQueryFn } from '@reduxjs/toolkit/query/react';

export const baseQueryWithStatus: BaseQueryFn = async (
  args,
  api,
  extraOptions
) => {
  const result = await fetchBaseQuery({ baseUrl: '' })(args, api, extraOptions);

  let statusCode: number | string | undefined;

  if (result.meta && 'response' in result.meta) {
    statusCode = (result.meta.response as Response).status;
  } else if (result.error) {
    const err = result.error as any;
    statusCode = err.originalStatus || err.status;
  }

  if (result.data) {
    result.data = {
      status: statusCode,
      payload: result.data,
    };
  }

  if (result.error) {
    result.error = {
      status: statusCode ?? 'NETWORK_ERROR',
      payload: result.error,
    } as any;
  }

  return result;
};
