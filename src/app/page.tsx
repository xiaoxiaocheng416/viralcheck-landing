import { FaqSection } from '@/components/landing/faq-section';
import { FeaturesSection } from '@/components/landing/features-section';
import { HeroSection } from '@/components/landing/hero-section';
import { HowItWorksTabs } from '@/components/landing/how-it-works-tabs';
import { PricingSection } from '@/components/landing/pricing-section';
import { TimelineFlow } from '@/components/landing/timeline-flow';
import { ResultsPreviewBento } from '@/components/landing/results-preview-bento';
import { TestimonialsSection } from '@/components/landing/testimonials-section';
import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { constructMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';

export const metadata: Metadata = constructMetadata({
  title: "Viralcheck - Stop Guessing Why Your Videos Don't Convert",
  description:
    'Get frame-by-frame analysis that actually improves your TikTok Shop video performance. Trusted by 2,847 creators.',
  canonicalUrl: '/',
});

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar scroll={true} />
      <main className="flex-1">
        <div className="flex flex-col">
          <HeroSection />
          <FeaturesSection />
          <TimelineFlow />
          <HowItWorksTabs />
          <ResultsPreviewBento />
          <TestimonialsSection />
          <PricingSection />
          <FaqSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
