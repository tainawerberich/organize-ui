import { Navigate } from "react-router-dom";

import { useAuth } from "@/contexts/auth-context";

export function RootRedirect() {
  const { user } = useAuth();

  return <Navigate to={user ? "/dashboard" : "/login"} replace />;
}
