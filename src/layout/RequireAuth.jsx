import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SetupScreen } from '../components/SetupScreen';
import { LoadingState } from '../components/States';

export function RequireAuth() {
  const { user, loading, configured } = useAuth();
  const location = useLocation();

  if (!configured) return <SetupScreen />;
  if (loading) return <LoadingState label="Checking session…" />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;

  return <Outlet />;
}
