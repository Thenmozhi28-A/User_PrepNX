import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './apiUtils';

export const interviewApi = createApi({
  reducerPath: 'interviewApi',
  baseQuery: baseQueryWithReauth('https://student.api.prepnx.yaacreations.com'),
  tagTypes: ['Interview'],
  endpoints: (builder) => ({
    getInterviewHistory: builder.query<any[], void>({
      query: () => '/api/v1/interview/history',
      providesTags: ['Interview'],
      transformResponse: (response: any) => {
        // Handle various response shapes
        if (Array.isArray(response)) return response;
        if (response?.data && Array.isArray(response.data)) return response.data;
        if (response?.result && Array.isArray(response.result)) return response.result;
        return [];
      },
    }),
    getSessionResults: builder.query<any, string>({
      query: (sessionId) => `/api/v1/interview/session_results/${sessionId}`,
      providesTags: (result, error, sessionId) => [{ type: 'Interview', id: sessionId }],
    }),
  }),
});

export const { 
  useGetInterviewHistoryQuery,
  useGetSessionResultsQuery 
} = interviewApi;
