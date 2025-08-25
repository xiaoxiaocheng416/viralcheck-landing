import { FeaturesContainer } from './features-container';
import { FeaturesCTA } from './features-cta';
import { featuresConfig } from './features.config';
import { SectionHeader } from './section-header';

export function FeaturesSection() {
  const { header, features, cta } = featuresConfig;

  return (
    <section className="py-12 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            title={header.title}
            subtitle={header.subtitle}
            description={header.description}
          />

          <FeaturesContainer features={features} />

          <FeaturesCTA
            count={cta.count}
            metric={cta.metric}
            period={cta.period}
          />
        </div>
      </div>
    </section>
  );
}
