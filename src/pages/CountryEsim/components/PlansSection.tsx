import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { PlanCard } from "./PlanCard";
import { ESimOffer } from "@/api/types/esim";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export type PlansSectionProps = {
    offers: ESimOffer[];
    countryName: string;
};

export const PlansSection = ({ offers, countryName }: PlansSectionProps) => {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { isAuthenticated } = useAuth();
    const [selectedDuration, setSelectedDuration] = useState<number | 'all'>('all');

    // 1. Get unique durations for tabs, sorted by days
    const durations = useMemo(() => {
        const unique = Array.from(new Set(offers.map(o => o.duration_days)));
        return unique.sort((a, b) => a - b);
    }, [offers]);

    // 2. Filter and Sort offers
    const filteredOffers = useMemo(() => {
        let filtered = offers;
        if (selectedDuration !== 'all') {
            filtered = offers.filter(o => o.duration_days === selectedDuration);
        }
        // Sort by price ascending
        return filtered.sort((a, b) => Number(a.your_price) - Number(b.your_price));
    }, [offers, selectedDuration]);

    // Helper to format duration label
    const getDurationLabel = (days: number) => {
        if (days === 1) return "1 Day";
        if (days === 7) return "1 Week";
        if (days === 30) return "1 Month";
        if (days === 365) return "1 Year";
        return `${days} Days`;
    };

    return (
        <section className="box-border caret-transparent mt-10 md:mt-20">
            <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1204px]">
                <h2 className="text-[22px] font-semibold box-border caret-transparent leading-[30.25px] text-center mb-8 md:text-[32px] md:leading-[44px] text-slate-900">
                    Choose Your Plan for {countryName}
                </h2>

                {/* Duration Tabs */}
                {durations.length > 0 && (
                    <div className="flex flex-wrap justify-center gap-3 mb-10">
                        <button
                            onClick={() => setSelectedDuration('all')}
                            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm
                ${selectedDuration === 'all'
                                    ? "bg-brand-600 text-white shadow-brand-500/25 ring-2 ring-brand-600 ring-offset-2"
                                    : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"}`}
                        >
                            All Plans
                        </button>
                        {durations.map(days => (
                            <button
                                key={days}
                                onClick={() => setSelectedDuration(days)}
                                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm
                  ${selectedDuration === days
                                        ? "bg-brand-600 text-white shadow-brand-500/25 ring-2 ring-brand-600 ring-offset-2"
                                        : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"}`}
                            >
                                {getDurationLabel(days)}
                            </button>
                        ))}
                    </div>
                )}

                {filteredOffers.length > 0 ? (
                    <div className="box-border caret-transparent grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {filteredOffers.map((offer) => (
                            <PlanCard
                                key={offer.offer_id}
                                data={offer.data_display}
                                validity={offer.duration_display}
                                price={Number(offer.your_price).toFixed(2)}
                                currencySymbol={offer.your_currency === 'USD' ? '$' : offer.your_currency}
                                coverage={`Coverage in ${countryName}`}
                                speed={offer.data_speeds && offer.data_speeds.length > 0 ? offer.data_speeds.join('/') + " Speed" : "5G/4G/LTE Speed"}
                                onBuy={() => {
                                    addToCart(offer, countryName);
                                    if (isAuthenticated) {
                                        navigate('/dashboard/checkout');
                                    } else {
                                        navigate('/login');
                                    }
                                }}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10 text-slate-500 bg-slate-50 rounded-xl">
                        <p>No plans currently available for {countryName}. Please check back later.</p>
                    </div>
                )}
            </div>
        </section>
    );
};
