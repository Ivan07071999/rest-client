import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithStatus } from '@/features/requests/baseQuery';
import type { Headers } from '../store/reducers/headerItemsSlice';

export const patchApi = createApi({
  reducerPath: 'patchApi',
  baseQuery: baseQueryWithStatus,
  endpoints: (builder) => ({
    dynamicPatch: builder.mutation({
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
          method: 'PATCH',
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

export const { useDynamicPatchMutation } = patchApi;
