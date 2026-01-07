import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const AdminProtectedRoute = () => {
    const { user, isAuthenticated } = useSelector(state => state.auth);

    // Check for both possible role strings just to be safe
    const isAdmin = isAuthenticated && (user?.role === 'ADMIN' || user?.role === 'ROLE_ADMIN');

    if (!isAdmin) {
        // If not admin, send them back to the home feed
        return <Navigate to="/" replace />;
    }

    // If admin, allow them to see the child components (Outlet)
    return <Outlet />;
};

export default AdminProtectedRoute;