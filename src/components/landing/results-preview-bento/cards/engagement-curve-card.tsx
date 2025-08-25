import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { cardStyles, resultsData } from '../config';

export function EngagementCurveCard({ className }: { className?: string }) {
  const { engagementCurve } = resultsData;
  const Icon = engagementCurve.icon;
  const maxValue = Math.max(...engagementCurve.data.curve.map(p => p.value));

  return (
    <Card className={cn(cardStyles.hover, 'p-4', className)}>
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className={cn(cardStyles.iconContainer, 'p-1.5')}>
            <Icon className={cn('h-4 w-4', cardStyles.iconColor)} />
          </div>
          <h3 className="font-semibold text-sm">{engagementCurve.title}</h3>
        </div>

        {/* Simple SVG Curve */}
        <div className="relative h-20 w-full">
          <svg className="w-full h-full" viewBox="0 0 100 40">
            <polyline
              fill="none"
              stroke="#5A90DB"
              strokeWidth="2"
              points={engagementCurve.data.curve
                .map((p, i) => {
                  const x = (i / (engagementCurve.data.curve.length - 1)) * 100;
                  const y = 40 - (p.value / maxValue) * 35;
                  return `${x},${y}`;
                })
                .join(' ')}
            />
            {/* Drop point indicator */}
            <circle cx="50" cy="30" r="3" fill="#ef4444" />
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <span className="text-muted-foreground">Drop:</span>
            <span className="ml-1 font-medium">{engagementCurve.data.dropPoint}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Avg:</span>
            <span className="ml-1 font-medium">{engagementCurve.data.avgRetention}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}