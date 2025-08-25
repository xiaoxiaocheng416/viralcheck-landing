import { Card } from '@/components/ui/card';
import { ProblemContent } from './problem-content';
import { SolutionContent } from './solution-content';
import { StatTicker } from './stat-ticker';
import { timelineConfig } from './timeline.config';
import { TransformContent } from './transform-content';

export function TimelineFlow() {
  const { header, bottomInsight } = timelineConfig;

  return (
    <section className="py-12 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {header.title}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              {header.subtitle}
            </p>
          </div>

          {/* Timeline Cards */}
          <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-6">
            {/* Problem Card */}
            <Card className="min-h-[500px] flex flex-col border-2 border-[#5A90DB]/20">
              <div className="flex-1 flex items-center justify-center p-6">
                <div className="w-full">
                  <ProblemContent />
                  <div className="mt-6">
                    <StatTicker type="problem" />
                  </div>
                </div>
              </div>
            </Card>

            {/* Transform Card */}
            <Card className="flex min-h-[500px] items-center justify-center border-2 border-[#5A90DB]/40 p-6">
              <TransformContent />
            </Card>

            {/* Solution Card */}
            <Card className="min-h-[500px] flex flex-col border-2 border-[#5A90DB]/20">
              <div className="flex-1 flex items-center justify-center p-6">
                <div className="w-full">
                  <SolutionContent />
                  <div className="mt-6">
                    <StatTicker type="solution" />
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Bottom Insight */}
          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">{bottomInsight}</p>
          </div>
        </div>
      </div>
    </section>
  );
}