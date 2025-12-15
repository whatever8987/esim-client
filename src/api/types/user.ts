// import { ESimOffer } from "./esim";

export interface UserProfile {
    email: string;
    first_name: string;
    last_name: string;
    email_verified: boolean;
    phone_verified: boolean;
    kyc_status: 'none' | 'pending' | 'verified'    // Personal Info
    date_of_birth?: string;
    address?: Record<string, string>;
    nationality?: string;
    passport_number?: string;
    phone_number?: string; // Mapped from user object or profile

    // Social/Referral
    referral_code?: string;
    total_referrals?: number;
    referred_by?: number; // User ID
    marketing_opt_in: boolean;
    language: string;
    timezone: string;
    notification_preferences: Record<string, boolean>;
    preferred_activation_method: 'qr_code' | 'manual' | 'app';
    upcoming_trips?: any[];
    frequent_countries?: any[];
}

export interface ESimTransaction {
    id: number;
    transaction_id: string;
    iccid: string;
    brand: string;
    country: string;
    data_gb: number;
    data_unlimited: boolean;
    data_speeds?: string;
    duration_days: number;
    created_at: string;
    fulfilled_at?: string;
    activation_code?: string;
    smdp_address?: string;
    qr_code_url?: string;
    status: string;
    amount_paid: string;
    currency: string;

    // Computed fields from UserActiveESimSerializer
    offer_details?: {
        offer_id: string;
        duration_days: number;
    };
    days_remaining?: number;
    data_remaining?: number;
}

export interface ESimUsage {
    plan_name: string;
    data_remaining: number;
    data_total: number;
    voice_remaining: number;
    voice_total: number;
    sms_remaining: number;
    sms_total: number;
    is_active: boolean;
    expires_at: string;
}

export interface UserESimDevice {
    id: number;
    device_name: string;
    device_type: 'smartphone' | 'tablet' | 'smartwatch' | 'laptop' | 'hotspot' | 'other';
    manufacturer: string;
    model: string;
    imei?: string;
    esim_capable: boolean;
    current_esim_iccid?: string;
    is_primary: boolean;
    last_activation?: string;
    activation_count: number;
    current_esim?: {
        iccid: string;
        country: string;
        brand: string;
        expires_in_days: number;
    };
    created_at: string;
    updated_at: string;
}

export interface UserESimUsageAlert {
    id: number;
    name: string;
    alert_type: 'data' | 'days' | 'expiration' | 'renewal';
    threshold: number;
    threshold_unit: 'gb' | 'percent' | 'days';
    apply_to_all: boolean;
    specific_iccid?: string;
    specific_country?: string;
    notify_via_email: boolean;
    notify_via_push: boolean;
    notify_via_sms: boolean;
    is_active: boolean;
    last_triggered?: string;
    created_at: string;
}

export interface UserNotification {
    id: number;
    notification_type: 'purchase' | 'activation' | 'usage_alert' | 'expiration' | 'promotion' | 'system' | 'security';
    title: string;
    message: string;
    data?: Record<string, any>;
    is_read: boolean;
    created_at: string;
}

export interface OrderItem {
    id: number;
    offer_details: any; // Using any for now, ideally PublicESimOffer
    quantity: number;
    price_at_purchase: number;
}

export interface Order {
    id: string; // UUID
    status: string;
    total_amount: number;
    currency: string;
    created_at: string;
    items: OrderItem[];
}

export interface LoyaltyPointsHistory {
    id: number;
    points: number;
    balance_after: number;
    reason: string;
    created_at: string;
}

export interface UserTravelPlan {
    id: number;
    destination_country: string;
    destination_city?: string;
    start_date: string;
    end_date: string;
    purpose: 'business' | 'leisure' | 'study' | 'family' | 'other';
    estimated_data_needed: number;
    needs_voice: boolean;
    needs_sms: boolean;
    preferred_brands: string[];
    status: 'planned' | 'active' | 'completed' | 'cancelled';
    trip_duration: number;
    recommended_offers?: {
        offer_id: string;
        name: string;
        data: string;
        duration: string;
        price: number;
    }[];
    created_at: string;
}

export interface UserDashboardData {
    email: string;
    first_name: string;
    last_name: string;
    phone_number?: string;
    account_balance: number;
    loyalty_points: number;
    total_esims_purchased: number;
    total_spent: number;
    active_esim_count: number;
    active_esims: ESimTransaction[]; // UserActiveESimSerializer
    next_expiration?: {
        date: string;
        days_remaining: number;
    };
    total_data_remaining: number;
    favorite_countries: string[];
    favorite_brands: string[];
}
