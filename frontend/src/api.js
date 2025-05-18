// src/api.js
import axios from "axios";

const bearer = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmcmVzaCI6dHJ1ZSwiaWF0IjoxNzQ3NTY2MTM2LCJqdGkiOiI2OWU1OTlkYS1hYzg0LTRhZWQtODY3Mi0wZmVkOGM3MmI0NDYiLCJ0eXBlIjoiYWNjZXNzIiwic3ViIjoiMSIsIm5iZiI6MTc0NzU2NjEzNiwiY3NyZiI6IjEwOGNjYWU4LTI1ZGUtNGY1ZC04MzJlLWJlODJhNDNhYzI3MCIsImV4cCI6MTc0NzU2OTczNn0.xKjv5OY9vqI0AOazNK8z6QNiSsi1boC-KvV2hUywHg4";

// Use VITE_API_URL from your .env file (e.g. http://localhost:8000)
const api = axios.create({
  baseURL: "http://127.0.0.1:5000",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${bearer}`
  },
});

export default api;
