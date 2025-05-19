import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import AuthProvider from "./state/AuthContext.jsx";
import keycloak from "./keycloak.jsx";
import "./styles/index.css";

const root = createRoot(document.getElementById("root"));

// Kick off a HARD login if not already authenticated
keycloak
  .init({ onLoad: "login-required", checkLoginIframe: false })
  .then((authenticated) => {
    if (!authenticated) {
      keycloak.login();
      return;
    }

    // ✅ Store token to localStorage for axios
    localStorage.setItem("accessToken", keycloak.token);
    localStorage.setItem("refreshToken", keycloak.refreshToken);

    // ✅ Auto-refresh token and update storage
    setInterval(() => {
      keycloak.updateToken(30).then((refreshed) => {
        if (refreshed) {
          localStorage.setItem("accessToken", keycloak.token);
          localStorage.setItem("refreshToken", keycloak.refreshToken);
        }
      });
    }, 10000); // Refresh every 10s

    // Mount React only **after** Keycloak is ready
    root.render(
      <StrictMode>
        <AuthProvider keycloak={keycloak}>
          <App />
        </AuthProvider>
      </StrictMode>
    );
  })
  .catch((err) => {
    console.error("Keycloak init failed:", err);
  });
