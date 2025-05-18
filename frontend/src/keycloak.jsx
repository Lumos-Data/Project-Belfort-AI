import Keycloak from "keycloak-js";

// Setup Keycloak instance as needed
const keycloak = new Keycloak({
  url: import.meta.env.VITE_KEYCLOAK_URL || window.location.origin.replace(/:\d+$/, ":8080"),
  realm: "belfort-agent",
  clientId: "frontend",
});

export default keycloak;
