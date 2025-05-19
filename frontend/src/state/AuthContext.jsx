// src/state/AuthContext.jsx without keycloac web
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

const AuthContext = createContext(null);

export default function AuthProvider({ children, keycloak }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Grab user info once Keycloak is authenticated
  useEffect(() => {
    if (keycloak.authenticated) {
      setUser(keycloak.tokenParsed); // anything you need from the token
    }
    setLoading(false);
  }, [keycloak]);

  // Helpers the UI can call
  const login = useCallback(() => keycloak.login(), [keycloak]);
  const logout = useCallback(
    () => keycloak.logout({ redirectUri: `${window.location.origin}/login` }),
    [keycloak]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        token: keycloak.token,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside <AuthProvider>");
  return ctx;
};
