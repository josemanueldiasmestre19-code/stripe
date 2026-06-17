import Stripe from "stripe";

// A chave é lida apenas em runtime, a partir de variáveis de ambiente (.env.local
// em desenvolvimento, ou das env vars do projeto na Vercel). Nunca é colocada em código.
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder");

export const isStripeConfigured = Boolean(process.env.STRIPE_SECRET_KEY);
