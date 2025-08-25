import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { cardStyles, resultsData } from '../config';

export function TimelineCard({ className }: { className?: string }) {
  const { timeline } = resultsData;
  const Icon = timeline.icon;

  return (
    <Card
      className={cn(
        cardStyles.hover,
        'p-5',
        className
      )}
    >
      <div className="space-y-3">
        {/* Compact Header */}
        <div className="flex items-center gap-2">
          <div className={cn(cardStyles.iconContainer, 'p-1.5')}>
            <Icon className={cn('h-5 w-5', cardStyles.iconColor)} />
          </div>
          <h3 className="font-semibold text-base">{timeline.title}</h3>
        </div>

        {/* Timeline Data - Compact */}
        <div className="space-y-2">
          {timeline.data.map((segment, i) => (
            <div key={i} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium">{segment.time}</span>
                <span className={cn('font-bold', cardStyles.accentText)}>
                  {segment.engagement}%
                </span>
              </div>
              <Progress 
                value={segment.engagement} 
                className="h-1.5"
              />
              <p className="text-xs text-muted-foreground">{segment.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}