import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { authApi } from '../api/authApi';
import { profileApi } from '../api/profileApi';
import { notificationApi } from '../api/notificationApi';
import { tutorApi } from '../api/tutorApi';
import { examAlertApi } from '../api/examAlertApi';
import { interviewApi } from '../api/interviewApi';

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [profileApi.reducerPath]: profileApi.reducer,
    [notificationApi.reducerPath]: notificationApi.reducer,
    [tutorApi.reducerPath]: tutorApi.reducer,
    [examAlertApi.reducerPath]: examAlertApi.reducer,
    [interviewApi.reducerPath]: interviewApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(profileApi.middleware)
      .concat(notificationApi.middleware)
      .concat(tutorApi.middleware)
      .concat(examAlertApi.middleware)
      .concat(interviewApi.middleware),
});

// Enable listener behavior for the store for global API re-fetching
setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
