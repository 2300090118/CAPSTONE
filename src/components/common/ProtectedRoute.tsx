import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import type { Role } from '@/types';
import type { ReactNode } from 'react';
import LoadingSpinner from '@/components/common/LoadingSpinner';

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <div className="flex min-h-[300px] items-center justify-center"><LoadingSpinner size="lg" /></div>;

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <>{children}</>;
}

export function RoleGuard({ allowedRoles, children }: { allowedRoles: Role[]; children: ReactNode }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    const dashboard = user.role === 'ADMIN' ? '/admin' : user.role === 'USER' ? '/dashboard' : '/specialist/dashboard';
    return <Navigate to={dashboard} replace />;
  }

  return <>{children}</>;
}
