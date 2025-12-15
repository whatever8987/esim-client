import { loadStripe } from '@stripe/stripe-js';

// Replace with your actual Stripe Publishable Key
// Ideally, this should come from import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_TYooMQauvdEDq54NiTphI7jx';

export const stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);
