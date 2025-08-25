import type { PricePlan } from '@/payment/types';
import { websiteConfig } from './website';

/**
 * Get price plans with hardcoded English content
 *
 * @returns The price plans with English content
 */
export function getPricePlans(): Record<string, PricePlan> {
  const priceConfig = websiteConfig.price;
  const plans: Record<string, PricePlan> = {};

  // Add English content to each plan
  if (priceConfig.plans.free) {
    plans.free = {
      ...priceConfig.plans.free,
      name: 'Free',
      description: 'Basic features for personal use',
      features: [
        'Up to 3 projects',
        '1 GB storage',
        'Basic analytics',
        'Community support',
      ],
      limits: ['Custom domains', 'Custom branding', 'Lifetime updates'],
    };
  }

  if (priceConfig.plans.pro) {
    plans.pro = {
      ...priceConfig.plans.pro,
      name: 'Pro',
      description: 'Advanced features for professionals',
      features: [
        'Unlimited projects',
        '10 GB storage',
        'Advanced analytics',
        'Priority support',
        'Custom domains',
      ],
      limits: ['Custom branding', 'Lifetime updates'],
    };
  }

  if (priceConfig.plans.lifetime) {
    plans.lifetime = {
      ...priceConfig.plans.lifetime,
      name: 'Lifetime',
      description: 'Premium features with one-time payment',
      features: [
        'All Pro features',
        '100 GB storage',
        'Dedicated support',
        'Enterprise-grade security',
        'Advanced integrations',
        'Custom branding',
        'Lifetime updates',
      ],
      limits: [],
    };
  }

  return plans;
}
