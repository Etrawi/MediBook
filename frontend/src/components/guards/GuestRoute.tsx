import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export function GuestRoute() {
  const { isAuthenticated, user } = useAuth();
  if (isAuthenticated && user) {
    if (user.role === "admin") return <Navigate to="/admin" replace />;
    if (user.role === "professor") return <Navigate to="/professor" replace />;
    return <Navigate to="/patient" replace />;
  }
  return <Outlet />;
}