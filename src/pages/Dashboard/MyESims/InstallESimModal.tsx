import { useEffect, useState } from "react";
import { userApi } from "@/api/user";

interface InstallESimModalProps {
    isOpen: boolean;
    onClose: () => void;
    esimId: number | null;
}

export const InstallESimModal = ({ isOpen, onClose, esimId }: InstallESimModalProps) => {
    const [loading, setLoading] = useState(true);
    const [details, setDetails] = useState<{ status: string; activation_code: string; smdp_address: string; qr_code_url: string } | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState<string | null>(null);

    useEffect(() => {
        if (isOpen && esimId) {
            setLoading(true);
            setError(null);
            userApi.installESim(esimId)
                .then(data => setDetails(data))
                .catch(err => {
                    console.error("Failed to fetch install details", err);
                    setError("Failed to load installation details.");
                })
                .finally(() => setLoading(false));
        } else {
            setDetails(null);
        }
    }, [isOpen, esimId]);

    const handleCopy = (text: string, field: string) => {
        navigator.clipboard.writeText(text);
        setCopied(field);
        setTimeout(() => setCopied(null), 2000);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl relative animate-in fade-in zoom-in duration-200">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-2 z-10"
                >
                    ✕
                </button>

                <div className="p-6">
                    <h2 className="text-xl font-bold text-center mb-6 text-slate-900">Install eSIM</h2>

                    {loading ? (
                        <div className="flex justify-center py-12">
                            <div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    ) : error ? (
                        <div className="bg-red-50 text-red-500 p-4 rounded-xl text-center">
                            {error}
                        </div>
                    ) : details ? (
                        <div className="space-y-8">
                            {/* QR Code Section */}
                            <div className="text-center">
                                <div className="bg-white p-4 rounded-xl border-2 border-slate-100 inline-block shadow-sm">
                                    {details.qr_code_url ? (
                                        <img
                                            src={details.qr_code_url}
                                            alt="eSIM QR Code"
                                            className="w-48 h-48 object-contain"
                                        />
                                    ) : (
                                        <div className="w-48 h-48 bg-slate-100 flex items-center justify-center text-slate-400">
                                            No QR Code
                                        </div>
                                    )}
                                </div>
                                <p className="text-sm text-slate-500 mt-4 px-4">
                                    Scan this QR code with your device's camera or in Settings {">"} Cellular {">"} Add eSIM.
                                </p>
                            </div>

                            {/* Manual Activation Section */}
                            <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                                <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Manual Activation</h3>

                                <div className="space-y-4">
                                    {/* SM-DP+ Address */}
                                    <div>
                                        <label className="text-xs font-semibold text-slate-500 mb-1 block">SM-DP+ Address</label>
                                        <div className="flex gap-2">
                                            <code className="flex-1 bg-white border border-slate-200 p-3 rounded-lg text-sm text-slate-700 font-mono break-all">
                                                {details.smdp_address || "N/A"}
                                            </code>
                                            <button
                                                onClick={() => handleCopy(details.smdp_address, 'smdp')}
                                                className="shrink-0 p-3 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600 transition-colors"
                                                title="Copy"
                                            >
                                                {copied === 'smdp' ? '✓' : '📋'}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Activation Code */}
                                    <div>
                                        <label className="text-xs font-semibold text-slate-500 mb-1 block">Activation Code</label>
                                        <div className="flex gap-2">
                                            <code className="flex-1 bg-white border border-slate-200 p-3 rounded-lg text-sm text-slate-700 font-mono break-all">
                                                {details.activation_code || "N/A"}
                                            </code>
                                            <button
                                                onClick={() => handleCopy(details.activation_code, 'activation')}
                                                className="shrink-0 p-3 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600 transition-colors"
                                                title="Copy"
                                            >
                                                {copied === 'activation' ? '✓' : '📋'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={onClose}
                                className="w-full py-3 bg-brand-600 text-white font-bold rounded-xl hover:bg-brand-700 transition-colors shadow-lg shadow-brand-600/20"
                            >
                                Done
                            </button>
                        </div>
                    ) : null}
                </div>
            </div>
        </div>
    );
};
