import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './apiUtils';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: baseQueryWithReauth('http://103.118.158.156:8088'),
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: '/api/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    register: builder.mutation({
      query: (userData) => ({
        url: '/api/individual/register',
        method: 'POST',
        body: userData,
      }),
    }),
    getPricePlans: builder.query<any, void>({
      query: () => '/api/individual/price-plans',
    }),
    updateUserInterest: builder.mutation({
      query: (interests) => ({
        url: '/api/users/update-user-interest',
        method: 'PUT',
        body: interests,
      }),
    }),
  }),
});

export const { 
  useLoginMutation, 
  useRegisterMutation, 
  useGetPricePlansQuery,
  useUpdateUserInterestMutation 
} = authApi;
