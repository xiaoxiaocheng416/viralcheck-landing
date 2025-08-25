import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { cardStyles, resultsData } from '../config';

export function HookCard({ className }: { className?: string }) {
  const { hookGrade } = resultsData;
  const Icon = hookGrade.icon;

  return (
    <Card
      className={cn(
        cardStyles.hover,
        'p-6 flex flex-col',
        className
      )}
    >
      <div className="flex-1 space-y-4">
        {/* Header with Badge */}
        <div className="flex items-center justify-between">
          <div className={cardStyles.iconContainer}>
            <Icon className={cn('h-6 w-6', cardStyles.iconColor)} />
          </div>
          <Badge variant="secondary" className="text-lg px-3 py-1">
            Grade: {hookGrade.score}
          </Badge>
        </div>
        
        {/* Title and Description */}
        <div>
          <h3 className="font-semibold text-lg mb-2">{hookGrade.title}</h3>
          <p className="text-sm text-muted-foreground">{hookGrade.description}</p>
        </div>

        {/* Improvements List - Takes remaining space */}
        <div className="flex-1 space-y-3">
          <p className="text-sm font-medium text-muted-foreground">Key Improvements Needed:</p>
          <div className="space-y-3">
            {hookGrade.improvements.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <span className={cn('text-lg font-bold', cardStyles.accentText)}>
                  {i + 1}.
                </span>
                <span className="text-sm flex-1 pt-0.5">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Status */}
        <div className="pt-4 border-t">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Impact on virality</span>
            <span className="text-sm font-semibold text-orange-500">High Priority</span>
          </div>
        </div>
      </div>
    </Card>
  );
}