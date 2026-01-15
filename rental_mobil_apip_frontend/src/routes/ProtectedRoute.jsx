import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectIsAuthenticated } from "@/features/auth";
import { selectCurrentUser } from "@/features/auth";
import { logger } from "@/lib/logger";

/**
 * ProtectedRoute
 * - Jika `allowedRoles` diset, pastikan user punya salah satunya.
 * - Kalau tidak, redirect ke "/" (untuk kasus customer).
 */
export const ProtectedRoute = ({ children, allowedRoles }) => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectCurrentUser);

  if (!isAuthenticated) {
    logger.warn("Unauthorized access attempt", {
      at: new Date().toISOString(),
    });
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles?.length) {
    const roleNames = Array.isArray(user?.roles)
      ? user.roles.map((r) => String(r?.name || "").toLowerCase())
      : Object.values(user?.roles || {}).map((r) =>
          String(r?.name || r || "").toLowerCase()
        );

    const allowed = allowedRoles.map((r) => String(r).toLowerCase());
    const ok = roleNames.some((r) => allowed.includes(r));

    if (!ok) {
      logger.warn("Forbidden: role tidak diizinkan", {
        roleNames,
        allowedRoles,
      });
      return <Navigate to="/" replace />;
    }
  }

  return children;
};
