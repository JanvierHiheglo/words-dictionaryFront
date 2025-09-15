import axios from "axios"

export const http = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
})

// Ajouter automatiquement le token JWT à chaque requête
http.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken")
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${JSON.parse(token)}`
  }
  return config
})
