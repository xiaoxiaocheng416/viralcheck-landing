import { Card } from '@/components/ui/card';
import type { LucideIcon } from 'lucide-react';
import { FeatureItem } from './feature-item';

export interface FeatureData {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  badge: string;
}

interface FeaturesContainerProps {
  features: FeatureData[];
}

export function FeaturesContainer({ features }: FeaturesContainerProps) {
  return (
    <Card className="mx-auto mt-8 max-w-6xl overflow-hidden shadow-zinc-950/5 border-2 hover:border-[#5A90DB]/20 transition-colors md:mt-12">
      <div className="grid divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
        {features.map((feature) => (
          <FeatureItem
            key={feature.id}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            badge={feature.badge}
          />
        ))}
      </div>
    </Card>
  );
}
