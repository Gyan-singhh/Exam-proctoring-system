import React, { useEffect } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useNavigate, Outlet } from "react-router-dom";
import Loader from "./Loader.jsx";

function AuthLayout({ authentication = true }) {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      if (authentication && !user) {
        navigate("/auth/login", { replace: true });
      } else if (!authentication && user) {
        navigate("/", { replace: true });
      }
    }
  }, [user, loading, navigate, authentication]);

  if (loading) return <Loader />;

  return <Outlet />;
}

export default AuthLayout;
