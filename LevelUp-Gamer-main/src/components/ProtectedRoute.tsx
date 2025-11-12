import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { type ReactNode } from "react";

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { currentUser } = useAuth();

  if (!currentUser) {

    return <Navigate to="/login" replace />;
  }

  if (currentUser.role !== 'admin') {

    return <Navigate to="/" replace />;
  }


  return <>{children}</>;
};