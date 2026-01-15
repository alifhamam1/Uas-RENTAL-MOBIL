import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Login } from "@/features/auth";
import { Register } from "@/features/auth";
import { Dashboard } from "@/features/dashboard";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { Detail, Home } from "./features/landing-page";
import { Transaksi } from "./features/transaksi";

/**
 * Main App Component
 * - Setup routing dengan React Router
 * - Protected routes untuk halaman yang butuh auth
 * - Public routes untuk login/register
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected (harus login siapapun role-nya) */}
        <Route
          path="/list/:id"
          element={
            <ProtectedRoute>
              <Detail />
            </ProtectedRoute>
          }
        />

        {/* Protected (harus login siapapun role-nya) */}
        <Route
          path="/transaksi"
          element={
            <ProtectedRoute>
              <Transaksi />
            </ProtectedRoute>
          }
        />

        {/* Protected (hanya admin/staff) */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin", "staff"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
