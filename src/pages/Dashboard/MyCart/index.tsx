import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { CartItems } from "@/components/Cart/CartItems";
import { ArrowRight } from "lucide-react";

export const MyCartPage = () => {
    const { cartTotal, cart } = useCart();

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">My Cart</h1>
                    <p className="text-slate-500">Review your selected plans before checkout</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items List */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                    <CartItems />
                </div>

                {/* Summary Card */}
                {cart.length > 0 && (
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sticky top-6">
                            <h3 className="text-lg font-bold mb-4">Summary</h3>

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-slate-600">
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-slate-600">
                                    <span>Taxes</span>
                                    <span>$0.00</span>
                                </div>
                                <div className="h-px bg-slate-100 my-2"></div>
                                <div className="flex justify-between text-lg font-bold text-slate-900">
                                    <span>Total</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                            </div>

                            <Link
                                to="/dashboard/checkout"
                                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-brand-600 text-white rounded-xl font-semibold hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20"
                            >
                                Proceed to Checkout
                                <ArrowRight className="w-4 h-4" />
                            </Link>

                            <p className="text-xs text-center text-slate-400 mt-4">
                                Secure checkout powered by Stripe
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
