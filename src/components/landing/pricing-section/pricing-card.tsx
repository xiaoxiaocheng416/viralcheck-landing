import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CardFeatures } from './card-features';
import type { PricingPlan } from './types';

export function PricingCard({ plan }: { plan: PricingPlan }) {
  return (
    <Card className={plan.popular ? 'relative ring-2 ring-[#5A90DB]/20' : 'relative'}>
      {plan.popular && (
        <span className="absolute inset-x-0 -top-3 mx-auto flex h-6 w-fit items-center rounded-full bg-[#5A90DB] px-3 py-1 text-xs font-medium text-white">
          Most Popular
        </span>
      )}

      <CardHeader>
        <CardTitle className="font-medium">{plan.name}</CardTitle>
        <span className="my-3 block text-2xl font-semibold">
          {plan.price}
          <span className="text-base font-normal text-muted-foreground">
            {plan.period}
          </span>
        </span>
        <CardDescription className="text-sm">{plan.description}</CardDescription>
        <Button 
          className={plan.popular ? 'mt-4 w-full bg-[#5A90DB] hover:bg-[#4A80CB]' : 'mt-4 w-full'}
          variant={plan.popular ? 'default' : 'outline'}
        >
          {plan.cta}
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        <hr className="border-dashed" />
        <CardFeatures features={plan.features} />
      </CardContent>
    </Card>
  );
}