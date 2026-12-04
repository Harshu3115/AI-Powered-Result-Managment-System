import axios from "axios";

// API BASE URL
const API_BASE_URL =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD
        ? "https://srms-backend-oregon.onrender.com/api"
        : "http://localhost:8080/api");

const api = axios.create({
    baseURL: API_BASE_URL,
});

// REQUEST INTERCEPTOR
api.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem("token");

        config.headers = config.headers || {};

        if (
            token &&
            token !== "null" &&
            token !== "undefined"
        ) {
            config.headers.Authorization = `Bearer ${token}`;
        } else {
            delete config.headers.Authorization;
        }

        if (config.data instanceof FormData) {
            delete config.headers["Content-Type"];
        } else {
            config.headers["Content-Type"] = "application/json";
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            sessionStorage.removeItem("token");
            sessionStorage.removeItem("user");
            sessionStorage.removeItem("role");

            window.location.href = "/login";
        }

        return Promise.reject(error);
    }
);

export default api;
