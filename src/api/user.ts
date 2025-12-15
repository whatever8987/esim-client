import { apiClient } from "./client";
import {
    UserDashboardData,
    UserESimDevice,
    // UserESimUsageAlert,
    UserProfile,
    ESimTransaction,
    LoyaltyPointsHistory,
    Order,
    UserNotification,
    UserTravelPlan,
    ESimUsage
} from "./types/user";

export const userApi = {
    // Dashboard
    getDashboard: async (): Promise<UserDashboardData> => {
        const response = await apiClient.get<UserDashboardData>("/auth/dashboard/");
        return response.data;
    },

    // Devices
    getDevices: async (): Promise<UserESimDevice[]> => {
        const response = await apiClient.get<UserESimDevice[]>("/auth/devices/");
        return response.data;
    },
    addDevice: async (data: Partial<UserESimDevice>): Promise<UserESimDevice> => {
        const response = await apiClient.post<UserESimDevice>("/auth/devices/", data);
        return response.data;
    },
    updateDevice: async (id: number, data: Partial<UserESimDevice>): Promise<UserESimDevice> => {
        const response = await apiClient.put<UserESimDevice>(`/auth/devices/${id}/`, data);
        return response.data;
    },
    deleteDevice: async (id: number): Promise<void> => {
        await apiClient.delete(`/auth/devices/${id}/`);
    },

    // My eSIMs
    getMyESims: async (): Promise<ESimTransaction[]> => {
        const response = await apiClient.get<any>("/auth/my-esims/");
        if (Array.isArray(response.data)) {
            return response.data;
        }
        return response.data.results || [];
    },
    getESimDetails: async (id: number): Promise<ESimTransaction> => {
        const response = await apiClient.get<ESimTransaction>(`/auth/my-esims/${id}/`);
        return response.data;
    },
    installESim: async (id: number): Promise<{ status: string; activation_code: string; smdp_address: string; qr_code_url: string }> => {
        const response = await apiClient.post(`/auth/my-esims/${id}/install/`);
        return response.data;
    },
    getESimQRCode: async (id: number): Promise<{ qr_code_url: string }> => {
        const response = await apiClient.get(`/auth/my-esims/${id}/qrcode/`);
        return response.data;
    },
    refreshESim: async (id: number): Promise<{ status: string; current_status: string }> => {
        const response = await apiClient.post(`/auth/my-esims/${id}/refresh/`);
        return response.data;
    },
    getESimUsage: async (id: number): Promise<{ usage: ESimUsage[] }> => {
        const response = await apiClient.get(`/auth/my-esims/${id}/usage/`);
        return response.data;
    },

    // Loyalty
    getLoyaltyHistory: async (): Promise<LoyaltyPointsHistory[]> => {
        const response = await apiClient.get<any>("/auth/loyalty-history/");
        if (Array.isArray(response.data)) {
            return response.data;
        }
        return response.data.results || [];
    },

    // Orders
    getOrders: async (): Promise<Order[]> => {
        const response = await apiClient.get<any>("/orders/");
        return response.data.results || response.data; // Handle pagination if present
    },
    createOrder: async (data: { items: { plan_id: number; quantity: number }[] }): Promise<Order> => {
        const response = await apiClient.post<Order>("/orders/create/", data);
        return response.data;
    },

    // Profile (Me)
    getProfile: async (): Promise<UserProfile> => {
        const response = await apiClient.get<UserProfile>("/auth/me/");
        return response.data;
    },
    updateProfile: async (data: Partial<UserProfile>): Promise<UserProfile> => {
        const response = await apiClient.patch<UserProfile>("/auth/me/", data); // PATCH for partial
        return response.data;
    },
    changePassword: async (data: { old_password: string; new_password: string }): Promise<{ message: string }> => {
        const response = await apiClient.post('/auth/password/change/', data);
        return response.data;
    },

    // Notifications
    getNotifications: async (): Promise<UserNotification[]> => {
        const response = await apiClient.get<any>("/auth/notifications/");
        if (Array.isArray(response.data)) {
            return response.data;
        }
        return response.data.results || [];
    },
    markNotificationRead: async (id: number): Promise<{ status: string }> => {
        const response = await apiClient.post(`/auth/notifications/${id}/mark_read/`);
        return response.data;
    },
    markAllNotificationsRead: async (): Promise<{ status: string }> => {
        const response = await apiClient.post("/auth/notifications/mark_all_read/");
        return response.data;
    },

    // Travel Plans
    getTravelPlans: async (): Promise<UserTravelPlan[]> => {
        const response = await apiClient.get<any>("/auth/travel-plans/");
        if (Array.isArray(response.data)) {
            return response.data;
        }
        return response.data.results || [];
    },
    addTravelPlan: async (data: Partial<UserTravelPlan>): Promise<UserTravelPlan> => {
        const response = await apiClient.post<UserTravelPlan>("/auth/travel-plans/", data);
        return response.data;
    },
    updateTravelPlan: async (id: number, data: Partial<UserTravelPlan>): Promise<UserTravelPlan> => {
        const response = await apiClient.patch<UserTravelPlan>(`/auth/travel-plans/${id}/`, data);
        return response.data;
    },
    deleteTravelPlan: async (id: number): Promise<void> => {
        await apiClient.delete(`/auth/travel-plans/${id}/`);
    }
};
