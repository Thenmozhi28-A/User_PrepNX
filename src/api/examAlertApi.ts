import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './apiUtils';

export const examAlertApi = createApi({
  reducerPath: 'examAlertApi',
  baseQuery: baseQueryWithReauth('https://student.api.prepnx.yaacreations.com'),
  tagTypes: ['ExamAlert'],
  refetchOnMountOrArgChange: true,
  endpoints: (builder) => ({
    getScrapedTodayCount: builder.query<{ count: number; since_utc: string; today_check_ms: number }, void>({
      query: () => '/api/v1/exam-alert/jobs/scraped-today-count',
      providesTags: ['ExamAlert'],
      transformResponse: (response: any) => {
        // Handle cases where the response might be nested
        return response?.data || response;
      },
    }),
    getRecommendations: builder.query<any, { pageNo: number; pageSize: number; paginationRequired: boolean }>({
      query: ({ pageNo, pageSize, paginationRequired }) =>
        `/api/v1/exam-alert/for-you?pageNo=${pageNo}&pageSize=${pageSize}&paginationRequired=${paginationRequired}`,
      providesTags: ['ExamAlert'],
      transformResponse: (response: any) => {
        return response?.data || response;
      },
    }),
    getGovernmentJobs: builder.query<any, { pageNo: number; pageSize: number; paginationRequired: boolean; department?: string }>({
      query: ({ pageNo, pageSize, paginationRequired, department }) => {
        let url = `/api/v1/exam-alert/jobs/government?pageNo=${pageNo}&pageSize=${pageSize}&paginationRequired=${paginationRequired}`;
        if (department && department !== 'all') {
          url += `&department=${encodeURIComponent(department)}`;
        }
        return url;
      },
      providesTags: ['ExamAlert'],
      transformResponse: (response: any) => {
        return response?.data || response;
      },
    }),
    getCorporateJobs: builder.query<any, { pageNo: number; pageSize: number; paginationRequired: boolean; department?: string }>({
      query: ({ pageNo, pageSize, paginationRequired, department }) => {
        let url = `/api/v1/exam-alert/jobs/corporate?pageNo=${pageNo}&pageSize=${pageSize}&paginationRequired=${paginationRequired}`;
        if (department && department !== 'all') {
          url += `&department=${encodeURIComponent(department)}`;
        }
        return url;
      },
      providesTags: ['ExamAlert'],
      transformResponse: (response: any) => {
        return response?.data || response;
      },
    }),
    getHigherStudiesJobs: builder.query<any, { pageNo: number; pageSize: number; paginationRequired: boolean; department?: string }>({
      query: ({ pageNo, pageSize, paginationRequired, department }) => {
        // Corrected endpoint path to /jobs/studies
        let url = `/api/v1/exam-alert/jobs/studies?pageNo=${pageNo}&pageSize=${pageSize}&paginationRequired=${paginationRequired}`;
        if (department && department !== 'all') {
          url += `&department=${encodeURIComponent(department)}`;
        }
        return url;
      },
      providesTags: ['ExamAlert'],
      transformResponse: (response: any) => {
        return response?.data || response;
      },
    }),
    getBookmarks: builder.query<any, { pageNo: number; pageSize: number; paginationRequired: boolean }>({
      query: ({ pageNo, pageSize, paginationRequired }) =>
        `/api/v1/exam-alert/bookmarks-get?pageNo=${pageNo}&pageSize=${pageSize}&paginationRequired=${paginationRequired}`,
      providesTags: ['ExamAlert'],
      transformResponse: (response: any) => {
        return response?.data || response;
      },
    }),
    getDepartments: builder.query<{ category: string; departments: string[] }, { category: string }>({
      query: ({ category }) => `/api/v1/exam-alert/jobs/departments?category=${category}`,
      providesTags: ['ExamAlert'],
      transformResponse: (response: any) => {
        return response?.data || response;
      },
    }),
  }),
});

export const { 
  useGetScrapedTodayCountQuery, 
  useGetRecommendationsQuery,
  useGetGovernmentJobsQuery,
  useGetCorporateJobsQuery,
  useGetHigherStudiesJobsQuery,
  useGetBookmarksQuery,
  useGetDepartmentsQuery
} = examAlertApi;
