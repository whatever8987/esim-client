import { useEffect, useState } from "react";
import { DashboardLayout } from "../DashboardLayout";
import { userApi } from "@/api/user";
import { UserDashboardData } from "@/api/types/user";

export const DashboardOverview = () => {
    const [data, setData] = useState<UserDashboardData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const dashboardData = await userApi.getDashboard();
                setData(dashboardData);
            } catch (err) {
                console.error("Failed to load dashboard", err);
            } finally {
                setLoading(false);
            }
        };
        loadDashboard();
    }, []);

    if (loading) {
        return (
            <DashboardLayout title="Overview">
                <div className="flex justify-center p-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-brand-600 border-t-transparent"></div>
                </div>
            </DashboardLayout>
        );
    }

    if (!data) return null;

    return (
        <DashboardLayout title="Overview">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <p className="text-sm text-slate-500 mb-1">Active eSIMs</p>
                    <p className="text-3xl font-bold text-slate-900">{data.active_esim_count}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <p className="text-sm text-slate-500 mb-1">Total Data Remaining</p>
                    <p className="text-3xl font-bold text-slate-900">
                        {data.total_data_remaining ? `${data.total_data_remaining.toFixed(1)} GB` : "0 GB"}
                    </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <p className="text-sm text-slate-500 mb-1">Loyalty Points</p>
                    <p className="text-3xl font-bold text-brand-600">{data.loyalty_points}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <p className="text-sm text-slate-500 mb-1">Next Expiration</p>
                    <p className="text-xl font-bold text-slate-900">
                        {data.next_expiration
                            ? `${data.next_expiration.days_remaining} Days`
                            : "N/A"
                        }
                    </p>
                    {data.next_expiration && (
                        <p className="text-xs text-slate-400">{new Date(data.next_expiration.date).toLocaleDateString()}</p>
                    )}
                </div>
            </div>

            {/* Active eSIMs Preview */}
            <h2 className="text-xl font-bold text-slate-900 mb-4">Active eSIMs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.active_esims && data.active_esims.length > 0 ? (
                    data.active_esims.map((esim) => (
                        <div key={esim.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <span className="text-6xl">📱</span>
                            </div>
                            <div className="relative z-10">
                                <h3 className="font-bold text-lg mb-1">{esim.brand}</h3>
                                <p className="text-slate-500 text-sm mb-4">{esim.country}</p>

                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-2xl font-bold text-brand-600">
                                            {esim.data_unlimited ? "Unlimited" : `${esim.data_gb} GB`}
                                        </p>
                                        <p className="text-xs text-slate-400">Data Plan</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-medium text-slate-900">{esim.days_remaining} Days</p>
                                        <p className="text-xs text-slate-400">Remaining</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-8 text-center">
                        <p className="text-slate-500 mb-4">No active eSIMs found.</p>
                        <button className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors">
                            Browse eSIMs
                        </button>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};
