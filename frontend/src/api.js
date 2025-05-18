// src/api.js
import axios from "axios";
import keycloak from "./keycloak"; // adjust path if needed

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // e.g. http://localhost:8000
  headers: {
    "Content-Type": "application/json",
  },
});

// Before every request, ensure we have a fresh token
API.interceptors.request.use(
  async (config) => {
    if (keycloak.token) {
      // If the token will expire in <30s, refresh it
      const minValidity = 30;
      try {
        await keycloak.updateToken(minValidity);
      } catch (err) {
        // if update fails, force a login
        keycloak.login();
      }
      config.headers.Authorization = `Bearer ${keycloak.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
