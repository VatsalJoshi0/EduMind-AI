import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

/**
 * ProtectedRoute — redirects to /auth if not logged in.
 * Optionally enforces a required role.
 */
export default function ProtectedRoute({ children, role }) {
  const { user, token } = useAuth();

  if (!token || !user) return <Navigate to="/auth" replace />;
  if (role && user.role !== role) {
    // Redirect to their correct dashboard
    const map = { student: "/dashboard", teacher: "/teacher", parent: "/parent" };
    return <Navigate to={map[user.role] || "/auth"} replace />;
  }
  return children;
}
