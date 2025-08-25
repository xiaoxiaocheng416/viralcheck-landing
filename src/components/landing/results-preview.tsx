import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle,
  Clock,
  FileText,
  Lightbulb,
  Target,
  TrendingUp,
} from 'lucide-react';

export function ResultsPreview() {
  const reportSections = [
    {
      icon: Target,
      title: 'Hook Effectiveness Grade',
      description: 'A-F rating with specific improvements',
      example:
        'Grade: C+ → Suggested improvements: Stronger opening statement, reduce setup time by 2 seconds',
    },
    {
      icon: Clock,
      title: 'Frame-by-Frame Timeline',
      description: 'Engagement prediction for every second',
      example:
        '0-3s: High attention (89%) → 15-20s: Drop-off risk (34%) → 25-30s: Recovery needed',
    },
    {
      icon: AlertTriangle,
      title: 'Critical Issues Identified',
      description: 'Top 3 problems hurting your conversions',
      example:
        '1. Weak product reveal (lost 47% viewers) 2. No clear CTA 3. Poor lighting at 0:23',
    },
    {
      icon: Lightbulb,
      title: 'Specific Improvements',
      description: 'Actionable changes ranked by impact',
      example:
        'High impact: Add price anchor at 0:05 | Medium: Improve lighting | Low: Background music',
    },
    {
      icon: BarChart3,
      title: 'Performance Predictions',
      description: 'Estimated metrics before you publish',
      example:
        'Predicted CTR: 3.2% | Est. view duration: 18.5s | Conversion probability: Medium-High',
    },
    {
      icon: FileText,
      title: 'Custom Script Template',
      description: 'Optimized script for your next video',
      example:
        'Hook: "This $12 gadget..." | Product demo: "Watch what happens..." | CTA: "Link below"',
    },
  ];

  return (
    <section className="py-12 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              See Exactly What You'll Get
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Your complete video analysis report in under 30 seconds
            </p>
          </div>

          {/* Main Preview Card */}
          <div className="mt-12">
            <Card className="border-2 border-black/20 dark:border-white/20 bg-gradient-to-br from-background to-muted/20">
              <CardHeader className="text-center pb-8">
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle className="h-5 w-5 text-black dark:text-white" />
                  <Badge variant="outline" className="text-xs">
                    Sample Report
                  </Badge>
                </div>
                <CardTitle className="text-xl font-semibold">
                  Analysis Complete: "Kitchen Gadget Demo Video"
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Generated in 23 seconds • 47 insights found • High revenue
                  potential
                </p>
              </CardHeader>
              <CardContent>
                {/* Report Sections Grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {reportSections.map((section, index) => {
                    const Icon = section.icon;

                    return (
                      <div
                        key={index}
                        className="rounded-lg border bg-background/50 p-4 hover:bg-background/80 transition-colors"
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/10 dark:bg-white/10">
                            <Icon className="h-4 w-4 text-black dark:text-white" />
                          </div>
                          <h4 className="font-medium text-sm">
                            {section.title}
                          </h4>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">
                          {section.description}
                        </p>
                        <div className="rounded bg-muted/50 p-2">
                          <p className="text-xs font-mono text-muted-foreground">
                            {section.example}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Overall Score */}
                <div className="mt-8 rounded-lg bg-black/10 dark:bg-white/10 p-6 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <TrendingUp className="h-5 w-5 text-black dark:text-white" />
                    <span className="font-semibold text-black dark:text-white">
                      Overall Viral Score
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-foreground">
                    7.2/10
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    High potential with 3 critical improvements
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-4 text-xs text-muted-foreground">
                    <span>Estimated reach: 50K-120K views</span>
                    <span>•</span>
                    <span>Conversion rate: 2.8-4.1%</span>
                    <span>•</span>
                    <span>Revenue potential: $3,400-8,200</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <div className="mt-10 text-center">
            <Button
              size="lg"
              className="bg-black hover:bg-gray-900 text-white dark:bg-white dark:text-black dark:hover:bg-gray-100"
            >
              Get Your Video Analysis
            </Button>
            <p className="mt-3 text-sm text-muted-foreground">
              Upload your video and get this detailed report in 30 seconds
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
