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
      // Shouldn’t happen because login-required forces auth,
      // but belt-and-braces:
      keycloak.login();
      return;
    }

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
