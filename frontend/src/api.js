// src/api.js
import axios from "axios";
import keycloak from "./keycloak";

const api = axios.create({
  baseURL: "/api", // will be proxied to http://backend:8000/
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(async (config) => {
  if (keycloak.token) {
    try {
      await keycloak.updateToken(30);
      config.headers.Authorization = `Bearer ${keycloak.token}`;
    } catch {
      keycloak.login();
    }
  }
  return config;
});

export default api;
