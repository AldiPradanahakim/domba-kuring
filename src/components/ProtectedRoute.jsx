import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper paper-texture px-6">
        <div className="flex flex-col items-center gap-4">
          <span
            aria-hidden="true"
            className="h-10 w-10 animate-spin rounded-full border-4 border-charcoal/15 border-t-brick"
          />
          <p className="font-heading text-sm font-semibold text-charcoal-muted">
            Memeriksa sesi admin...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}
