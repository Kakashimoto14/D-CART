import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { LoadingState } from "../components/common/LoadingState";

/**
 * Returns the default landing page for each role.
 */
export function getDefaultRoute(role) {
  if (role === "ADMIN") return "/admin";
  if (role === "STAFF") return "/picker";
  return "/home";
}

export function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, isReady, user } = useAuth();
  const location = useLocation();

  if (!isReady) {
    return <LoadingState label="Restoring your session..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (roles?.length && !roles.includes(user?.role)) {
    return <Navigate to={getDefaultRoute(user?.role)} replace />;
  }

  return children;
}

/**
 * Storefront pages are open to visitors and customers. Staff and admin accounts
 * go to their own workspace. Visitors never wait for the session check.
 */
export function StorefrontRoute({ children }) {
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated && user.role !== "CUSTOMER") {
    return <Navigate to={getDefaultRoute(user.role)} replace />;
  }

  return children;
}

/** Where to go after sign-in: the page that asked for it, for customers only. */
export function getPostLoginRoute(user, from) {
  if (user?.role === "CUSTOMER" && typeof from === "string" && /^\/(?!\/)/.test(from)) {
    return from;
  }

  return getDefaultRoute(user?.role);
}
