import React, { useContext } from 'react';
import { MainContext } from '../../RootLayout/RootLayout';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({ children }) => {

    const { user, loading } = useContext(MainContext);

    const location = useLocation();
    console.log(location.pathname);

    if (loading) {
        return (
            <>
                <div className='text-center mt-64'>
                    <span className="loading loading-spinner text-primary"></span>
                    <span className="loading loading-spinner text-secondary"></span>
                    <span className="loading loading-spinner text-accent"></span>
                </div>
            </>
        )
    }

    if (!user || !user?.email) {
        return <Navigate state={{ from: location.pathname }} to="/login" ></Navigate>
    }

    return (
        <div>
            {children}
        </div>
    );
};

export default PrivateRoute;