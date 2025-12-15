import { apiClient } from "./client";
import {
    LoginCredentials,
    RegisterCredentials,
    AuthResponse,
    User
} from "./types/auth"; // We will create types next

export const authApi = {
    login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
        // Backend key is 'email' based on USERNAME_FIELD
        const response = await apiClient.post<AuthResponse>("/auth/login/", credentials);
        return response.data;
    },

    register: async (credentials: RegisterCredentials): Promise<User> => {
        const response = await apiClient.post<User>("/auth/register/", credentials);
        return response.data;
    },

    refreshToken: async (refresh: string): Promise<{ access: string }> => {
        const response = await apiClient.post<{ access: string }>("/auth/refresh/", { refresh });
        return response.data;
    },

    getProfile: async (): Promise<User> => {
        const response = await apiClient.get<User>("/auth/me/");
        return response.data;
    }
};
