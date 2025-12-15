import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import {
    Elements,
    useStripe,
    useElements,
    CardNumberElement,
    CardExpiryElement,
    CardCvcElement
} from "@stripe/react-stripe-js";
import { stripePromise } from "@/services/stripe";
import { CartItems } from "@/components/Cart/CartItems";
import { userApi } from "@/api/user";
import { paymentApi } from "@/api/payment";
import { CreditCard, Wallet, Bitcoin, ShieldCheck, Lock, CheckCircle2, Calendar, LockKeyhole } from "lucide-react";

type PaymentMethod = 'card' | 'crypto' | 'imoney';

// Common style for Stripe Elements
const inputStyle = {
    base: {
        fontSize: '16px',
        color: '#1e293b',
        fontFamily: '"Montserrat", sans-serif',
        '::placeholder': {
            color: '#94a3b8',
        },
        iconColor: '#2563eb',
    },
    invalid: {
        color: '#ef4444',
        iconColor: '#ef4444',
    },
};

const CheckoutForm = ({ paymentMethod, total }: { paymentMethod: PaymentMethod, total: number }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [error, setError] = useState<string | null>(null);
    const [processing, setProcessing] = useState(false);

    const { cart, clearCart } = useCart();
    const navigate = useNavigate();

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        if (paymentMethod === 'card') {
            if (!stripe || !elements) {
                return;
            }

            setProcessing(true);
            setError(null);

            try {
                // 1. Create Order
                const orderItems = cart.map(item => ({
                    plan_id: item.offer.id, // Assuming offer has 'id' matching backend expected ID
                    quantity: 1 // Default quantity 1 for now
                }));

                const order = await userApi.createOrder({ items: orderItems });
                console.log('Order created:', order);

                // Get CardNumberElement specifically
                const cardElement = elements.getElement(CardNumberElement);
                if (!cardElement) throw new Error("Card element not found");

                // 2. Create Payment Intent
                const { client_secret } = await paymentApi.createPaymentIntent(order.id);

                // 3. Confirm Payment with Stripe
                const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(client_secret, {
                    payment_method: {
                        card: cardElement,
                        billing_details: {
                            name: `User Order #${order.id}`,
                        },
                    },
                });

                if (stripeError) {
                    throw new Error(stripeError.message);
                }

                if (paymentIntent.status === 'succeeded') {
                    clearCart();
                    // alert('Payment successful!');
                    navigate('/dashboard/orders');
                } else {
                    throw new Error(`Payment processing failed: ${paymentIntent.status}`);
                }

            } catch (err: any) {
                console.error("Payment failed", err);
                setError(err.message || 'An error occurred during payment processing.');
            } finally {
                setProcessing(false);
            }
        } else {
            // Handle Crypto/iMoney
            alert(`Proceeding with ${paymentMethod} payment...`);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 mb-6 transition-all duration-300">
                {paymentMethod === 'card' && (
                    <div className="text-slate-600 animate-in fade-in slide-in-from-top-2 duration-300 space-y-4">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-sm font-semibold text-slate-700">Enter Card Details</p>
                            <div className="flex gap-2 opacity-50">
                                <div className="w-8 h-5 bg-slate-300 rounded"></div>
                                <div className="w-8 h-5 bg-slate-300 rounded"></div>
                            </div>
                        </div>

                        {/* Card Number */}
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Card Number</label>
                            <div className="p-3.5 bg-white border border-slate-300 rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-brand-500 focus-within:border-transparent transition-all flex items-center gap-3">
                                <CreditCard className="w-5 h-5 text-slate-400 flex-shrink-0" />
                                <div className="flex-grow">
                                    <CardNumberElement options={{ style: inputStyle, showIcon: false }} />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Expiry Date */}
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Expiry Date</label>
                                <div className="p-3.5 bg-white border border-slate-300 rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-brand-500 focus-within:border-transparent transition-all flex items-center gap-3">
                                    <Calendar className="w-5 h-5 text-slate-400 flex-shrink-0" />
                                    <div className="flex-grow">
                                        <CardExpiryElement options={{ style: inputStyle }} />
                                    </div>
                                </div>
                            </div>

                            {/* CVC */}
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">CVC / CWW</label>
                                <div className="p-3.5 bg-white border border-slate-300 rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-brand-500 focus-within:border-transparent transition-all flex items-center gap-3">
                                    <LockKeyhole className="w-5 h-5 text-slate-400 flex-shrink-0" />
                                    <div className="flex-grow">
                                        <CardCvcElement options={{ style: inputStyle }} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {error && (
                            <div className="flex items-center gap-2 text-red-600 text-sm mt-3 bg-red-50 p-3 rounded-lg border border-red-100">
                                <span className="font-bold">Error:</span> {error}
                            </div>
                        )}
                    </div>
                )}
                {paymentMethod === 'crypto' && (
                    <div className="text-center text-slate-600 animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-600">
                            <Bitcoin className="w-8 h-8" />
                        </div>
                        <p className="mb-2 font-bold text-slate-800">Pay with Cryptocurrency</p>
                        <p className="text-sm leading-relaxed max-w-xs mx-auto">
                            We support major cryptocurrencies like BTC, ETH, USDT, and more via our secure payment partner.
                        </p>
                    </div>
                )}
                {paymentMethod === 'imoney' && (
                    <div className="text-center text-slate-600 animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600">
                            <Wallet className="w-8 h-8" />
                        </div>
                        <p className="mb-2 font-semibold">Current Balance: <span className="text-emerald-600 font-bold">$0.00</span></p>
                        <p className="text-sm text-amber-600 bg-amber-50 py-2 px-4 rounded-lg inline-block border border-amber-100">
                            Insufficient balance. Please top up your wallet first.
                        </p>
                    </div>
                )}
            </div>

            <button
                type="submit"
                disabled={(!stripe && paymentMethod === 'card') || processing}
                className="w-full py-4 bg-brand-600 text-white rounded-xl font-bold text-lg hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-500/20 transition-all transform active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2"
            >
                {processing ? (
                    <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                    </>
                ) : (
                    <>
                        <Lock className="w-5 h-5" />
                        {paymentMethod === 'crypto' ? 'Proceed to Crypto Payment' : paymentMethod === 'imoney' ? 'Pay with iMoney' : `Pay $${total.toFixed(2)}`}
                    </>
                )}
            </button>

            <div className="flex items-center justify-center gap-2 text-xs text-slate-400 mt-5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Secure 256-bit SSL Encrypted Payment</span>
            </div>
        </form>
    );
};

