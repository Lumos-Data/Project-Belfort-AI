// src/api.js
import axios from "axios";

// Use VITE_API_URL from your .env file (e.g. http://localhost:8000)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
