import axios from "axios";
import { router } from "expo-router";
import { useAuthStore } from "@/features/auth/store/useAuthStore";

// IMPORTANT: For mobile devices, use your computer's local IP address (e.g., 192.168.x.x)
// For Android Emulator, you can also use 10.0.2.2
export const URL = "http://192.168.80.225:5000"; // CHANGE THIS to your Local IP
export const API_BASE = `${URL}/api`;

export const API = axios.create({
  baseURL: API_BASE,
});

// ── Request: attach auth token ────────────────────────────────────────────────
API.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response: 401 redirect commented out for demo build ──────────────────────
// API.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       useAuthStore.getState().logout();
//       router.replace("/(auth)/login-screen");
//     }
//     return Promise.reject(error);
//   }
// );

export const IMAGE_URL = URL;
export const WEB_REGISTER_URL = `${URL}/auth/register`;
