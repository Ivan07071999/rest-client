import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const getAPI = createApi({
  reducerPath: 'getAPI',
  baseQuery: fetchBaseQuery({ baseUrl: '' }),
  endpoints: (builder) => ({
    fetchByUrl: builder.query<unknown, string>({
      query: (url) => ({ url }),
    })
  })
});

export const { useFetchByUrlQuery, useLazyFetchByUrlQuery } = getAPI;
