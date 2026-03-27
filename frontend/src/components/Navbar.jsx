import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { logout } from "../services/api.service";
import { useState } from "react";

function Navbar() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const logoutUser = () => {
    logout();
    setUser(null);
    navigate("/auth/login");
    setOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-linear-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">ES</span>
            </div>
            <span className="text-xl font-bold text-white">ExamSecure</span>
          </Link>

          <div className="hidden md:flex items-center space-x-2">
            {user && (
              <>
                <Link
                  to="/"
                  className="px-4 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white font-medium transition-colors"
                >
                  Home
                </Link>

                <Link
                  to="/exams"
                  className="px-4 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white font-medium transition-colors"
                >
                  Exams
                </Link>

                <Link
                  to="/about"
                  className="px-4 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white font-medium transition-colors"
                >
                  About
                </Link>

                {user.role === "admin" && (
                  <Link
                    to="/exams/create"
                    className="px-4 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white font-medium transition-colors"
                  >
                    Create Exam
                  </Link>
                )}

                <div className="w-px h-6 bg-slate-700 mx-2"></div>

                <div className="text-sm text-right">
                  <div className="font-semibold text-white">
                    {user.name || user.email}
                  </div>
                  <div className="text-xs text-teal-400 capitalize">
                    {user.role}
                  </div>
                </div>

                <button
                  onClick={logoutUser}
                  className="ml-3 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors shadow-lg shadow-teal-600/20 hover: cursor-pointer"
                >
                  Logout
                </button>
              </>
            )}

            {!user && (
              <>
                <Link
                  to="/auth/login"
                  className="px-4 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white font-medium transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/auth/signup"
                  className="px-5 py-2 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition-colors shadow-lg shadow-teal-600/20"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-800 text-slate-300"
          >
            {open ? "✖️" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-800 bg-slate-900 px-4 pb-4 space-y-2">
          {user && (
            <>
              <Link
                onClick={() => setOpen(false)}
                to="/"
                className="block px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              >
                Home
              </Link>

              <Link
                onClick={() => setOpen(false)}
                to="/exams"
                className="block px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              >
                Exams
              </Link>
              <Link
                to="/about"
                className="px-4 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white font-medium transition-colors"
              >
                About
              </Link>

              {user.role === "admin" && (
                <Link
                  onClick={() => setOpen(false)}
                  to="/exams/create"
                  className="block px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
                >
                  Create Exam
                </Link>
              )}

              <div className="border-t border-slate-800 pt-3 flex flex-col items-center text-center">
                <div className="text-sm font-semibold text-white">
                  {user.name || user.email}
                </div>

                <div className="text-xs text-teal-400 capitalize mb-3">
                  {user.role}
                </div>

                <button
                  onClick={logoutUser}
                  className="w-full max-w-xs px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 hover:cursor-pointer"
                >
                  Logout
                </button>
              </div>
            </>
          )}

          {!user && (
            <>
              <Link
                onClick={() => setOpen(false)}
                to="/auth/login"
                className="block px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              >
                Login
              </Link>
              <Link
                onClick={() => setOpen(false)}
                to="/auth/signup"
                className="block px-3 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
