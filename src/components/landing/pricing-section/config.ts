import type { PricingPlan } from './types';

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$29',
    period: '/ mo',
    description: 'Perfect for new creators',
    features: [
      '10 video analyses per month',
      'Basic hook effectiveness score',
      'AI improvement suggestions',
      'Export analysis reports',
      'Email support',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Pro',
    price: '$49',
    period: '/ mo',
    description: 'For serious creators ready to scale',
    features: [
      'Unlimited video analyses',
      'Complete 6-dimension analysis',
      'Frame-by-frame timeline breakdown',
      'Custom script templates',
      'Performance predictions',
      'Priority support (24h response)',
      'Fast processing (30 seconds)',
      'Competitor analysis',
      'Weekly strategy calls',
    ],
    popular: true,
    cta: 'Get Started',
  },
  {
    name: 'Scale',
    price: '$199',
    period: '/ mo',
    description: 'For agencies and enterprise creators',
    features: [
      'Everything in Pro',
      'Team collaboration tools',
      'Multi-brand management',
      'Custom AI training on your data',
      'White-label reports',
      'API access for automation',
      'Dedicated account manager',
      '1-on-1 strategy sessions',
    ],
    cta: 'Contact Sales',
  },
];