import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

// aplica token salvo (se houver)
const savedToken = localStorage.getItem("token");
if (savedToken)
  api.defaults.headers.common["Authorization"] = `Bearer ${savedToken}`;

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem("token", token);
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    localStorage.removeItem("token");
    delete api.defaults.headers.common["Authorization"];
  }
}

export function loginRequest(login, password) {
  return api.post("/users/login", { login, password });
}

export default api;
