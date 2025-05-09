// src/state/AuthContext.jsx
import { createContext, useContext, useEffect } from "react";
import { useKeycloak } from "@react-keycloak/web";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { keycloak, initialized } = useKeycloak();
  const loading = !initialized;
  const user = keycloak?.authenticated ? keycloak.tokenParsed : null;

  // wrap keycloak.login() and logout()
  const login = () => keycloak.login();
  const logout = () => keycloak.logout();

  useEffect(() => {
    console.log("isLoading:", loading);
    console.log("authState:", user);
  }, [loading, user]);

  return (
    <AuthContext.Provider
      value={{
        keycloak,
        user,
        loading,
        login,
        logout,
        error: null, // you can wire in keycloak.authError if you like
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};
