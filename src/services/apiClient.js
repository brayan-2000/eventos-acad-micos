import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");
const apiBaseUrl = configuredApiUrl
  ? `${configuredApiUrl}${configuredApiUrl.endsWith("/api") ? "" : "/api"}`
  : "/api";

const apiClient = axios.create({
  baseURL: apiBaseUrl,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

export default apiClient;
