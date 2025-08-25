import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { TrendingUp } from 'lucide-react';
import { cardStyles, resultsData } from '../config';

export function PredictionsCard({ className }: { className?: string }) {
  const { predictions } = resultsData;
  const Icon = predictions.icon;

  return (
    <Card
      className={cn(
        cardStyles.hover,
        'p-8 flex flex-col',
        className
      )}
    >
      <div className="flex-1 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className={cn(cardStyles.iconContainer, 'p-3')}>
            <Icon className={cn('h-8 w-8', cardStyles.iconColor)} />
          </div>
          <div>
            <h3 className="font-semibold text-xl">{predictions.title}</h3>
            <p className="text-sm text-muted-foreground">{predictions.description}</p>
          </div>
        </div>

        {/* Main Metrics - Large Display */}
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Predicted CTR</p>
            <p className={cn('text-3xl font-bold', cardStyles.accentText)}>{predictions.metrics.ctr}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">View Duration</p>
            <p className={cn('text-3xl font-bold', cardStyles.accentText)}>{predictions.metrics.viewDuration}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Conversion</p>
            <p className={cn('text-2xl font-bold', cardStyles.accentText)}>{predictions.metrics.conversionProb}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Est. Reach</p>
            <p className="text-lg font-semibold">{predictions.metrics.reach}</p>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="pt-4 border-t flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className={cn('h-5 w-5', cardStyles.iconColor)} />
            <span className="text-sm font-medium">Revenue Potential</span>
          </div>
          <span className={cn('text-lg font-bold', cardStyles.accentText)}>
            {predictions.metrics.revenue}
          </span>
        </div>
      </div>
    </Card>
  );
}