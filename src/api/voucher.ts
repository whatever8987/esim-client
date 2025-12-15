import { apiClient } from './client';

export interface VoucherOffer {
    id: number;
    offer_id: string;
    brand: string;
    country: string;
    product_type: string;
    send_value: number;
    send_currency: string;
    send_currency_divisor: number;
    your_price: number;
    your_currency: string;
    price_type: string;
    regions: string[];
    sub_types: string[];
    notes: string;
    short_notes: string;
    required_fields: string[];
    enabled: boolean;
    featured: boolean;
    popular: boolean;
    delivery_types: string[];
    delivery_time: string;
    is_digital: boolean;
    display_send_value: string;
    display_your_price: string;
}

export interface VoucherTransaction {
    id: number;
    transaction_id: string;
    internal_transaction_id: string;
    brand: string;
    country: string;
    product_type: string;
    send_value: number;
    send_currency: string;
    amount_paid: number;
    currency: string;
    status: string;
    voucher_id?: string;
    epin?: string;
    redemption_url?: string;
    account_id?: string;
    confirmation_number?: string;
    instructions?: string;
    expires_at?: string;
    created_at: string;
    delivered_at?: string;
    display_send_value: string;
    display_amount_paid: string;
}

export const voucherApi = {
    // Get all voucher offers
    getOffers: async (params?: {
        country?: string;
        brand?: string;
        product_type?: string;
        featured?: boolean;
        popular?: boolean;
    }): Promise<VoucherOffer[]> => {
        const response = await apiClient.get('/vouchers/offers/', { params });
        return response.data;
    },

    // Get voucher categories
    getCategories: async (): Promise<{
        product_types: string[];
        countries: string[];
        brands: string[];
        delivery_types: string[];
    }> => {
        const response = await apiClient.get('/vouchers/offers/categories/');
        return response.data;
    },

    // Get popular brands
    getPopularBrands: async (): Promise<{ brands: any[] }> => {
        const response = await apiClient.get('/vouchers/offers/popular_brands/');
        return response.data;
    },

    // Get user's voucher transactions
    getMyTransactions: async (): Promise<VoucherTransaction[]> => {
        const response = await apiClient.get('/vouchers/my/transactions/');
        return response.data;
    },

    // Get voucher details (PIN, URL, etc.)
    getVoucherDetails: async (transactionId: number): Promise<{
        voucher_id?: string;
        epin?: string;
        redemption_url?: string;
        account_id?: string;
        instructions?: string;
        expires_at?: string;
        confirmation_number?: string;
    }> => {
        const response = await apiClient.get(`/vouchers/my/transactions/${transactionId}/details/`);
        return response.data;
    },

    // Purchase a voucher
    purchaseVoucher: async (data: {
        offer_id: number;
        transaction_id: string;
        customer_email: string;
        customer_name?: string;
        recipient_email?: string;
        recipient_name?: string;
        recipient_phone?: string;
        custom_fields?: Record<string, any>;
    }): Promise<{
        status: string;
        transaction_id: string;
        internal_transaction_id: string;
        message: string;
        estimated_time: number;
    }> => {
        const response = await apiClient.post('/vouchers/purchase/', data);
        return response.data;
    },
};
