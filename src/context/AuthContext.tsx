import React, { createContext, useContext, useState, useEffect } from "react";
import { authApi } from "@/api/auth";
import { apiClient } from "@/api/client";
import { User, LoginCredentials, RegisterCredentials } from "@/api/types/auth";

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
    login: (credentials: LoginCredentials) => Promise<void>;
    register: (credentials: RegisterCredentials) => Promise<void>;
    logout: () => void;
    error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Initialize auth state from local storage
    useEffect(() => {
        const initAuth = async () => {
            const token = localStorage.getItem("accessToken");
            if (token) {
                // Set default header
                apiClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
                try {
                    const userData = await authApi.getProfile();
                    setUser(userData);
                } catch (err) {
                    console.error("Failed to fetch profile", err);
                    // If failed, maybe token expired. Clear it.
                    logout();
                }
            }
            setLoading(false);
        };
        initAuth();
    }, []);

    const login = async (credentials: LoginCredentials) => {
        setLoading(true);
        setError(null);
        try {
            const { access, refresh } = await authApi.login(credentials);

            // Store tokens
            localStorage.setItem("accessToken", access);
            localStorage.setItem("refreshToken", refresh);

            // Set API Header
            apiClient.defaults.headers.common["Authorization"] = `Bearer ${access}`;

            // Fetch User Profile
            const userData = await authApi.getProfile();
            setUser(userData);
        } catch (err: any) {
            console.error("Login failed", err);
            setError(err.response?.data?.detail || "Login failed. Please check your credentials.");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const register = async (credentials: RegisterCredentials) => {
        setLoading(true);
        setError(null);
        try {
            await authApi.register(credentials);
            // After register, we can automatically login or ask user to login.
            // For better UX, let's login automatically.
            await login({ email: credentials.email, password: credentials.password });
        } catch (err: any) {
            console.error("Register failed", err);
            // Extract error messages from object if needed
            const msg = err.response?.data ? JSON.stringify(err.response.data) : "Registration failed.";
            setError(msg);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        delete apiClient.defaults.headers.common["Authorization"];
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading, login, register, logout, error }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
