import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';
import BottomNav from './components/layout/BottomNav';
import { Toaster } from 'sonner';

import Discover from './pages/Discover';
import Onboarding from './pages/Onboarding';
import Login from './pages/Login';
import Matches from './pages/Matches';
import Events from './pages/Events';
import Profile from './pages/Profile';
import Chat from './pages/Chat';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, profile, loading, initialized } = useAuthStore();
  const location = useLocation();

  if (!initialized || loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (!profile && location.pathname !== '/onboarding') return <Navigate to="/onboarding" replace />;

  return <>{children}</>;
}

function AppContent() {
  const { init, user, profile } = useAuthStore();
  const location = useLocation();

  useEffect(() => {
    init();
  }, [init]);

  const showNav = user && profile && !['/onboarding', '/login'].includes(location.pathname);

  return (
    <div className="max-w-md mx-auto min-h-screen bg-off-white pb-24 relative overflow-x-hidden">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
        <Route path="/discover" element={<ProtectedRoute><Discover /></ProtectedRoute>} />
        <Route path="/matches" element={<ProtectedRoute><Matches /></ProtectedRoute>} />
        <Route path="/events" element={<ProtectedRoute><Events /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/chat/:matchId" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
        <Route path="/" element={<Navigate to="/discover" replace />} />
      </Routes>
      {showNav && <BottomNav />}
      <Toaster position="top-center" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
