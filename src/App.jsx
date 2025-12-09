import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import LoginPage from "./pages/LoginPage";
import DashboardLayout from "./components/DashboardLayout";
import InventoryPage from "./pages/InventoryPage";
import UserProductViewer from "./pages/UserProductViewer";
import LoadingSpinner from "./components/LoadingSpinner";
import { ErrorBoundary } from "react-error-boundary";
import ErrorFallback from "./components/ErrorFallback";

// Lazy load Analytics page for code splitting
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));

// Protected Route Component
function ProtectedRoute({ children }) {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// Admin-Only Route Component
function AdminRoute({ children }) {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const role = useSelector((state) => state.auth.role);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role !== "admin") {
    return <Navigate to="/user/products" replace />;
  }

  return children;
}

// User-Only Route Component
function UserRoute({ children }) {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const role = useSelector((state) => state.auth.role);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role !== "user") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return children;
}

function App() {
  const role = useSelector((state) => state.auth.role);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <DashboardLayout />
          </AdminRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<InventoryPage />} />
        <Route
          path="analytics"
          element={
            <ErrorBoundary FallbackComponent={ErrorFallback}>
              <Suspense fallback={<LoadingSpinner />}>
                <AnalyticsPage />
              </Suspense>
            </ErrorBoundary>
          }
        />
      </Route>

      {/* User Routes */}
      <Route
        path="/user"
        element={
          <UserRoute>
            <DashboardLayout />
          </UserRoute>
        }
      >
        <Route index element={<Navigate to="/user/products" replace />} />
        <Route path="products" element={<UserProductViewer />} />
      </Route>

      {/* Root redirect based on authentication and role */}
      <Route
        path="/"
        element={
          isAuthenticated ? (
            role === "admin" ? (
              <Navigate to="/admin/dashboard" replace />
            ) : (
              <Navigate to="/user/products" replace />
            )
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
