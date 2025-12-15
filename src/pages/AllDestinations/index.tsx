import { useEffect, useState } from "react";
import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";
import { DestinationGrid } from "@/sections/DestinationSection/components/DestinationGrid";
import { useEsim } from "@/hooks/useEsim";
import { Country } from "@/api/types/esim";

export const AllDestinationsPage = () => {
    const { fetchCountries, loading } = useEsim();
    const [countries, setCountries] = useState<Country[]>([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const loadCountries = async () => {
            const data = await fetchCountries();
            setCountries(data);
        };
        loadCountries();
    }, [fetchCountries]);

    const filteredCountries = countries.filter((country) =>
        country.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="relative text-slate-900 bg-white text-base font-medium font-montserrat min-h-screen flex flex-col">
            {/* Dark Header Part */}
            <div className="bg-brand-950">
                <Header />
                <div className="max-w-[1204px] mx-auto px-4 pt-32 pb-16 md:px-8 md:pt-40 md:pb-24 text-center">
                    <h1 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                        All eSIM Destinations
                    </h1>
                    <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
                        Explore our global coverage in over 190+ countries and regions. Stay connected wherever you go with Universal eSIM.
                    </p>

                    <div className="max-w-xl mx-auto relative">
                        <input
                            type="text"
                            placeholder="Search for a country..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-6 py-4 rounded-full border border-transparent shadow-lg focus:outline-none focus:border-brand-300 focus:ring-2 focus:ring-brand-300 transition-all text-lg placeholder-slate-400 text-slate-900"
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            <main className="flex-grow pb-[60px] px-2 md:pb-[100px] md:px-3 -mt-8 relative z-10">
                <div className="max-w-[1204px] mx-auto px-4 md:px-8">
                    <div className="bg-white rounded-[32px] p-8 shadow-xl border border-slate-100 min-h-[400px]">
                        {loading ? (
                            <div className="flex justify-center py-20">
                                <div className="animate-spin rounded-full h-12 w-12 border-4 border-brand-600 border-t-transparent"></div>
                            </div>
                        ) : (
                            <>
                                {filteredCountries.length > 0 ? (
                                    <DestinationGrid countries={filteredCountries} />
                                ) : (
                                    <div className="text-center py-20 text-slate-500">
                                        <p className="text-xl">No countries found matching "{searchTerm}"</p>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};
