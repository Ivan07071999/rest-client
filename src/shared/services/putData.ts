import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithStatus } from '@/features/requests/baseQuery';
import type { Headers } from '../store/reducers/headerItemsSlice';

export const putApi = createApi({
  reducerPath: 'putApi',
  baseQuery: baseQueryWithStatus,
  endpoints: (builder) => ({
    dynamicPut: builder.mutation({
      query: ({ url, body, headers }) => {
        const headersObj: Record<string, string> = (headers || []).reduce(
          (acc: Record<string, string>, header: Headers) => {
            if (header.key && header.value !== undefined) {
              acc[header.key] = header.value;
            }
            return acc;
          },
          {}
        );
        return {
          url: url,
          method: 'PUT',
          body: body,
          headers: {
            'Content-Type': 'application/json',
            ...headersObj,
          },
        };
      },
    }),
  }),
});

export const { useDynamicPutMutation } = putApi;
