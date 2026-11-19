import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: ReactNode;
  isLoggedIn: boolean;
}

function ProtectedRoute({
  children,
  isLoggedIn,
}: ProtectedRouteProps): React.JSX.Element {
  return isLoggedIn ? <>{children}</> : <Navigate to='/signin' replace />;
}

export default ProtectedRoute;
