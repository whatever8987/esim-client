export interface Country {
    iso: string;
    name: string;
    flag: string;
}

export interface ESimOffer {
    id: number;
    offer_id: string;
    brand: string;
    country: string;
    data_gb: number;
    has_unlimited_data: boolean;
    data_display: string;
    data_speeds: string[];
    voice_minutes: number;
    has_unlimited_voice: boolean;
    sms_number: number;
    has_unlimited_sms: boolean;
    duration_days: number;
    duration_display: string;
    display_price: string;
    your_price: string;
    your_currency: string;
    product_type: string;
    regions: string[];
    short_notes?: string;
    featured: boolean;
    popular: boolean;
}

export interface OffersResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: ESimOffer[];
}

export interface CountriesResponse {
    results: Country[];
}
