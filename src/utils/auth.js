import axios from "axios";
import { useUser } from "@clerk/clerk-react";

// API base URL - adjust this to match your Laravel backend URL
const API_BASE_URL = "http://localhost:8000/api";

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest", // This helps Laravel identify AJAX requests
  },
  withCredentials: true, // This is important for CSRF token handling
});

// Function to get CSRF token from Laravel
const getCsrfToken = async () => {
  try {
    await axios.get("http://localhost:8000/sanctum/csrf-cookie", {
      withCredentials: true,
    });
  } catch (error) {
    console.error("Error getting CSRF token:", error);
  }
};

// Add request interceptor to include auth token
api.interceptors.request.use(
  async (config) => {
    // Add auth token if available
    const authToken = localStorage.getItem("auth_token");
    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token expired or invalid, clear auth data
      logout();
    }
    return Promise.reject(error);
  }
);

// Hybrid authentication functions
export const login = async (credentials) => {
  try {
    // Get CSRF token first
    await getCsrfToken();

    const response = await api.post("/login", credentials);
    if (response.data.success) {
      localStorage.setItem("auth_token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      localStorage.setItem("auth_type", "laravel");
      return response.data;
    }
  } catch (error) {
    throw error;
  }
};

export const register = async (userData) => {
  try {
    // Get CSRF token first
    await getCsrfToken();

    const response = await api.post("/register", userData);
    if (response.data.success) {
      localStorage.setItem("auth_token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      localStorage.setItem("auth_type", "laravel");
      return response.data;
    }
  } catch (error) {
    throw error;
  }
};

export const logout = async () => {
  try {
    const authType = localStorage.getItem("auth_type");

    // Call logout endpoint if user is authenticated with Laravel
    if (authType === "laravel") {
      const token = localStorage.getItem("auth_token");
      if (token) {
        await api.post("/logout");
      }
    }
  } catch (error) {
    console.error("Logout error:", error);
  } finally {
    // Clear local storage regardless of API call success
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user");
    localStorage.removeItem("auth_type");
  }
};

export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("auth_token");
};

export const getUserProfile = async () => {
  try {
    const response = await api.get("/user/profile");
    if (response.data.success) {
      localStorage.setItem("user", JSON.stringify(response.data.user));
      return response.data.user;
    }
  } catch (error) {
    throw error;
  }
};

// Clerk integration functions
export const handleClerkSignIn = (clerkUser) => {
  // Store Clerk user data
  const userData = {
    id: clerkUser.id,
    first_name:
      clerkUser.firstName || clerkUser.fullName?.split(" ")[0] || "User",
    last_name:
      clerkUser.lastName ||
      clerkUser.fullName?.split(" ").slice(1).join(" ") ||
      "",
    email: clerkUser.primaryEmailAddress?.emailAddress || "",
    phone: clerkUser.phoneNumbers?.[0]?.phoneNumber || "",
  };

  localStorage.setItem("user", JSON.stringify(userData));
  localStorage.setItem("auth_type", "clerk");
  localStorage.setItem("clerk_user_id", clerkUser.id);
};

export const handleClerkSignOut = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("auth_type");
  localStorage.removeItem("clerk_user_id");
};

// Export the api instance for other components to use
export { api };
export default api;
