import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('glimmerToken');

  if (!token) {
    // If no token, redirect to the login page
    return <Navigate to="/" replace />;
  }

  // If token exists, show the page they asked for
  return children;
};

export default ProtectedRoute;