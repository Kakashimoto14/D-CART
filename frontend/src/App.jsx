import { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell.jsx";
import { LoadingState } from "./components/common/LoadingState.jsx";
import { useAuth } from "./hooks/useAuth.js";
import { CustomerShell } from "./components/layout/CustomerShell.jsx";
import { getPostLoginRoute, ProtectedRoute, StorefrontRoute } from "./routes/ProtectedRoute.jsx";

const AdminInventoryPage = lazy(() => import("./pages/AdminInventoryPage.jsx").then((module) => ({ default: module.AdminInventoryPage })));
const AdminCategoriesPage = lazy(() => import("./pages/AdminCategoriesPage.jsx").then((module) => ({ default: module.AdminCategoriesPage })));
const AdminNotificationsPage = lazy(() => import("./pages/AdminNotificationsPage.jsx").then((module) => ({ default: module.AdminNotificationsPage })));
const AdminOrdersPage = lazy(() => import("./pages/AdminOrdersPage.jsx").then((module) => ({ default: module.AdminOrdersPage })));
const AdminOverviewPage = lazy(() => import("./pages/AdminOverviewPage.jsx").then((module) => ({ default: module.AdminOverviewPage })));
const AdminPlaceholderPage = lazy(() => import("./pages/AdminPlaceholderPage.jsx").then((module) => ({ default: module.AdminPlaceholderPage })));
const AdminProductsPage = lazy(() => import("./pages/AdminProductsPage.jsx").then((module) => ({ default: module.AdminProductsPage })));
const AdminCustomersPage = lazy(() => import("./pages/AdminCustomersPage.jsx").then((module) => ({ default: module.AdminCustomersPage })));
const AdminSalesAnalyticsPage = lazy(() => import("./pages/AdminSalesAnalyticsPage.jsx").then((module) => ({ default: module.AdminSalesAnalyticsPage })));
const AdminSettingsPage = lazy(() => import("./pages/AdminSettingsPage.jsx").then((module) => ({ default: module.AdminSettingsPage })));
const AdminSuppliersPage = lazy(() => import("./pages/AdminSuppliersPage.jsx").then((module) => ({ default: module.AdminSuppliersPage })));
const AccountPage = lazy(() => import("./pages/AccountPage.jsx").then((module) => ({ default: module.AccountPage })));
const CartPage = lazy(() => import("./pages/CartPage.jsx").then((module) => ({ default: module.CartPage })));
const CategoriesPage = lazy(() => import("./pages/CategoriesPage.jsx").then((module) => ({ default: module.CategoriesPage })));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage.jsx").then((module) => ({ default: module.CheckoutPage })));
const ForgotPasswordPage = lazy(() => import("./pages/ForgotPasswordPage.jsx").then((module) => ({ default: module.ForgotPasswordPage })));
const HomePage = lazy(() => import("./pages/HomePage.jsx").then((module) => ({ default: module.HomePage })));
const LoginPage = lazy(() => import("./pages/LoginPage.jsx").then((module) => ({ default: module.LoginPage })));
const OrderTrackingPage = lazy(() => import("./pages/OrderTrackingPage.jsx").then((module) => ({ default: module.OrderTrackingPage })));
const OrdersPage = lazy(() => import("./pages/OrdersPage.jsx").then((module) => ({ default: module.OrdersPage })));
const PaymentCancelledPage = lazy(() => import("./pages/PaymentCancelledPage.jsx").then((module) => ({ default: module.PaymentCancelledPage })));
const PaymentSuccessPage = lazy(() => import("./pages/PaymentSuccessPage.jsx").then((module) => ({ default: module.PaymentSuccessPage })));
const PickerDashboardPage = lazy(() => import("./pages/PickerDashboardPage.jsx").then((module) => ({ default: module.PickerDashboardPage })));
const PickerCatalogPage = lazy(() => import("./pages/PickerCatalogPage.jsx").then((module) => ({ default: module.PickerCatalogPage })));
const ProductsPage = lazy(() => import("./pages/ProductsPage.jsx").then((module) => ({ default: module.ProductsPage })));
const RegisterPage = lazy(() => import("./pages/RegisterPage.jsx").then((module) => ({ default: module.RegisterPage })));
const ResetPasswordPage = lazy(() => import("./pages/ResetPasswordPage.jsx").then((module) => ({ default: module.ResetPasswordPage })));

function PublicOnlyRoute({ children }) {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (isAuthenticated) {
    return <Navigate to={getPostLoginRoute(user, location.state?.from)} replace />;
  }

  return children;
}

function RoleHomeRedirect() {
  const { user } = useAuth();

  if (user?.role === "ADMIN") {
    return <Navigate to="/admin" replace />;
  }

  if (user?.role === "STAFF") {
    return <Navigate to="/picker" replace />;
  }

  return <Navigate to="/home" replace />;
}

function RouteLoader({ children }) {
  return <Suspense fallback={<LoadingState label="Loading..." />}>{children}</Suspense>;
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <RouteLoader>
              <LoginPage />
            </RouteLoader>
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicOnlyRoute>
            <RouteLoader>
              <RegisterPage />
            </RouteLoader>
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/forgot-password"
        element={
          <PublicOnlyRoute>
            <RouteLoader>
              <ForgotPasswordPage />
            </RouteLoader>
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/reset-password"
        element={
          <PublicOnlyRoute>
            <RouteLoader>
              <ResetPasswordPage />
            </RouteLoader>
          </PublicOnlyRoute>
        }
      />

      <Route path="/" element={<RoleHomeRedirect />} />

      <Route
        element={
          <StorefrontRoute>
            <CustomerShell />
          </StorefrontRoute>
        }
      >
        <Route path="/home" element={<RouteLoader><HomePage /></RouteLoader>} />
        <Route path="/products" element={<RouteLoader><ProductsPage /></RouteLoader>} />
        <Route path="/cart" element={<RouteLoader><CartPage /></RouteLoader>} />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute roles={["CUSTOMER"]}>
              <RouteLoader>
                <CheckoutPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute roles={["CUSTOMER"]}>
              <RouteLoader>
                <OrdersPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders/:orderId"
          element={
            <ProtectedRoute roles={["CUSTOMER"]}>
              <RouteLoader>
                <OrderTrackingPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route
          path="/account"
          element={
            <ProtectedRoute roles={["CUSTOMER"]}>
              <RouteLoader>
                <AccountPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route path="/payment/success" element={<ProtectedRoute><RouteLoader><PaymentSuccessPage /></RouteLoader></ProtectedRoute>} />
        <Route path="/payment/cancelled" element={<ProtectedRoute><RouteLoader><PaymentCancelledPage /></RouteLoader></ProtectedRoute>} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >

        <Route
          path="/categories"
          element={
            <ProtectedRoute roles={["STAFF", "ADMIN"]}>
              <RouteLoader>
                <CategoriesPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <RouteLoader>
                <AdminOverviewPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/products"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <RouteLoader>
                <AdminProductsPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/categories"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <RouteLoader>
                <AdminCategoriesPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/inventory"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <RouteLoader>
                <AdminInventoryPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <RouteLoader>
                <AdminOrdersPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/customers"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <RouteLoader>
                <AdminCustomersPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/suppliers"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <RouteLoader>
                <AdminSuppliersPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/analytics"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <RouteLoader>
                <AdminSalesAnalyticsPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route path="/admin/sales-analytics" element={<Navigate to="/admin/analytics" replace />} />
        <Route
          path="/admin/notifications"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <RouteLoader>
                <AdminNotificationsPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <RouteLoader>
                <AdminSettingsPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route path="/inventory" element={<Navigate to="/admin/inventory" replace />} />
        <Route path="/notifications" element={<Navigate to="/admin/notifications" replace />} />
        <Route path="/settings" element={<Navigate to="/admin/settings" replace />} />
        <Route
          path="/picker"
          element={
            <ProtectedRoute roles={["STAFF", "ADMIN"]}>
              <RouteLoader>
                <PickerDashboardPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
        <Route
          path="/picker/catalog"
          element={
            <ProtectedRoute roles={["STAFF", "ADMIN"]}>
              <RouteLoader>
                <PickerCatalogPage />
              </RouteLoader>
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