export const DashboardCheckoutPage = () => {
    const { cart, cartTotal } = useCart();
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Checkout</h1>
                <p className="text-slate-500 mt-2 text-lg">Review your order and complete payment securely</p>
            </div>

            <Elements stripe={stripePromise}>
                <div className="flex flex-col xl:flex-row gap-8 lg:gap-12">
                    {/* Left Column: Cart & Payment */}
                    <div className="flex-grow space-y-8">
                        {/* Cart Items */}
                        <div className="bg-white rounded-[24px] p-6 md:p-8 shadow-sm border border-slate-200">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                                    <span className="bg-brand-100 text-brand-700 w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                                    Review Cart
                                </h2>
                                <span className="text-slate-400 text-sm font-medium">{cart.length} Items</span>
                            </div>

                            {cart.length === 0 ? (
                                <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                                    <p className="text-slate-500 mb-6 text-lg">Your cart is empty.</p>
                                    <Link to="/all-esim" className="px-8 py-3 bg-brand-600 text-white rounded-full font-bold hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20">
                                        Browse Plans
                                    </Link>
                                </div>
                            ) : (
                                <CartItems />
                            )}
                        </div>

                        {/* Payment Methods - Only show if cart has items */}
                        {cart.length > 0 && (
                            <div className="bg-white rounded-[24px] p-6 md:p-8 shadow-sm border border-slate-200">
                                <h2 className="text-xl font-bold mb-6 text-slate-900 flex items-center gap-2">
                                    <span className="bg-brand-100 text-brand-700 w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                                    Payment Method
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <button
                                        onClick={() => setPaymentMethod('card')}
                                        className={`relative p-5 rounded-2xl border-2 flex flex-col items-center justify-center gap-3 transition-all duration-200 ${paymentMethod === 'card'
                                            ? 'border-brand-600 bg-brand-50/50 text-brand-700 shadow-md shadow-brand-500/10'
                                            : 'border-slate-200 hover:border-brand-200 hover:bg-slate-50 text-slate-600'
                                            }`}
                                    >
                                        {paymentMethod === 'card' && (
                                            <div className="absolute top-3 right-3 text-brand-600">
                                                <CheckCircle2 className="w-5 h-5 fill-brand-100" />
                                            </div>
                                        )}
                                        <div className={`p-3 rounded-full ${paymentMethod === 'card' ? 'bg-white shadow-sm' : 'bg-slate-100'}`}>
                                            <CreditCard className="w-6 h-6" />
                                        </div>
                                        <span className="font-bold text-sm">Card</span>
                                    </button>

                                    <button
                                        onClick={() => setPaymentMethod('crypto')}
                                        className={`relative p-5 rounded-2xl border-2 flex flex-col items-center justify-center gap-3 transition-all duration-200 ${paymentMethod === 'crypto'
                                            ? 'border-brand-600 bg-brand-50/50 text-brand-700 shadow-md shadow-brand-500/10'
                                            : 'border-slate-200 hover:border-brand-200 hover:bg-slate-50 text-slate-600'
                                            }`}
                                    >
                                        {paymentMethod === 'crypto' && (
                                            <div className="absolute top-3 right-3 text-brand-600">
                                                <CheckCircle2 className="w-5 h-5 fill-brand-100" />
                                            </div>
                                        )}
                                        <div className={`p-3 rounded-full ${paymentMethod === 'crypto' ? 'bg-white shadow-sm' : 'bg-slate-100'}`}>
                                            <Bitcoin className="w-6 h-6" />
                                        </div>
                                        <span className="font-bold text-sm">Crypto</span>
                                    </button>

                                    <button
                                        onClick={() => setPaymentMethod('imoney')}
                                        className={`relative p-5 rounded-2xl border-2 flex flex-col items-center justify-center gap-3 transition-all duration-200 ${paymentMethod === 'imoney'
                                            ? 'border-brand-600 bg-brand-50/50 text-brand-700 shadow-md shadow-brand-500/10'
                                            : 'border-slate-200 hover:border-brand-200 hover:bg-slate-50 text-slate-600'
                                            }`}
                                    >
                                        {paymentMethod === 'imoney' && (
                                            <div className="absolute top-3 right-3 text-brand-600">
                                                <CheckCircle2 className="w-5 h-5 fill-brand-100" />
                                            </div>
                                        )}
                                        <div className={`p-3 rounded-full ${paymentMethod === 'imoney' ? 'bg-white shadow-sm' : 'bg-slate-100'}`}>
                                            <Wallet className="w-6 h-6" />
                                        </div>
                                        <span className="font-bold text-sm">iMoney</span>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Order Summary */}
                    {cart.length > 0 && (
                        <div className="xl:w-[420px] flex-shrink-0">
                            <div className="bg-white rounded-[24px] p-6 md:p-8 shadow-lg shadow-slate-200/50 border border-slate-100 sticky top-24">
                                <h2 className="text-xl font-bold mb-6 text-slate-900">Order Summary</h2>

                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-slate-600">
                                        <span>Subtotal</span>
                                        <span className="font-medium text-slate-900">${cartTotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-600">
                                        <span>Taxes & Fees</span>
                                        <span className="font-medium text-slate-900">$0.00</span>
                                    </div>
                                    <div className="h-px bg-slate-100 my-4"></div>
                                    <div className="flex justify-between items-end">
                                        <span className="text-lg font-bold text-slate-900">Total</span>
                                        <span className="text-3xl font-bold text-brand-600">${cartTotal.toFixed(2)}</span>
                                    </div>
                                </div>

                                <CheckoutForm paymentMethod={paymentMethod} total={cartTotal} />
                            </div>
                        </div>
                    )}
                </div>
            </Elements>
        </div>
    );
};
