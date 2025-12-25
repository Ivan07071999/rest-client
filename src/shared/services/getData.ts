import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithStatus } from '@/features/requests/baseQuery';

export const getAPI = createApi({
  reducerPath: 'getAPI',
  baseQuery: baseQueryWithStatus,
  endpoints: (builder) => ({
    fetchByUrl: builder.query<unknown, string>({
      query: (url) => ({ url }),
    }),
  }),
});

export const { useFetchByUrlQuery, useLazyFetchByUrlQuery } = getAPI;
