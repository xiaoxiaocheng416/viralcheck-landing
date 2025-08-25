import { FaqSection } from '@/components/landing/faq-section';
import { FeaturesGrid } from '@/components/landing/features-grid';
import { FeaturesSection } from '@/components/landing/features-section';
import { FinalCta } from '@/components/landing/final-cta';
import { HeroSection } from '@/components/landing/hero-section';
import { HowItWorks } from '@/components/landing/how-it-works';
import { PricingSection } from '@/components/landing/pricing-section';
import { TimelineFlow } from '@/components/landing/timeline-flow';
import { ResultsPreview } from '@/components/landing/results-preview';
import { TestimonialsSection } from '@/components/landing/testimonials-section';
import { constructMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';

/**
 * Home page metadata
 */
export function generateMetadata(): Metadata {
  return constructMetadata({
    title: "Viralcheck - Stop Guessing Why Your Videos Don't Convert",
    description:
      'Get frame-by-frame analysis that actually improves your TikTok Shop video performance. Trusted by 2,847 creators.',
    canonicalUrl: '/',
  });
}

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <FeaturesSection />
      <TimelineFlow />
      <HowItWorks />
      <FeaturesGrid />
      <ResultsPreview />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <FinalCta />
    </div>
  );
}
