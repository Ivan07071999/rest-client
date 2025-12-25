import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithStatus } from '@/features/requests/baseQuery';

export const deleteAPI = createApi({
  reducerPath: 'deleteAPI',
  baseQuery: baseQueryWithStatus,
  endpoints: (builder) => ({
    deleteResource: builder.mutation<void, string>({
      query: (urlPath) => ({
        url: urlPath,
        method: 'DELETE',
      }),
    }),
  }),
});

export const { useDeleteResourceMutation } = deleteAPI;
