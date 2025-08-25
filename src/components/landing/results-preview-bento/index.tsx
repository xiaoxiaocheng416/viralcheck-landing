import { BentoGrid } from '@/components/magicui/bento-grid';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { EngagementCurveCard } from './cards/engagement-curve-card';
import { HookCard } from './cards/hook-card';
import { IssuesCard } from './cards/issues-card';
import { PredictionsCard } from './cards/predictions-card';
import { ScoreCard } from './cards/score-card';
import { TimelineCard } from './cards/timeline-card';
import { cardStyles } from './config';

export function ResultsPreviewBento() {
  return (
    <section className="py-12 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              See Exactly What You'll Get
            </h2>
            <p className="text-lg text-muted-foreground">
              Your complete video analysis report in under 30 seconds
            </p>
          </div>

          {/* Bento Grid with custom cards */}
          <BentoGrid className="lg:grid-cols-4 lg:grid-rows-2 auto-rows-[minmax(250px,_1fr)]">
            {/* Predictions - Large Card (2x2) - Top Left */}
            <div className="lg:col-start-1 lg:col-span-2 lg:row-start-1 lg:row-span-2">
              <PredictionsCard className="h-full" />
            </div>

            {/* Hook Grade - Medium Card (1x2) - Top Middle */}
            <div className="lg:col-start-3 lg:col-span-1 lg:row-start-1 lg:row-span-2">
              <HookCard className="h-full" />
            </div>

            {/* Timeline - Top Right */}
            <div className="lg:col-start-4 lg:col-span-1 lg:row-start-1">
              <TimelineCard className="h-full" />
            </div>

            {/* Issues - Bottom Right (under Timeline) */}
            <div className="lg:col-start-4 lg:col-span-1 lg:row-start-2">
              <IssuesCard className="h-full" />
            </div>
          </BentoGrid>

          {/* Score Card - Full Width */}
          <div className="mt-6">
            <ScoreCard className="w-full" />
          </div>

          {/* CTA */}
          <div className="mt-10 text-center">
            <Button
              size="lg"
              className="bg-[#5A90DB] hover:bg-[#4A80CB] text-white"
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