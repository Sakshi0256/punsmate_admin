import axios from "axios";

const api = axios.create({
  baseURL: "https://pubsmate-backend.vercel.app/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor to automatically attach the token to every request
api.interceptors.request.use(
  (config) => {
    // Grab the token from localStorage
    const token = localStorage.getItem("token");
    
    // If a token exists, add it to the Authorization header
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Optional but recommended: Handle 401 errors globally (e.g., expired token)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.error("Token invalid or expired. Please log in again.");
      // You can add logic here to clear localStorage and redirect to login if needed
      // localStorage.removeItem("token");
      // window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export default api;