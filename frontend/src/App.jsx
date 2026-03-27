import React from "react";
import { useAuth } from "./contexts/AuthContext.jsx";
import { Outlet, Link } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Loader from "./components/Loader.jsx";

function App() {
  const { loading } = useAuth();

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <Outlet />
    </div>
  );
}

export default App;
