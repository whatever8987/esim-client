export interface User {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    phone_number?: string;
    account_balance?: number;
    loyalty_points?: number;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterCredentials {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
}

export interface AuthResponse {
    refresh: string;
    access: string;
    user?: User; // Sometimes custom serializers return user object too, otherwise we fetch it
}
