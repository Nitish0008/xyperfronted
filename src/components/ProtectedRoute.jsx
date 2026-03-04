import { Navigate, Outlet } from 'react-router-dom';

export default function ProtectedRoute({ allowedRoles }) {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('role');

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(userRole)) {
        // Redirect to appropriate dashboard if role doesn't match
        return <Navigate to={userRole === 'service_provider' ? '/provider/dashboard' : '/dashboard'} replace />;
    }

    return <Outlet />;
}
