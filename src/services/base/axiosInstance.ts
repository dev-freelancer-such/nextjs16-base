import { AuthService } from "@/models/common.model";
import constants from "@/settings/constants";
import webStorageClient from "@/utils/webStorageClient";
import axios from "axios";

let authService: AuthService | null = null;
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: Error) => void;
}> = [];

const processQueue = (error: Error | null, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else if (token !== null) {
      prom.resolve(token);
    }
  });

  isRefreshing = false;
  failedQueue = [];
};

export const registerAuthService = (service: AuthService) => {
  authService = service;
};

const axiosInstance = axios.create({
  baseURL: constants.API_SERVER,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 300000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(constants?.ACCESS_TOKEN);
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error;
    const originalRequest = config;

    // Handle service unavailable
    if (response?.status === 503) {
      document.documentElement.classList.remove("dark");
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("token_expires_at");
      localStorage.setItem("theme", "light");
      webStorageClient.removeAll();

      const currentPath = window.location.pathname + window.location.search;
      if (currentPath !== "/auth" && currentPath !== "/callback") {
        sessionStorage.setItem("intendedPath", currentPath);
      }

      window.location.href = "/auth";
      return Promise.reject(error);
    }

    // Handle unauthorized - try to refresh token
    if (response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers["Authorization"] = `Bearer ${token}`;
            return axiosInstance(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        if (!authService) {
          throw new Error("Auth service not initialized");
        }

        const response = await authService.refreshToken();
        const newToken = response?.access_token || authService.getAccessToken();

        if (newToken) {
          axiosInstance.defaults.headers.common["Authorization"] =
            `Bearer ${newToken}`;
          originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
          processQueue(null, newToken);
          return axiosInstance(originalRequest);
        }

        throw new Error("No token received after refresh");
      } catch (refreshError) {
        processQueue(refreshError as Error, null);
        webStorageClient.removeAll();

        const currentPath = window.location.pathname + window.location.search;
        if (currentPath !== "/auth" && currentPath !== "/callback") {
          sessionStorage.setItem("intendedPath", currentPath);
        }

        window.location.href = "/auth";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
