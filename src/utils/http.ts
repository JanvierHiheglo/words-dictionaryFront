import axios from "axios"

// ⚠️ change l'URL par celle de ton API Django
const BASE_URL = "http://localhost:8000/api"

export const http = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

// Ajouter le token JWT automatiquement si connecté
http.interceptors.request.use(config => {
  const token = localStorage.getItem("accessToken")
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${JSON.parse(token)}`,
    }
  }
  return config
})
