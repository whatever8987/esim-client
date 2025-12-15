import { useState } from "react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/context/AuthContext";

export const MobileMenu = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { isAuthenticated, user, logout } = useAuth();

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    return (
        <>
            {/* Mobile Header - Improved Design */}
            <div className="md:hidden flex items-center justify-between px-5 py-5">
                {/* Hamburger Button - Enhanced */}
                <button
                    onClick={toggleMenu}
                    className="relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 text-white hover:bg-white/10 rounded-lg transition-all"
                    aria-label="Menu"
                >
                    <span className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                    <span className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
                    <span className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                </button>

                {/* Logo */}
                <Logo />

                {/* User Icon - Improved */}
                <div className="w-10 h-10 flex items-center justify-center">
                    {isAuthenticated ? (
                        <Link to="/dashboard" onClick={closeMenu} className="hover:bg-white/10 rounded-lg p-2 transition-all">
                            <div className="w-6 h-6 rounded-full border-2 border-white/40 flex items-center justify-center text-white">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                </svg>
                            </div>
                        </Link>
                    ) : (
                        <Link
                            to="/login"
                            className="text-white text-sm font-semibold hover:bg-white/10 px-3 py-2 rounded-lg transition-all"
                            onClick={closeMenu}
                        >
                            Log In
                        </Link>
                    )}
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
                    onClick={closeMenu}
                ></div>
            )}

            {/* Mobile Menu Drawer - Improved */}
            <div
                className={`fixed top-0 left-0 h-full w-[300px] bg-gradient-to-b from-slate-900 to-slate-950 z-50 transform transition-transform duration-300 ease-out md:hidden shadow-2xl ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <div className="flex flex-col h-full">
                    {/* Menu Header - Enhanced */}
                    <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-white/5">
                        <span className="text-white font-bold text-xl">Menu</span>
                        <button
                            onClick={closeMenu}
                            className="w-9 h-9 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>

                    {/* Menu Items - Improved Styling */}
                    <nav className="flex-1 overflow-y-auto py-6">
                        {/* Main Navigation */}
                        <div className="px-4 space-y-1">
                            <Link
                                to="/"
                                className="flex items-center gap-3 py-3.5 px-4 text-white font-medium hover:bg-white/10 rounded-lg transition-all group"
                                onClick={closeMenu}
                            >
                                <svg className="w-5 h-5 text-white/60 group-hover:text-brand-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                </svg>
                                <span>Home</span>
                            </Link>

                            <Link
                                to="/all-esim"
                                className="flex items-center gap-3 py-3.5 px-4 text-white font-medium hover:bg-white/10 rounded-lg transition-all group"
                                onClick={closeMenu}
                            >
                                <svg className="w-5 h-5 text-white/60 group-hover:text-brand-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>All Destinations</span>
                            </Link>

                            <Link
                                to="/gift-cards"
                                className="flex items-center gap-3 py-3.5 px-4 text-white font-medium hover:bg-white/10 rounded-lg transition-all group"
                                onClick={closeMenu}
                            >
                                <svg className="w-5 h-5 text-white/60 group-hover:text-brand-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                                </svg>
                                <span>Gift Cards</span>
                            </Link>

                            <Link
                                to="/support"
                                className="flex items-center gap-3 py-3.5 px-4 text-white font-medium hover:bg-white/10 rounded-lg transition-all group"
                                onClick={closeMenu}
                            >
                                <svg className="w-5 h-5 text-white/60 group-hover:text-brand-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                                <span>Support</span>
                            </Link>
                        </div>

                        {/* Divider */}
                        <div className="my-4 border-t border-white/10"></div>

                        {/* User Section */}
                        {isAuthenticated ? (
                            <div className="px-4 space-y-1">
                                <div className="py-2 px-4 text-white/50 text-xs font-semibold uppercase tracking-wider">
                                    Account
                                </div>
                                <div className="py-2 px-4 text-white font-semibold text-sm mb-2">
                                    {user?.first_name} {user?.last_name}
                                </div>

                                <Link
                                    to="/dashboard"
                                    className="flex items-center gap-3 py-3 px-4 text-white/90 font-medium hover:bg-white/10 rounded-lg transition-all"
                                    onClick={closeMenu}
                                >
                                    Dashboard
                                </Link>
                                <Link
                                    to="/dashboard/esims"
                                    className="flex items-center gap-3 py-3 px-4 text-white/90 font-medium hover:bg-white/10 rounded-lg transition-all"
                                    onClick={closeMenu}
                                >
                                    My eSIMs
                                </Link>
                                <Link
                                    to="/dashboard/cart"
                                    className="flex items-center gap-3 py-3 px-4 text-white/90 font-medium hover:bg-white/10 rounded-lg transition-all"
                                    onClick={closeMenu}
                                >
                                    My Cart
                                </Link>
                                <Link
                                    to="/dashboard/money"
                                    className="flex items-center gap-3 py-3 px-4 text-white/90 font-medium hover:bg-white/10 rounded-lg transition-all"
                                    onClick={closeMenu}
                                >
                                    iMoney
                                </Link>
                                <Link
                                    to="/dashboard/profile"
                                    className="flex items-center gap-3 py-3 px-4 text-white/90 font-medium hover:bg-white/10 rounded-lg transition-all"
                                    onClick={closeMenu}
                                >
                                    Profile
                                </Link>

                                <div className="pt-2">
                                    <button
                                        onClick={() => {
                                            logout();
                                            closeMenu();
                                        }}
                                        className="flex items-center gap-3 w-full py-3 px-4 text-red-400 font-medium hover:bg-red-500/10 rounded-lg transition-all"
                                    >
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                        </svg>
                                        <span>Log Out</span>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="px-4 space-y-3">
                                <Link
                                    to="/login"
                                    className="block w-full py-3.5 px-4 text-center text-white font-semibold bg-white/10 hover:bg-white/20 rounded-lg border border-white/20 transition-all"
                                    onClick={closeMenu}
                                >
                                    Log In
                                </Link>
                            </div>
                        )}
                    </nav>
                </div>
            </div>
        </>
    );
};
