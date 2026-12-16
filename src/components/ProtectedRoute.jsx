import { Navigate, Outlet, useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

// Only authenticated, email-verified @ac.bd users may see the nested routes.
export default function ProtectedRoute() {
  const { loading, isAllowed } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-24 text-muted-foreground" role="status">
        <Loader2 className="h-5 w-5 animate-spin" /> Checking your session…
      </div>
    );
  }
  if (!isAllowed) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}
