import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";
import { CountryHero } from "@/pages/CountryEsim/components/CountryHero";
import { PlansSection } from "@/pages/CountryEsim/components/PlansSection";
import { InfoSection } from "@/pages/CountryEsim/components/InfoSection";
import { FAQSection } from "@/pages/CountryEsim/components/FAQSection";
import { useEsim } from "@/hooks/useEsim";
import { Country, ESimOffer } from "@/api/types/esim";

export const CountryEsimPage = () => {
    const { countryName: urlSlug } = useParams<{ countryName: string }>(); // slug like 'malaysia-esim'
    const navigate = useNavigate();

    const { fetchCountries, fetchOffers, loading } = useEsim();
    const [country, setCountry] = useState<Country | null>(null);
    const [offers, setOffers] = useState<ESimOffer[]>([]);
    const [initLoading, setInitLoading] = useState(true);

    useEffect(() => {
        const initPage = async () => {
            if (!urlSlug) return;

            // 1. Parse slug to get country Name (e.g. 'malaysia-esim' -> 'Malaysia')
            // Remove '-esim' suffix and replace hyphens with spaces
            const rawName = urlSlug.replace(/-esim$/, "").replace(/-/g, " ");

            try {
                // 2. Fetch all countries to find the ISO code and Flag
                // Ideally backend should provide a generic search endpoint or we have a context,
                // but fetching list (which is cached/deduped usually) is fine for now.
                const countries = await fetchCountries();

                // Find match (case insensitive)
                const foundCountry = countries.find(
                    (c) => c.name.toLowerCase() === rawName.toLowerCase()
                );

                if (foundCountry) {
                    setCountry(foundCountry);

                    // 3. Fetch Offers for this country
                    const countryOffers = await fetchOffers({ country: foundCountry.iso });
                    setOffers(countryOffers);
                } else {
                    console.warn(`Country not found for slug: ${urlSlug} (parsed: ${rawName})`);
                }
            } catch (err) {
                console.error("Failed to load country data", err);
            } finally {
                setInitLoading(false);
            }
        };

        initPage();
    }, [urlSlug, fetchCountries, fetchOffers]);

    if (initLoading || loading && !country) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-slate-50">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-brand-600 border-t-transparent"></div>
            </div>
        )
    }

    if (!country) {
        return (
            <div className="relative text-slate-900 text-base font-medium font-montserrat min-h-screen flex flex-col">
                <Header />
                <main className="flex-grow flex flex-col items-center justify-center py-20">
                    <h1 className="text-3xl font-bold mb-4">Country Not Found</h1>
                    <p className="text-slate-600 mb-8">
                        We couldn't find the destination you're looking for.
                    </p>
                    <button onClick={() => navigate('/all-esim')} className="px-6 py-3 bg-brand-600 text-white rounded-full">
                        View All Destinations
                    </button>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="relative text-slate-900 bg-white text-base font-medium font-montserrat min-h-screen flex flex-col">
            {/* Dark Header Part */}
            <div className="bg-brand-950">
                <Header />
                <div className="pt-24 pb-12 md:pt-32 md:pb-16">
                    <CountryHero countryName={country.name} flag={country.flag} />
                </div>
            </div>

            <main className="flex-grow pb-[60px] px-2 md:pb-[100px] md:px-3">
                {/* Removed CountryHero from here, it's now in the header wrapper */}
                <PlansSection offers={offers} countryName={country.name} />
                <InfoSection countryName={country.name} />
                <FAQSection countryName={country.name} />
            </main>
            <Footer />
        </div>
    );
};
