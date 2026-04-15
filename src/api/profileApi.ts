import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './apiUtils';

export const profileApi = createApi({
  reducerPath: 'profileApi',
  baseQuery: baseQueryWithReauth('http://103.118.158.156:8088'),
  tagTypes: ['Profile'],
  endpoints: (builder) => ({
    getProfile: builder.query<any, void>({
      query: () => '/api/profile',
      providesTags: ['Profile'],
    }),
    updateProfile: builder.mutation<any, FormData>({
      query: (formData) => ({
        url: '/api/profile',
        method: 'PUT',
        body: formData,
      }),
      invalidatesTags: ['Profile'],
    }),
  }),
});

export const { useGetProfileQuery, useUpdateProfileMutation } = profileApi;
