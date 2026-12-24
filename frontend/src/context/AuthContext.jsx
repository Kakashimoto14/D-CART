import React, { createContext, startTransition, useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../api/authApi";

export const AuthContext = createContext(null);

const TOKEN_KEY = "dcart_token";

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem(TOKEN_KEY));
  const [isReady, setIsReady] = useState(false);

  const logout = useCallback(({ redirect = true } = {}) => {
    localStorage.removeItem(TOKEN_KEY);
    window.sessionStorage.removeItem("dcart_latest_order_id");
    setToken(null);
    setUser(null);
    window.dispatchEvent(new CustomEvent("dcart:logout"));
    authApi.logout().catch(() => {});

    if (redirect) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const response = await authApi.session();

        if (!response?.authenticated) {
          localStorage.removeItem(TOKEN_KEY);
          startTransition(() => {
            setToken(null);
            setUser(null);
          });
          return;
        }

        if (response?.token) {
          localStorage.setItem(TOKEN_KEY, response.token);
          setToken(response.token);
        }

        startTransition(() => {
          setUser(response.user);
        });
      } catch (error) {
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
        setUser(null);
      } finally {
        setIsReady(true);
      }
    };

    restoreSession();
  }, []);

  // Auto-logout when the Axios interceptor detects a 401
  useEffect(() => {
    // No redirect here: protected pages send the visitor to sign-in themselves,
    // and the storefront stays open to guests.
    const handleUnauthorized = () => {
      logout({ redirect: false });
    };

    window.addEventListener("dcart:unauthorized", handleUnauthorized);
    return () => window.removeEventListener("dcart:unauthorized", handleUnauthorized);
  }, [logout]);

  const login = ({ token: nextToken, user: nextUser }) => {
    localStorage.setItem(TOKEN_KEY, nextToken);
    setToken(nextToken);
    setUser(nextUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isReady,
        isAuthenticated: Boolean(user && token),
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
