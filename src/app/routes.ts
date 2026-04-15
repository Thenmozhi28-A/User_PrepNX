import { createBrowserRouter } from "react-router";
import PrepNXSearch from "../pages/PrepNXSearch";
import SearchResults from "../pages/SearchResults";
import SignIn from "../auth/SignIn";
import Login from "../auth/Login";
import ForgotPassword from "../auth/ForgotPassword";
import ChoosePlan from "../pages/ChoosePlan";
import Onboarding from "./components/Onboarding";
import Dashboard from "../pages/Dashboard";
import AIVoiceInterview from "./components/AIVoiceInterview";
import MockTestInterface from "./components/MockTestInterface";
import ErrorBoundary from "./components/ErrorBoundary";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: PrepNXSearch,
    ErrorBoundary: ErrorBoundary,
  },
  {
    path: "/search",
    Component: SearchResults,
    ErrorBoundary: ErrorBoundary,
  },
  {
    path: "/signin",
    Component: SignIn,
    ErrorBoundary: ErrorBoundary,
  },
  {
    path: "/login",
    Component: Login,
    ErrorBoundary: ErrorBoundary,
  },
  {
    path: "/forgot-password",
    Component: ForgotPassword,
    ErrorBoundary: ErrorBoundary,
  },
  {
    path: "/choose-plan",
    Component: ChoosePlan,
    ErrorBoundary: ErrorBoundary,
  },
  {
    path: "/onboarding",
    Component: Onboarding,
    ErrorBoundary: ErrorBoundary,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
    ErrorBoundary: ErrorBoundary,
  },
  {
    path: "/profile",
    loader: () => {
      // Redirect /profile to /dashboard with profile view
      window.location.href = "/dashboard";
      return null;
    },
    Component: Dashboard,
    ErrorBoundary: ErrorBoundary,
  },
  {
    path: "/ai-voice-interview",
    Component: AIVoiceInterview,
    ErrorBoundary: ErrorBoundary,
  },
  {
    path: "/mock-test/:testId",
    Component: MockTestInterface,
    ErrorBoundary: ErrorBoundary,
  },
]);