// src/api.js
import axios from "axios";
import keycloak from "./keycloak";

const api = axios.create({
  baseURL: "/api", // will be proxied by NGINX to http://backend:8000/
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach Keycloak token on each request
api.interceptors.request.use(
  async (config) => {
    if (keycloak.token) {
      try {
        // Refresh token if it's close to expiring (within 30s)
        await keycloak.updateToken(30);
        config.headers.Authorization = `Bearer ${keycloak.token}`;
        console.log("🔐 Setting token:", config.headers.Authorization); // ✅ add this
      } catch (error) {
        console.warn("Token refresh failed, redirecting to login...");
        keycloak.login(); // Force re-login if token refresh fails
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
