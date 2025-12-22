import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const deleteAPI = createApi({
  reducerPath: 'deleteAPI',
  baseQuery: fetchBaseQuery({ baseUrl: '' }),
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
