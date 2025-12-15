import React from "react";
import { Link } from "react-router-dom";

interface AuthLayoutProps {
    children: React.ReactNode;
    subtitle: string;
}

export const AuthLayout = ({ subtitle, children }: AuthLayoutProps) => {
    return (
        <div className="min-h-screen box-border caret-transparent w-full bg-slate-950 flex flex-col relative overflow-hidden">
            {/* Background Gradients */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-[30%] -left-[10%] w-[70%] h-[70%] bg-brand-500/10 rounded-full blur-[120px]" />
                <div className="absolute top-[20%] -right-[10%] w-[60%] h-[60%] bg-accent-500/10 rounded-full blur-[100px]" />
            </div>

            {/* Header with Logo */}
            <header className="relative z-10 w-full px-6 py-6 md:px-10">
                <Link to="/" className="inline-block">
                    <span className="font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70 hover:opacity-80 transition-opacity">
                        RoamFree
                    </span>
                </Link>
            </header>

            {/* Main Content Card */}
            <main className="flex-1 flex flex-col items-center justify-center p-4 relative z-10">
                <div className="w-full max-w-md">
                    <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
                        <div className="text-center mb-8">
                            <div className="text-2xl font-bold text-white">
                                RoamFree
                            </div><p className="text-slate-400">{subtitle}</p>
                        </div>
                        {children}
                    </div>
                    <div className="mt-8 text-center">
                        <p className="text-slate-500 text-sm">
                            &copy; {new Date().getFullYear()} roamfree.io. All rights reserved.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
};
