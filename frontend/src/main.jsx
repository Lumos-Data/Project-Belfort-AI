import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import App from "./App.jsx";
import keycloak from "./keycloak.jsx";
import { ReactKeycloakProvider } from "@react-keycloak/web";
import { AuthProvider } from "./state/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <ReactKeycloakProvider authClient={keycloak}>
    <AuthProvider>
      <StrictMode>
        <App />
      </StrictMode>
    </AuthProvider>
  </ReactKeycloakProvider>
);
