// src/api.js
import axios from "axios";

const bearer = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmcmVzaCI6dHJ1ZSwiaWF0IjoxNzQ3NTg5NTMyLCJqdGkiOiJlODY0MTk2NS1hOGNhLTRjMWUtYjUyNi00MGY1MDBmZGVjZmQiLCJ0eXBlIjoiYWNjZXNzIiwic3ViIjoiMSIsIm5iZiI6MTc0NzU4OTUzMiwiY3NyZiI6IjM2NjcwZTFiLTA5NzgtNGYwNi04MWFkLTgzYjI2ZDQ3ODI4MSIsImV4cCI6MTc0NzU5MzEzMn0.70vNXuCnwt-PUQ3snUrQFmWRCHCmc5gRufqFJvk3w3s";

// Use VITE_API_URL from your .env file (e.g. http://localhost:8000)
const api = axios.create({
  baseURL: "http://127.0.0.1:5000",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${bearer}`
  },
});

export default api;
