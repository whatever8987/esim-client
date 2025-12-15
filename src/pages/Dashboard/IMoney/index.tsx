import { useEffect, useState } from "react";
import { userApi } from "@/api/user";
import { LoyaltyPointsHistory } from "@/api/types/user";

export const IMoneyPage = () => {
    const [history, setHistory] = useState<LoyaltyPointsHistory[]>([]);
    const [loading, setLoading] = useState(true);
    const [balance, setBalance] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch Dashboard for real-time balance (or use user object if updated)
                const dashboardData = await userApi.getDashboard();
                setBalance(dashboardData.loyalty_points);

                // Fetch History
                const historyData = await userApi.getLoyaltyHistory();
                setHistory(historyData);
            } catch (error) {
                console.error("Failed to fetch loyalty data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">iMoney Loyalty</h2>

            {/* Balance Card */}
            <div className="bg-gradient-to-r from-brand-600 to-brand-400 rounded-xl p-8 text-white shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.15-1.46-3.27-3.4h1.96c.1 1.05 1.18 1.91 2.53 1.91 1.29 0 2.13-.81 2.13-1.88 0-1.27-1.13-1.72-2.32-2.18-1.57-.61-3.69-1.29-3.69-3.9 0-1.87 1.34-3.15 3.01-3.5 V3h2.67v1.89c1.61.35 2.87 1.48 2.95 3.19h-1.95c-.11-.98-.99-1.59-2.1-1.59-1.07 0-1.73.71-1.73 1.55 0 1.06 1.05 1.48 2.27 1.96 1.7.67 3.73 1.43 3.73 4.12 0 1.95-1.47 3.23-3.13 3.63z" />
                    </svg>
                </div>
                <div className="relative z-10">
                    <p className="text-brand-100 font-medium text-lg">Current Balance</p>
                    <h3 className="text-5xl font-bold mt-2">{balance} <span className="text-2xl font-normal opacity-80">Points</span></h3>
                    <p className="mt-4 text-white/80 text-sm">Earn points with every purchase and redeem for discounts.</p>
                </div>
            </div>

            {/* History Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                    <h3 className="text-lg font-semibold text-slate-800">Transaction History</h3>
                </div>

                {loading ? (
                    <div className="p-8 text-center text-slate-500">Loading history...</div>
                ) : history.length === 0 ? (
                    <div className="p-8 text-center text-slate-500 bg-slate-50/50">
                        No transactions yet. Start purchasing to earn iMoney!
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-600">
                            <thead className="bg-slate-50 text-slate-700 font-semibold uppercase text-xs tracking-wider">
                                <tr>
                                    <th className="px-6 py-4">Date</th>
                                    <th className="px-6 py-4">Description</th>
                                    <th className="px-6 py-4 text-right">Points</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {history.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {new Date(item.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 font-medium text-slate-800">
                                            {item.reason}
                                        </td>
                                        <td className={`px-6 py-4 text-right font-bold ${item.points > 0 ? "text-green-600" : "text-red-500"}`}>
                                            {item.points > 0 ? "+" : ""}{item.points}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};
