// src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5001", // Flask server
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
