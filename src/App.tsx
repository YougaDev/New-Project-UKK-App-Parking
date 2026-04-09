import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UserManagement from "./pages/UserManagement";
import TarifManagement from "./pages/TarifManagement";
import AreaParkirManagement from "./pages/AreaParkirManagement";
import KendaraanManagement from "./pages/KendaraanManagement";
import LogAktivitas from "./pages/LogAktivitas";
import TransaksiPage from "./pages/TransaksiPage";
import LaporanPage from "./pages/LaporanPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function ProtectedRoute({ children, roles }: { children: React.ReactNode; roles?: string[] }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/users" element={<ProtectedRoute roles={['admin']}><UserManagement /></ProtectedRoute>} />
      <Route path="/tarif" element={<ProtectedRoute roles={['admin']}><TarifManagement /></ProtectedRoute>} />
      <Route path="/area-parkir" element={<ProtectedRoute roles={['admin']}><AreaParkirManagement /></ProtectedRoute>} />
      <Route path="/kendaraan" element={<ProtectedRoute roles={['admin']}><KendaraanManagement /></ProtectedRoute>} />
      <Route path="/log-aktivitas" element={<ProtectedRoute roles={['admin']}><LogAktivitas /></ProtectedRoute>} />
      <Route path="/transaksi" element={<ProtectedRoute roles={['petugas']}><TransaksiPage /></ProtectedRoute>} />
      <Route path="/laporan" element={<ProtectedRoute roles={['owner']}><LaporanPage /></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
