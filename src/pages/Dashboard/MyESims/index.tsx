import { useEffect, useState } from "react";
import { userApi } from "@/api/user";
import { ESimTransaction } from "@/api/types/user";
import { Link } from "react-router-dom";
import { InstallESimModal } from "./InstallESimModal";
import { Wifi, Calendar, Database, Globe2, Download, Info, Sparkles } from "lucide-react";

export const MyESimsPage = () => {
    const [esims, setEsims] = useState<ESimTransaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedEsimId, setSelectedEsimId] = useState<number | null>(null);
    const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);

    useEffect(() => {
        const fetchESims = async () => {
            try {
                const data = await userApi.getMyESims();
                setEsims(data);
            } catch (err) {
                console.error("Failed to fetch eSIMs", err);
                setError("Failed to load eSIMs.");
            } finally {
                setLoading(false);
            }
        };

        fetchESims();
    }, []);

    const handleInstallClick = (id: number) => {
        setSelectedEsimId(id);
        setIsInstallModalOpen(true);
    };

    const getStatusConfig = (status: string) => {
        switch (status.toLowerCase()) {
            case 'active':
                return {
                    color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
                    icon: <Wifi className="w-3.5 h-3.5" />,
                    label: 'Active'
                };
            case 'expired':
                return {
                    color: 'text-red-600 bg-red-50 border-red-200',
                    icon: <Calendar className="w-3.5 h-3.5" />,
                    label: 'Expired'
                };
            case 'completed':
                return {
                    color: 'text-blue-600 bg-blue-50 border-blue-200',
                    icon: <Sparkles className="w-3.5 h-3.5" />,
                    label: 'Completed'
                };
            default:
                return {
                    color: 'text-slate-600 bg-slate-50 border-slate-200',
                    icon: <Info className="w-3.5 h-3.5" />,
                    label: status
                };
        }
    };

    const getDataPercentage = (esim: ESimTransaction) => {
        if (esim.data_remaining !== undefined && esim.data_gb > 0) {
            return (esim.data_remaining / esim.data_gb) * 100;
        }
        return 100;
    };

    return (
        <>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">My eSIMs</h1>
                <p className="text-slate-500 mt-2 text-lg">Manage and install your purchased eSIM plans</p>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="relative">
                        <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
                        <Globe2 className="w-6 h-6 text-brand-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                </div>
            ) : error ? (
                <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-2xl text-center">
                    <div className="text-4xl mb-3">⚠️</div>
                    <p className="font-semibold">{error}</p>
                </div>
            ) : esims.length === 0 ? (
                <div className="text-center py-20 bg-gradient-to-br from-slate-50 to-white rounded-3xl border-2 border-dashed border-slate-200">
                    <div className="w-20 h-20 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Globe2 className="w-10 h-10 text-brand-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">No eSIMs Yet</h3>
                    <p className="text-slate-500 mb-8 max-w-md mx-auto text-lg">
                        Start your global connectivity journey by browsing our available eSIM plans.
                    </p>
                    <Link
                        to="/all-esim"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/20 hover:shadow-xl hover:shadow-brand-500/30 transform hover:scale-105"
                    >
                        <Globe2 className="w-5 h-5" />
                        Browse eSIM Plans
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {esims.map((esim) => {
                        const statusConfig = getStatusConfig(esim.status);
                        const dataPercentage = getDataPercentage(esim);

                        return (
                            <div
                                key={esim.id}
                                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1"
                            >
                                {/* Header with gradient */}
                                <div className="bg-gradient-to-br from-brand-500 to-brand-600 p-6 text-white relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-12 -mb-12"></div>

                                    <div className="relative flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                                <Globe2 className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg">{esim.country}</h3>
                                                <p className="text-white/80 text-xs font-mono">
                                                    {esim.transaction_id.slice(0, 12)}...
                                                </p>
                                            </div>
                                        </div>
                                        <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border ${statusConfig.color}`}>
                                            {statusConfig.icon}
                                            {statusConfig.label}
                                        </span>
                                    </div>

                                    {/* Brand badge */}
                                    <div className="relative text-sm text-white/90 font-medium">
                                        {esim.brand || 'Universal eSIM'}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 space-y-5">
                                    {/* Data Usage */}
                                    <div>
                                        <div className="flex justify-between items-center mb-2">
                                            <div className="flex items-center gap-2 text-slate-600">
                                                <Database className="w-4 h-4" />
                                                <span className="text-sm font-medium">Data Usage</span>
                                            </div>
                                            <span className="font-bold text-slate-900">
                                                {esim.data_remaining !== undefined
                                                    ? `${esim.data_remaining.toFixed(2)} GB`
                                                    : `${esim.data_gb} GB`}
                                            </span>
                                        </div>
                                        <div className="relative w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                                            <div
                                                className={`h-3 rounded-full transition-all duration-700 ${dataPercentage > 50
                                                        ? 'bg-gradient-to-r from-emerald-400 to-emerald-500'
                                                        : dataPercentage > 20
                                                            ? 'bg-gradient-to-r from-amber-400 to-amber-500'
                                                            : 'bg-gradient-to-r from-red-400 to-red-500'
                                                    }`}
                                                style={{ width: `${dataPercentage}%` }}
                                            ></div>
                                        </div>
                                        <p className="text-xs text-slate-500 mt-1">
                                            {dataPercentage.toFixed(0)}% remaining
                                        </p>
                                    </div>

                                    {/* Details Grid */}
                                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                                        <div>
                                            <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
                                                <Calendar className="w-3.5 h-3.5" />
                                                <span>Duration</span>
                                            </div>
                                            <p className="font-bold text-slate-900">{esim.duration_days} days</p>
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
                                                <Wifi className="w-3.5 h-3.5" />
                                                <span>Speed</span>
                                            </div>
                                            <p className="font-bold text-slate-900">{esim.data_speeds || '4G/5G'}</p>
                                        </div>
                                    </div>

                                    {/* Expiry */}
                                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-slate-600">Purchased</span>
                                            <span className="font-semibold text-slate-900 text-sm">
                                                {new Date(esim.created_at).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric'
                                                })}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-3 pt-2">
                                        <button className="flex-1 py-3 text-center text-sm font-bold text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-xl transition-colors flex items-center justify-center gap-2 border border-brand-100">
                                            <Info className="w-4 h-4" />
                                            Details
                                        </button>
                                        <button
                                            onClick={() => handleInstallClick(esim.id)}
                                            className="flex-1 py-3 text-center text-sm font-bold text-white bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                                        >
                                            <Download className="w-4 h-4" />
                                            Install
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            <InstallESimModal
                isOpen={isInstallModalOpen}
                onClose={() => setIsInstallModalOpen(false)}
                esimId={selectedEsimId}
            />
        </>
    );
};
