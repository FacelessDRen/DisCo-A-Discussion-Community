
import axios from "axios";

// Use VITE_API_URL from .env
const API_URL = import.meta.env.VITE_API_URL;
console.log("API URL:", API_URL);
const api = axios.create({
  baseURL: API_URL,
  // headers: {
  //   "Content-Type": "application/json",
  // },
});

// Automatically attach token if exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
     if (token && !config.url.includes("/auth/login") && !config.url.includes("/auth/register")) {
    config.headers.Authorization = `Bearer ${token}`
  }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);



export default api;
