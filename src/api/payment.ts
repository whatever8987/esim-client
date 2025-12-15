import { apiClient } from "./client";

export interface PaymentIntentResponse {
    client_secret: string;
    payment_intent_id: string;
    amount: number;
    currency: string;
    status: string;
}

export interface PaymentMethod {
    id: string;
    card: {
        brand: string;
        last4: string;
        exp_month: number;
        exp_year: number;
    };
    created: number;
}

export const paymentApi = {
    createPaymentIntent: async (orderId: string): Promise<PaymentIntentResponse> => {
        const response = await apiClient.post<PaymentIntentResponse>(`/payments/orders/${orderId}/create-payment-intent/`);
        return response.data;
    },

    confirmPayment: async (orderId: string, paymentMethodId: string): Promise<{ status: string }> => {
        const response = await apiClient.post<{ status: string }>(`/payments/orders/${orderId}/confirm-payment/`, {
            payment_method_id: paymentMethodId
        });
        return response.data;
    },

    getPaymentMethods: async (): Promise<PaymentMethod[]> => {
        const response = await apiClient.get<PaymentMethod[]>("/payments/payment-methods/");
        return response.data;
    },

    attachPaymentMethod: async (paymentMethodId: string): Promise<{ status: string; id: string }> => {
        const response = await apiClient.post("/payments/payment-methods/", {
            payment_method_id: paymentMethodId
        });
        return response.data;
    }
};
