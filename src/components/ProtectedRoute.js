// src/components/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem("isAuthenticated");

  if (!isAuthenticated || isAuthenticated !== "true") {
    return <Navigate to="/sign-in" replace />;
  }

  return children;
};

export default ProtectedRoute;
