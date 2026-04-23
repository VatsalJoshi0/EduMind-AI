import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import LandingPage      from "./pages/LandingPage";
import AuthPage         from "./pages/AuthPage";
import OnboardingPage   from "./pages/OnboardingPage";
import DiagnosticPage   from "./pages/DiagnosticPage";
import ChatPage         from "./pages/ChatPage";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import ParentDashboard  from "./pages/ParentDashboard";
import ProtectedRoute   from "./components/ProtectedRoute";

function RoleRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/auth" replace />;
  const map = { student: "/dashboard", teacher: "/teacher", parent: "/parent" };
  return <Navigate to={map[user.role] || "/dashboard"} replace />;
}

const router = createBrowserRouter([
  { path: "/",          element: <LandingPage /> },
  { path: "/auth",      element: <AuthPage /> },
  { path: "/onboard",   element: <ProtectedRoute><OnboardingPage /></ProtectedRoute> },
  { path: "/quiz",      element: <ProtectedRoute role="student"><DiagnosticPage /></ProtectedRoute> },
  { path: "/chat",      element: <ProtectedRoute role="student"><ChatPage /></ProtectedRoute> },
  { path: "/dashboard", element: <ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute> },
  { path: "/teacher",   element: <ProtectedRoute role="teacher"><TeacherDashboard /></ProtectedRoute> },
  { path: "/parent",    element: <ProtectedRoute role="parent"><ParentDashboard /></ProtectedRoute> },
  { path: "/app",       element: <RoleRedirect /> },
  { path: "*",          element: <Navigate to="/" replace /> },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
