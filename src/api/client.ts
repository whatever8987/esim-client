import axios from "axios";

// Default to localhost:8000 if not specified
const API_BASE_URL = import.meta.env.VITE_API_ABSE_URL || "http://localhost:8000/api/v1";

export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Optional: Add interceptors for response handling if needed
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error("API Error:", error.response || error.message);
        return Promise.reject(error);
    }
);
