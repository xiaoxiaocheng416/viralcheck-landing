import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, Clock, TrendingUp } from 'lucide-react';

export function ValueProposition() {
  const analysisCards = [
    {
      icon: Brain,
      title: 'Three-Dimensional Diagnosis',
      description:
        'Hook effectiveness, visual appeal, and persuasion psychology analyzed through our proprietary AI framework.',
      badge: 'AI-Powered',
    },
    {
      icon: Clock,
      title: 'Timeline Breakdown',
      description:
        'Second-by-second analysis of viewer engagement patterns, drop-off points, and conversion triggers.',
      badge: 'Frame Perfect',
    },
    {
      icon: TrendingUp,
      title: 'GMV Prediction',
      description:
        'Revenue forecasting based on 100,000+ viral video patterns and TikTok Shop performance data.',
      badge: 'Data-Driven',
    },
  ];

  return (
    <section className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              THE SCIENCE BEHIND VIRAL
            </h2>
            <p className="mt-4 text-xl text-muted-foreground">
              See What Million-Dollar Creators See When They Watch Your Video
            </p>
            <p className="mt-6 text-base text-muted-foreground">
              Our AI has been trained on over 100,000 viral TikTok Shop videos,
              learning the exact patterns that drive conversions. Now it
              analyzes your content with the same precision that top creators
              use to generate millions in sales.
            </p>
          </div>

          {/* Analysis Cards */}
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {analysisCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Card
                  key={index}
                  className="relative border-2 hover:border-black/20 dark:hover:border-white/20 transition-colors"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-black/10 dark:bg-white/10">
                        <Icon className="h-6 w-6 text-black dark:text-white" />
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {card.badge}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg font-semibold">
                      {card.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {card.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <p className="text-sm text-muted-foreground">
              Join 2,847+ creators who've improved their conversion rates by an
              average of{' '}
              <span className="font-semibold text-black dark:text-white">
                312%
              </span>{' '}
              in 30 days
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
