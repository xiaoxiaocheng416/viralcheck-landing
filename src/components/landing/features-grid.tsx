import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BarChart3,
  Clock,
  FileText,
  Package,
  Target,
  User,
} from 'lucide-react';

export function FeaturesGrid() {
  const features = [
    {
      icon: Target,
      title: 'Hook Effectiveness',
      description:
        'Analyze the first 3 seconds that determine if viewers stay or scroll. Get specific feedback on attention-grabbing potential and emotional triggers.',
      badge: 'Critical',
    },
    {
      icon: Package,
      title: 'Product Potential',
      description:
        'Evaluate how well your product is showcased, positioned, and presented. Identify missed opportunities for better product highlighting.',
      badge: 'Revenue',
    },
    {
      icon: User,
      title: 'Creator Performance',
      description:
        'Assess your on-screen presence, delivery, authenticity, and connection with the audience. Personalized coaching insights included.',
      badge: 'Personal',
    },
    {
      icon: BarChart3,
      title: 'Market Saturation',
      description:
        'Understand how your content compares to similar products and niches. Identify whitespace opportunities for better positioning.',
      badge: 'Strategic',
    },
    {
      icon: Clock,
      title: 'Timeline Analysis',
      description:
        'Second-by-second breakdown of viewer engagement patterns, drop-off points, and optimal video length for your specific content type.',
      badge: 'Detailed',
    },
    {
      icon: FileText,
      title: 'Script Templates',
      description:
        'Receive custom script templates based on your best-performing elements, optimized for your specific product category and audience.',
      badge: 'Actionable',
    },
  ];

  return (
    <section className="py-12 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Everything Top Sellers Know, Now Yours
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Six critical analysis dimensions that separate viral hits from
              viral misses
            </p>
          </div>

          {/* Features Grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <Card
                  key={index}
                  className="group border-2 hover:border-black/20 dark:hover:border-white/20 transition-all duration-300 hover:shadow-lg"
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-black/10 dark:bg-white/10 group-hover:bg-black/20 dark:group-hover:bg-white/20 transition-colors">
                        <Icon className="h-5 w-5 text-black dark:text-white" />
                      </div>
                      <Badge
                        variant="outline"
                        className="text-xs group-hover:border-black/30 dark:group-hover:border-white/30 transition-colors"
                      >
                        {feature.badge}
                      </Badge>
                    </div>
                    <CardTitle className="text-base font-semibold group-hover:text-black dark:group-hover:text-white transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Bottom Stats */}
          <div className="mt-12 grid gap-8 sm:grid-cols-3 text-center">
            <div>
              <div className="text-2xl font-bold text-black dark:text-white">
                50+
              </div>
              <div className="text-sm text-muted-foreground">
                Performance indicators analyzed
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-black dark:text-white">
                100,000+
              </div>
              <div className="text-sm text-muted-foreground">
                Viral videos in our training dataset
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-black dark:text-white">
                312%
              </div>
              <div className="text-sm text-muted-foreground">
                Average conversion improvement
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
