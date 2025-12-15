import { useEffect, useState } from "react";
import { userApi } from "@/api/user";
import { UserProfile } from "@/api/types/user";

export const ReferEarnPage = () => {
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await userApi.getProfile();
                setProfile(data);
            } catch (error) {
                console.error("Failed to fetch profile:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleCopy = () => {
        if (profile?.referral_code) {
            navigator.clipboard.writeText(profile.referral_code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    if (loading) return <div className="p-8 text-center text-slate-500">Loading...</div>;

    const referralUrl = profile?.referral_code
        ? `${window.location.origin}/register?ref=${profile.referral_code}`
        : "";

    return (
        <>
            <div className="space-y-8">
                <h2 className="text-2xl font-bold text-slate-800">Refer & Earn</h2>

                {/* Hero Banner */}
                <div className="bg-[#EAF6FF] rounded-xl p-8 md:p-12 text-center border border-brand-100 shadow-sm relative overflow-hidden">
                    <div className="relative z-10 max-w-2xl mx-auto space-y-4">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-100 text-brand-600 mb-4">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                <circle cx="8.5" cy="7" r="4"></circle>
                                <line x1="20" y1="8" x2="20" y2="14"></line>
                                <line x1="23" y1="11" x2="17" y2="11"></line>
                            </svg>
                        </div>
                        <h3 className="text-3xl font-bold text-slate-900">Invite friends, get rewarded!</h3>
                        <p className="text-slate-600 text-lg">
                            Share your unique referral code with friends. When they make their first purchase, you'll both earn <span className="font-bold text-brand-600">$5.00</span> in iMoney credits!
                        </p>
                    </div>
                </div>

                {/* Referral Code Section */}
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Your Code */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                        <h4 className="text-lg font-semibold text-slate-800">Your Unique Code</h4>
                        <p className="text-slate-500 text-sm">Share this code with your friends.</p>

                        <div className="flex items-center gap-2">
                            <div className="flex-1 bg-slate-100 rounded-lg px-4 py-3 font-mono text-lg font-bold text-center border border-slate-200 text-slate-700 tracking-wider">
                                {profile?.referral_code || "GENERATING..."}
                            </div>
                            <button
                                onClick={handleCopy}
                                className={`px-6 py-3 rounded-lg font-bold transition-all ${copied
                                    ? "bg-green-500 text-white"
                                    : "bg-brand-600 text-white hover:bg-brand-700"
                                    }`}
                            >
                                {copied ? "Copied!" : "Copy"}
                            </button>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                        <h4 className="text-lg font-semibold text-slate-800">Your Impact</h4>
                        <p className="text-slate-500 text-sm">See how many friends you've referred.</p>

                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                            <span className="text-slate-600 font-medium">Total Referrals</span>
                            <span className="text-2xl font-bold text-brand-600">{profile?.total_referrals || 0}</span>
                        </div>
                    </div>
                </div>

                {/* Share Links (Placeholder for functionality) */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h4 className="text-lg font-semibold text-slate-800 mb-4">Share via Social Media</h4>
                    <div className="flex gap-4">
                        <a
                            href={`https://twitter.com/intent/tweet?text=Get $5 off your first eSIM with Universal eSIM! use my code: ${profile?.referral_code}&url=${encodeURIComponent(referralUrl)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 py-3 text-center rounded-lg bg-[#1DA1F2] text-white font-bold hover:opacity-90 transition-opacity"
                        >
                            Twitter
                        </a>
                        <a
                            href={`mailto:?subject=Get $5 off your first eSIM!&body=Hey! Use my code ${profile?.referral_code} or click here: ${referralUrl}`}
                            className="flex-1 py-3 text-center rounded-lg bg-slate-600 text-white font-bold hover:bg-slate-700 transition-colors"
                        >
                            Email
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
};
