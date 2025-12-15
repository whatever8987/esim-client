import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ESimOffer } from '@/api/types/esim';

export type CartItem = {
    offer: ESimOffer;
    countryName: string;
    quantity: number;
};

type CartContextType = {
    cart: CartItem[];
    addToCart: (offer: ESimOffer, countryName: string) => void;
    removeFromCart: (offerId: string) => void;
    clearCart: () => void;
    cartTotal: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [cart, setCart] = useState<CartItem[]>(() => {
        const savedCart = localStorage.getItem('esim_cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('esim_cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (offer: ESimOffer, countryName: string) => {
        setCart((prev) => {
            // For now, let's treat "Buy Now" as replacing the cart or adding to it?
            // Usually "Buy Now" -> Checkout with that item.
            // But if we want a cart system, we check if it exists.
            // Let's support multiple items for now.
            const existing = prev.find((item) => item.offer.offer_id === offer.offer_id);
            if (existing) {
                return prev.map((item) =>
                    item.offer.offer_id === offer.offer_id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { offer, countryName, quantity: 1 }];
        });
    };

    const removeFromCart = (offerId: string) => {
        setCart((prev) => prev.filter((item) => item.offer.offer_id !== offerId));
    };

    const clearCart = () => {
        setCart([]);
    };

    const cartTotal = cart.reduce((total, item) => {
        return total + (Number(item.offer.your_price) * item.quantity);
    }, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, cartTotal }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
