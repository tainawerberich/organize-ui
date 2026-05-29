import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "@/contexts/auth-context";

export function GuestRoute() {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
