import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-04-10',
  typescript: true,
});

export const SUBSCRIPTION_PLANS = {
  BASIC_INVESTOR: {
    name: 'Basic Investor',
    price: 29,
    priceId: 'price_basic_investor', // Would be real price ID in production
    features: [
      'Real-time market data',
      'Basic portfolio tracking',
      'Email alerts',
      'Mobile app access',
      '10 watchlist items',
      'Basic market analysis'
    ]
  },
  PRO_ANALYST: {
    name: 'Pro Analyst',
    price: 99,
    priceId: 'price_pro_analyst', // Would be real price ID in production
    features: [
      'Everything in Basic Investor',
      'Advanced charting tools',
      'Technical indicators',
      'Research reports',
      'Unlimited watchlist',
      'Options trading data',
      'Real-time news feed',
      'Advanced portfolio analytics'
    ]
  },
  INSTITUTIONAL: {
    name: 'Institutional',
    price: 299,
    priceId: 'price_institutional', // Would be real price ID in production
    features: [
      'Everything in Pro Analyst',
      'Dedicated account manager',
      'Custom API access',
      'Advanced risk management',
      'Institutional-grade data',
      'White-label options',
      'Priority support',
      'Custom integrations',
      'Advanced compliance tools'
    ]
  }
} as const;