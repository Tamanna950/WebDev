import React from 'react';
import { Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
  // Check for user and role in local storage
  const userStr = localStorage.getItem('user');
  let user = null;
  
  try {
    user = userStr ? JSON.parse(userStr) : null;
  } catch (e) {
    console.error("Failed to parse user from localStorage", e);
  }

  // If user exists and their role is 'admin', allow access.
  // Otherwise, redirect to the home page.
  if (user && user.role === 'admin') {
    return children;
  } else {
    return <Navigate to="/" />;
  }
};

export default AdminRoute;