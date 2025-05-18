// src/api.js
import axios from "axios";

const bearer = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmcmVzaCI6dHJ1ZSwiaWF0IjoxNzQ3NTkzMjM0LCJqdGkiOiI2ZmQzMzUxZS1kNWNjLTRhNzctYjQ0Mi1lOTU5YWM2ODBjNTEiLCJ0eXBlIjoiYWNjZXNzIiwic3ViIjoiMSIsIm5iZiI6MTc0NzU5MzIzNCwiY3NyZiI6Ijk1MDA2NzQ3LTUyMTAtNDcwYy04YTVhLTVhZTU1NDRmMDNkNiIsImV4cCI6MTc0NzU5NjgzNH0.Lpy4kHm63Zppba_U6V-guQ9hldUEBHg4jcvjukEnoOc"

// Use VITE_API_URL from your .env file (e.g. http://localhost:8000)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // @MAYBE-REVERT! "http://127.0.0.1:5000"
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${bearer}` // @TODO for keycloak
  },
});

export default api;
