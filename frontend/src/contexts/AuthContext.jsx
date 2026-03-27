import { createContext, useContext, useEffect, useState } from "react";
import { getUser } from "../services/api.service.js";
import Loader from "../components/Loader.jsx";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getUser();
        setUser(data?.data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {loading ? <Loader /> : children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
