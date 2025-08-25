import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Brain, TrendingUp, Upload } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: Upload,
      title: 'Upload Your TikTok Shop Video',
      description:
        'Simply drag and drop your video file or paste your TikTok link. Our system accepts all major video formats and handles the processing automatically.',
      time: '10 seconds',
      color: 'text-blue-600 dark:text-blue-400',
    },
    {
      number: '02',
      icon: Brain,
      title: 'Get Professional Analysis',
      description:
        'Our AI analyzes over 50 key performance indicators including hook effectiveness, visual engagement, script quality, and conversion potential.',
      time: '30 seconds',
      color: 'text-black dark:text-white',
    },
    {
      number: '03',
      icon: TrendingUp,
      title: 'Apply Changes & Watch Sales Grow',
      description:
        'Implement our specific recommendations and see immediate improvements in engagement, retention, and most importantly—sales conversions.',
      time: 'Minutes to implement',
      color: 'text-green-600 dark:text-green-400',
    },
  ];

  return (
    <section className="py-12 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              From Upload to Insights in 3 Steps
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The fastest way to understand why your videos succeed or fail
            </p>
          </div>

          {/* Steps */}
          <div className="mt-12 space-y-8 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === steps.length - 1;

              return (
                <div key={index} className="relative">
                  <Card className="h-full border-2 hover:border-black/20 dark:hover:border-white/20 transition-colors">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                          <Icon className={`h-6 w-6 ${step.color}`} />
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {step.time}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-bold text-black dark:text-white">
                          {step.number}
                        </span>
                        <CardTitle className="text-lg font-semibold">
                          {step.title}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>

                  {/* Arrow connector for desktop */}
                  {!isLast && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 z-10">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-background border">
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="mt-12 text-center">
            <div className="rounded-lg bg-black/5 dark:bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-foreground">
                Ready to See What's Wrong with Your Videos?
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Upload your first video and get professional insights in under
                30 seconds
              </p>
              <Button className="mt-4" size="lg">
                Start Your Free Analysis
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
