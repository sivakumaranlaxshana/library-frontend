import { createContext, useContext, useEffect, useState } from "react";
import {
  getMyProfile,
  loginUser,
} from "./api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    localStorage.getItem("access_token")
  );

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const userData = await getMyProfile(token);
        setUser(userData);
      } catch (error) {
        localStorage.removeItem("access_token");
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, [token]);

  async function login(username, password) {
    const data = await loginUser(username, password);

    localStorage.setItem("access_token", data.access_token);
    setToken(data.access_token);

    const userData = await getMyProfile(data.access_token);
    setUser(userData);

    return userData;
  }

  function logout() {
    localStorage.removeItem("access_token");
    setToken(null);
    setUser(null);
  }

  const value = {
    token,
    user,
    loading,
    login,
    logout,
    isLoggedIn: !!token,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}