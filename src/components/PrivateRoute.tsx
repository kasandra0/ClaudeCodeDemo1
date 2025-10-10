import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { UserAuth } from '../context/AuthContext';

interface PrivateRouteProps {
children?: React.ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({children}) => {
    const {session} = UserAuth();
    if (session === undefined) {
        // You can render a loading spinner or placeholder here while checking auth status
        return <div>Loading...</div>;
    }
    return <>{session ? <>{children}</>: <Navigate to="/signin" />}</>;
    // return session ? <Outlet /> : <Navigate to={"/signin"} replace />;
};

export default PrivateRoute;