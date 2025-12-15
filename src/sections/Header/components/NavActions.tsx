import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export const NavActions = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <div className="items-center box-border caret-transparent gap-x-[normal] hidden md:flex md:gap-x-6">
      {!isAuthenticated ? (
        <>
          <Link to="/login" className="text-white/80 hover:text-white font-medium transition-colors">
            Log In
          </Link>
        </>
      ) : (
        <div className="relative group">
          <button className="flex items-center gap-2 py-2 transition-opacity hover:opacity-80">
            <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-white">
              {/* Simple User Icon */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <span className="hidden md:block text-sm font-semibold text-white">
              {user?.first_name} {user?.last_name}
            </span>
            <svg className="w-4 h-4 text-white transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Dropdown Menu - White, Clean, No Icons in list */}
          <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right z-50 overflow-hidden font-montserrat">
            <div className="py-2">
              <Link to="/dashboard/cart" className="block px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                My Cart
              </Link>
              <Link to="/dashboard/esims" className="block px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                My eSIMs
              </Link>
              <Link to="/dashboard/money" className="block px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                iMoney
              </Link>
              <Link to="/dashboard/profile" className="block px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                Profile
              </Link>
              <div className="border-t border-slate-100 my-2"></div>
              <button
                onClick={logout}
                className="block w-full text-left px-6 py-3 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors"
              >
                Log Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
