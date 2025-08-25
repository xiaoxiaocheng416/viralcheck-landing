import { pricingPlans } from './config';
import { PricingGrid } from './pricing-grid';

export function PricingSection() {
  return (
    <section className="py-16 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl space-y-6 text-center">
          <h2 className="text-center text-4xl font-semibold lg:text-5xl">
            Choose Your Growth Plan
          </h2>
          <p className="text-muted-foreground">
            Start free, scale when ready. No hidden fees, cancel anytime.
          </p>
        </div>

        <PricingGrid plans={pricingPlans} />

        <div className="mt-10 text-center">
          <p className="text-sm text-muted-foreground">
            Questions about pricing?{' '}
            <a href="#faq" className="text-[#5A90DB] hover:underline">
              Check our FAQ
            </a>{' '}
            or{' '}
            <a href="#contact" className="text-[#5A90DB] hover:underline">
              contact support
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}