import Keycloak from "keycloak-js";

// Setup Keycloak instance as needed
const keycloak = new Keycloak({
  url: "http://localhost:8080",
  realm: "belfort-agent",
  clientId: "frontend",
});

window.keycloak = keycloak;

export default keycloak;
