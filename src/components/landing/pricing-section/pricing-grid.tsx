import { PricingCard } from './pricing-card';
import type { PricingPlan } from './types';

interface PricingGridProps {
  plans: PricingPlan[];
}

export function PricingGrid({ plans }: PricingGridProps) {
  return (
    <div className="mt-8 grid gap-6 md:mt-20 md:grid-cols-3">
      {plans.map((plan) => (
        <PricingCard key={plan.name} plan={plan} />
      ))}
    </div>
  );
}