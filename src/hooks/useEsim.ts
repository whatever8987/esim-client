import { useState, useCallback } from "react";
import { esimApi } from "../api/endpoints/esim";
import { Country, ESimOffer } from "../api/types/esim";

export const useEsim = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchCountries = useCallback(async (): Promise<Country[]> => {
        setLoading(true);
        setError(null);
        try {
            const data = await esimApi.getCountries();
            // Deduplicate by ISO
            const uniqueCountries = data.results.filter((country, index, self) =>
                index === self.findIndex((c) => c.iso === country.iso)
            );
            return uniqueCountries;
        } catch (err) {
            setError("Failed to fetch countries");
            console.error(err);
            return [];
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchPopularCountries = useCallback(async (): Promise<Country[]> => {
        setLoading(true);
        try {
            const data = await esimApi.getPopularCountries();
            // Deduplicate by ISO
            const uniqueCountries = data.results.filter((country, index, self) =>
                index === self.findIndex((c) => c.iso === country.iso)
            );
            return uniqueCountries;
        } catch (err) {
            console.error(err);
            return [];
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchOffers = useCallback(async (params?: Parameters<typeof esimApi.getOffers>[0]): Promise<ESimOffer[]> => {
        setLoading(true);
        try {
            const data = await esimApi.getOffers(params);
            // Deduplicate offers by offer_id
            const uniqueOffers = data.results.filter((offer, index, self) =>
                index === self.findIndex((o) => o.offer_id === offer.offer_id)
            );
            return uniqueOffers;
        } catch (err) {
            console.error(err);
            return [];
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        loading,
        error,
        fetchCountries,
        fetchPopularCountries,
        fetchOffers,
    };
};
