// src/components/PrivateRoute.jsx
// Purpose: A "wrapper" component that protects routes.
// If user is NOT logged in, redirect to /login.
// If logged in, render the actual page (children).

import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="page-loader">Loading...</div>;
  }

  return user ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;
