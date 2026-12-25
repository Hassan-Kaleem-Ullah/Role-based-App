import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function ProtectedRoute({ allowedRole }) {

    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return <div>Checking authentication...</div>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRole && user.role !== allowedRole) {
        return <Navigate
            to={user.role === 'artist' ? '/artistDash' : '/userDash'}
            replace
        />;
    }

    return <Outlet />;
}

export default ProtectedRoute;