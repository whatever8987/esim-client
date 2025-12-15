import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";

// Removed title prop since it's not used in the new design (or we use it differently if needed, but for now simple)
interface DashboardLayoutProps {
    children: React.ReactNode;
    title?: string; // Optional if we want to keep interface compatible but unused
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
    const { logout, user } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const navItems = [
        { name: "My Cart", path: "/dashboard/cart", icon: "My Cart" },
        { name: "My eSIM", path: "/dashboard/esims", icon: "My eSIM" },
        { name: "My Orders", path: "/dashboard/orders", icon: "My Orders" },
        { name: "iMoney", path: "/dashboard/money", icon: "iMoney" },
        { name: "Refer & Earn", path: "/dashboard/refer", icon: "Refer & Earn" },
        { name: "Account Information", path: "/dashboard/profile", icon: "Account Information" },
    ];



    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-montserrat">
            <div className="z-50 sticky top-0">
                <Header className="!bg-[#002B4D] !bg-opacity-100 !backdrop-blur-none border-none shadow-none" />
            </div>

            {/* Hero Section */}
            <div className="bg-[#002B4D] text-white py-12 relative shadow-lg">
                <div className="max-w-6xl mx-auto px-4 md:px-8 text-center">
                    <div className="flex flex-col items-center justify-center space-y-4">
                        <div className="w-24 h-24 rounded-full border-2 border-white flex items-center justify-center bg-transparent">
                            {/* User Icon SVGs or Placeholder */}
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                        </div>
                        <h1 className="text-4xl font-bold">
                            {user?.first_name} {user?.last_name}
                        </h1>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 max-w-6xl mx-auto w-full px-4 md:px-8 mt-8 z-10 mb-20">
                <div className="flex flex-col md:flex-row gap-8 items-start">

                    {/* Sidebar Card */}
                    <div className="w-full md:w-64 shrink-0 sticky top-28 self-start">
                        <div className="bg-[#EAF6FF] rounded-xl p-6 shadow-sm">
                            <nav className="flex flex-col space-y-1">
                                {navItems.map((item) => {
                                    const active = location.pathname.includes(item.path) || (item.path === '/dashboard/profile' && location.pathname === '/dashboard');
                                    // Note: If root dashboard is hit, maybe redirect to profile or esims? 
                                    // For now, let's make Account Info active logic smarter if needed.
                                    // Based on the image, "Account Information" is highlighted.

                                    return (
                                        <Link
                                            key={item.path}
                                            to={item.path}
                                            className={`px-4 py-3 font-bold text-sm rounded-lg transition-colors text-left relative ${active
                                                ? "text-brand-600 bg-white shadow-sm border-l-4 border-brand-500"
                                                : "text-slate-600 hover:text-brand-600 hover:bg-white/50"
                                                }`}
                                        >
                                            {item.name}
                                        </Link>
                                    );
                                })}
                                <div className="pt-4 mt-2 border-t border-slate-200/50">
                                    <button
                                        onClick={handleLogout}
                                        className="w-full px-4 py-2 text-sm font-bold text-brand-500 border border-brand-500 rounded-lg hover:bg-brand-50 transition-colors"
                                    >
                                        Log out
                                    </button>
                                </div>
                            </nav>
                        </div>
                    </div>

                    {/* Page Content */}
                    <div className="flex-1">
                        {/* We can optionally render the title here if needed, but the design shows specific page headers inside content */}
                        {children}
                    </div>

                </div>
            </div>

            <Footer />
        </div>
    );
};
