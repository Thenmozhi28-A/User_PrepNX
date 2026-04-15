import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './apiUtils';

export const notificationApi = createApi({
  reducerPath: 'notificationApi',
  baseQuery: baseQueryWithReauth('http://103.118.158.156:8088/api'),
  endpoints: (builder) => ({
    getNotifications: builder.query<any, void>({
      query: () => '/notifications',
    }),
  }),
});

export const { useGetNotificationsQuery } = notificationApi;
