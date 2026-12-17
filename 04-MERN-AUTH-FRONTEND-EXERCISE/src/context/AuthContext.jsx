
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getCurrentUser,
  loginUser,
  logoutUser,
} from "../api/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const [sessionExpired, setSessionExpired] = useState(false);

  const refreshUser = async () => {
    try {
      const response = await getCurrentUser();
      const currentUser = response.user || response.data || response;

      setUser(currentUser);
      setStatus("authenticated");
      setSessionExpired(false);

      return currentUser;
    } catch (error) {
      if (error.response?.status === 401) {
        setUser(null);
        setStatus("guest");
        return null;
      }

      throw error;
    }
  };

  const login = async (credentials) => {
    const response = await loginUser(credentials);
    const loggedInUser = response.user || response.data || response;

    setUser(loggedInUser);
    setStatus("authenticated");
    setSessionExpired(false);

    return loggedInUser;
  };

  const logout = async () => {
    try {
      await logoutUser();
    } finally {
      setUser(null);
      setStatus("guest");
      setSessionExpired(false);
    }
  };

  useEffect(() => {
    refreshUser().catch(() => {
      setUser(null);
      setStatus("guest");
    });

    const handleUnauthorized = () => {
      setUser(null);
      setStatus("guest");
      setSessionExpired(true);
    };

    window.addEventListener("auth-unauthorized", handleUnauthorized);

    return () => {
      window.removeEventListener(
        "auth-unauthorized",
        handleUnauthorized
      );
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        status,
        sessionExpired,
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}

