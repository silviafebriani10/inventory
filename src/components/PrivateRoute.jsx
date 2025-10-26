import { useAuth } from '../context/AuthContext';
import { Navigate, useLocation } from 'react-router-dom';

const PrivateRoute = ({ children, allowedRoles = [] }) => {
  const { user } = useAuth();
  const location = useLocation();

  // Debugging
  console.log('--- Access Control Check ---');
  console.log('Current Path:', location.pathname);
  console.log('User Role:', user?.role);
  console.log('Allowed Roles:', allowedRoles);

  if (!user) {
    console.log('No user, redirecting to login');
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Jika allowedRoles kosong, izinkan semua yang sudah login
  if (allowedRoles.length === 0) {
    console.warn('Warning: No roles specified, allowing access');
    return children;
  }

  if (!allowedRoles.includes(user.role)) {
    console.log(`Access denied for ${user.role}`);
    return <Navigate to="/" replace />;
  }

  console.log('Access granted');
  return children;
};

export default PrivateRoute;