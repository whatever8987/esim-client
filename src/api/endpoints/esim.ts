import { apiClient } from "../client";
import { CountriesResponse, ESimOffer, OffersResponse } from "../types/esim";

export const esimApi = {
    getCountries: async () => {
        const response = await apiClient.get<CountriesResponse>("/esim/offers/countries/");
        return response.data;
    },

    getPopularCountries: async () => {
        // The backend endpoint specifically for popular countries
        const response = await apiClient.get<CountriesResponse>("/esim/offers/countries/popular/");
        return response.data;
    },

    getOffers: async (params?: {
        country?: string;
        featured?: boolean;
        popular?: boolean;
        data_min?: number;
        data_max?: number;
    }) => {
        const response = await apiClient.get<OffersResponse>("/esim/offers/", { params });
        return response.data;
    },

    getFeaturedOffers: async () => {
        const response = await apiClient.get<ESimOffer[]>("/esim/offers/featured/");
        return response.data;
    },
};
