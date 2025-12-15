import { useEffect, useState } from "react";
import { voucherApi, VoucherOffer } from "@/api/voucher";
import { Gift, Search, Filter, Sparkles, Globe2, CreditCard, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";

export const GiftCardsPage = () => {
    const [offers, setOffers] = useState<VoucherOffer[]>([]);
    const [filteredOffers, setFilteredOffers] = useState<VoucherOffer[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCountry, setSelectedCountry] = useState<string>("all");
    const [selectedCategory, setSelectedCategory] = useState<string>("all");

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 12;

    const [categories, setCategories] = useState<{
        product_types: string[];
        countries: string[];
        brands: string[];
    }>({ product_types: [], countries: [], brands: [] });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [offersData, categoriesData] = await Promise.all([
                    voucherApi.getOffers(),
                    voucherApi.getCategories()
                ]);

                // Handle paginated response
                const offers = Array.isArray(offersData) ? offersData : (offersData as any).results || [];

                setOffers(offers);
                setFilteredOffers(offers);
                setCategories(categoriesData);
            } catch (err) {
                console.error("Failed to fetch gift cards", err);
                setError("Failed to load gift cards.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    useEffect(() => {
        let filtered = offers;

        if (searchQuery) {
            filtered = filtered.filter(offer =>
                offer.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                offer.short_notes?.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (selectedCountry !== "all") {
            filtered = filtered.filter(offer => offer.country === selectedCountry);
        }

        if (selectedCategory !== "all") {
            filtered = filtered.filter(offer => offer.product_type === selectedCategory);
        }

        setFilteredOffers(filtered);
        setCurrentPage(1); // Reset to first page when filters change
    }, [searchQuery, selectedCountry, selectedCategory, offers]);

    // Pagination calculations
    const totalPages = Math.ceil(filteredOffers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentOffers = filteredOffers.slice(startIndex, endIndex);

    const getCategoryIcon = (type: string) => {
        switch (type) {
            case 'VOUCHER': return <Gift className="w-5 h-5" />;
            case 'TOPUP': return <Zap className="w-5 h-5" />;
            default: return <CreditCard className="w-5 h-5" />;
        }
    };

    return (
        <div className="relative text-slate-900 bg-white text-base font-medium font-montserrat min-h-screen flex flex-col">
            {/* Dark Header Part */}
            <div className="bg-brand-950 rounded-b-[40px]">
                <Header />
            </div>

            {/* Main Content */}
            <div className="flex-1 max-w-[1400px] mx-auto px-4 py-12 md:px-8 w-full">
                <div className="space-y-8">
                    {/* Header */}
                    <div className="bg-gradient-to-br from-brand-500 to-brand-600 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24"></div>

                        <div className="relative">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                                    <Gift className="w-7 h-7" />
                                </div>
                                <div>
                                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Gift Cards & Vouchers</h1>
                                    <p className="text-white/90 text-lg mt-1">Send digital gifts worldwide instantly</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                                    <Sparkles className="w-6 h-6 mb-2" />
                                    <p className="font-semibold">Instant Delivery</p>
                                    <p className="text-sm text-white/80">Delivered within minutes</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                                    <Globe2 className="w-6 h-6 mb-2" />
                                    <p className="font-semibold">Global Brands</p>
                                    <p className="text-sm text-white/80">Top brands worldwide</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                                    <CreditCard className="w-6 h-6 mb-2" />
                                    <p className="font-semibold">Secure Payment</p>
                                    <p className="text-sm text-white/80">Safe & encrypted</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Search & Filters */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Search */}
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Search brands..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                                />
                            </div>

                            {/* Country Filter */}
                            <div className="relative">
                                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <select
                                    value={selectedCountry}
                                    onChange={(e) => setSelectedCountry(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all appearance-none bg-white"
                                >
                                    <option value="all">All Countries</option>
                                    {categories.countries.map(country => (
                                        <option key={country} value={country}>{country}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Category Filter */}
                            <div className="relative">
                                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all appearance-none bg-white"
                                >
                                    <option value="all">All Categories</option>
                                    {categories.product_types.map(type => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Results */}
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="relative">
                                <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
                                <Gift className="w-6 h-6 text-brand-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                            </div>
                        </div>
                    ) : error ? (
                        <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-2xl text-center">
                            <p className="font-semibold">{error}</p>
                        </div>
                    ) : filteredOffers.length === 0 ? (
                        <div className="text-center py-16 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                            <Gift className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-slate-900 mb-2">No gift cards found</h3>
                            <p className="text-slate-500">Try adjusting your filters</p>
                        </div>
                    ) : (
                        <>
                            <div className="flex justify-between items-center">
                                <p className="text-slate-600">
                                    Showing <span className="font-bold text-slate-900">{startIndex + 1}-{Math.min(endIndex, filteredOffers.length)}</span> of <span className="font-bold text-slate-900">{filteredOffers.length}</span> gift cards
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {currentOffers.map((offer) => (
                                    <Link
                                        key={offer.id}
                                        to={`/gift-cards/${offer.id}`}
                                        className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1"
                                    >
                                        {/* Card Header */}
                                        <div className="bg-gradient-to-br from-slate-50 to-white p-6 border-b border-slate-100">
                                            <div className="flex items-start justify-between mb-3">
                                                <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center text-brand-600">
                                                    {getCategoryIcon(offer.product_type)}
                                                </div>
                                                {offer.featured && (
                                                    <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-lg">
                                                        Featured
                                                    </span>
                                                )}
                                            </div>
                                            <h3 className="font-bold text-lg text-slate-900 mb-1 group-hover:text-brand-600 transition-colors">
                                                {offer.brand}
                                            </h3>
                                            <p className="text-sm text-slate-500">{offer.country}</p>
                                        </div>

                                        {/* Card Body */}
                                        <div className="p-6 space-y-4">
                                            <div className="flex justify-between items-center">
                                                <div>
                                                    <p className="text-xs text-slate-500 mb-1">Value</p>
                                                    <p className="font-bold text-slate-900">{offer.display_send_value}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-xs text-slate-500 mb-1">Price</p>
                                                    <p className="font-bold text-brand-600 text-lg">{offer.display_your_price}</p>
                                                </div>
                                            </div>

                                            {offer.short_notes && (
                                                <p className="text-sm text-slate-600 line-clamp-2">
                                                    {offer.short_notes}
                                                </p>
                                            )}

                                            <div className="pt-2 border-t border-slate-100">
                                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                                    <Zap className="w-3.5 h-3.5" />
                                                    <span>{offer.delivery_time || 'Instant delivery'}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>

                            {/* Pagination Controls */}
                            {totalPages > 1 && (
                                <div className="flex justify-center items-center gap-2 mt-8">
                                    <button
                                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                        disabled={currentPage === 1}
                                        className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        Previous
                                    </button>

                                    <div className="flex gap-2">
                                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                            let pageNum;
                                            if (totalPages <= 5) {
                                                pageNum = i + 1;
                                            } else if (currentPage <= 3) {
                                                pageNum = i + 1;
                                            } else if (currentPage >= totalPages - 2) {
                                                pageNum = totalPages - 4 + i;
                                            } else {
                                                pageNum = currentPage - 2 + i;
                                            }

                                            return (
                                                <button
                                                    key={pageNum}
                                                    onClick={() => setCurrentPage(pageNum)}
                                                    className={`w-10 h-10 rounded-lg font-medium transition-all ${currentPage === pageNum
                                                            ? 'bg-brand-600 text-white shadow-md'
                                                            : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
                                                        }`}
                                                >
                                                    {pageNum}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    <button
                                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                        disabled={currentPage === totalPages}
                                        className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        Next
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            <Footer />
        </div>
    );
};
