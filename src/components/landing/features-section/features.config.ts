import { Brain, Clock, TrendingUp } from 'lucide-react';
import type { FeatureData } from './features-container';

export const featuresConfig = {
  header: {
    title: 'THE SCIENCE BEHIND VIRAL',
    subtitle: 'See What Million-Dollar Creators See When They Watch Your Video',
    description:
      'Our AI has been trained on over 100,000 viral TikTok Shop videos, learning the exact patterns that drive conversions. Now it analyzes your content with the same precision that top creators use to generate millions in sales.',
  },
  features: [
    {
      id: 'diagnosis',
      icon: Brain,
      title: 'Three-Dimensional Diagnosis',
      description:
        'Hook effectiveness, visual appeal, and persuasion psychology analyzed through our proprietary AI framework.',
      badge: 'AI-Powered',
    },
    {
      id: 'timeline',
      icon: Clock,
      title: 'Timeline Breakdown',
      description:
        'Second-by-second analysis of viewer engagement patterns, drop-off points, and conversion triggers.',
      badge: 'Frame Perfect',
    },
    {
      id: 'gmv-prediction',
      icon: TrendingUp,
      title: 'GMV Prediction',
      description:
        'Predict revenue using 100,000+ viral video patterns and TikTok Shop data.',
      badge: 'Data-Driven',
    },
  ] as FeatureData[],
  cta: {
    count: '2,847+',
    metric: '312%',
    period: '30 days',
  },
};
