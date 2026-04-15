import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './apiUtils';

export const tutorApi = createApi({
  reducerPath: 'tutorApi',
  // IMPORTANT: Use port 8101 for Tutor API. Port 8088 will return a 404 Not Found.
  baseQuery: baseQueryWithReauth('https://student.api.prepnx.yaacreations.com'),
  tagTypes: ['Tutor'],
  endpoints: (builder) => ({
    getTutorHistory: builder.query<any[], void>({
      query: () => '/api/v1/tutor/history',
      providesTags: ['Tutor'],
      // Force individual components to refetch when they mount
      // This ensures that navigating to AI Tutor always checks for the latest history
      extraOptions: { refetchOnMountOrArgChange: true },
      transformResponse: (response: any) => {
        console.log('[tutorApi] raw history response:', JSON.stringify(response));
        // Handle various response shapes
        if (Array.isArray(response)) return response;
        if (response?.data && Array.isArray(response.data)) return response.data;
        if (response?.data?.data && Array.isArray(response.data.data)) return response.data.data;
        if (response?.result && Array.isArray(response.result)) return response.result;
        if (response?.history && Array.isArray(response.history)) return response.history;
        return [];
      },
    }),
    getHistoryById: builder.query<any, string>({
      query: (id) => `/api/v1/tutor/history/${id}`,
      providesTags: (result, error, id) => [{ type: 'Tutor', id }],
      transformResponse: (response: any) => {
        // If response has a data property that is a string, it's our content.
        // We want to return the whole object, but make sure content is populated.
        const detail = { ...response };
        if (detail.data && !detail.content) {
          detail.content = detail.data;
        }
        return detail;
      },
    }),
    searchTutor: builder.mutation<any, any>({
      query: (body) => ({
        url: '/api/v1/tutor/search',
        method: 'POST',
        body,
      }),
    }),
    searchYoutube: builder.mutation<any, { topic: string }>({
      query: (body) => ({
        url: '/api/v1/tutor/youtube',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const {
  useGetTutorHistoryQuery,
  useLazyGetHistoryByIdQuery,
  useSearchTutorMutation,
  useSearchYoutubeMutation
} = tutorApi;
