// src/routes/ProtectedRoute.jsx

import { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from '../Contexts/AuthContext';

const PrivetRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const location = useLocation();
    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[calc(100vh-200px)]">
                <span className="loading loading-lg loading-spinner text-primary"></span>
            </div>
        );
    }

    if (user) {
        return children;
    }
    
    return <Navigate to="/login" state={{ from: location }} replace></Navigate>;
};

export default PrivetRoute;