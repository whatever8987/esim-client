import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";

export const CartItems = () => {
    const { cart, removeFromCart } = useCart();

    if (cart.length === 0) {
        return (
            <div className="text-center py-10">
                <p className="text-slate-500 mb-6">Your cart is empty.</p>
                <Link to="/all-esim" className="px-6 py-3 bg-brand-600 text-white rounded-full font-bold hover:bg-brand-700 transition-colors">
                    Browse Plans
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {cart.map((item) => (
                <div key={item.offer.offer_id} className="flex flex-col md:flex-row items-center gap-6 p-4 border border-slate-100 rounded-2xl hover:border-brand-200 transition-colors">
                    <div className="h-16 w-16 bg-brand-50 rounded-xl flex items-center justify-center text-2xl">
                        {/* Placeholder flag/icon */}
                        🌍
                    </div>
                    <div className="flex-grow text-center md:text-left">
                        <h3 className="text-lg font-bold">{item.countryName} eSIM</h3>
                        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-slate-600 mt-1">
                            <span className="bg-slate-100 px-2 py-1 rounded">{item.offer.data_display}</span>
                            <span className="bg-slate-100 px-2 py-1 rounded">{item.offer.duration_display}</span>
                        </div>
                    </div>
                    <div className="text-xl font-bold text-brand-600">
                        ${Number(item.offer.your_price).toFixed(2)}
                    </div>
                    <button
                        onClick={() => removeFromCart(item.offer.offer_id)}
                        className="text-slate-400 hover:text-red-500 transition-colors"
                        aria-label="Remove item"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            ))}
        </div>
    );
};
