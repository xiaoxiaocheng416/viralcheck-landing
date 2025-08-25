import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { cardStyles, resultsData } from '../config';

export function ScriptCard({ className }: { className?: string }) {
  const { script } = resultsData;
  const Icon = script.icon;

  return (
    <Card
      className={cn(
        cardStyles.hover,
        'p-6',
        className
      )}
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className={cardStyles.iconContainer}>
            <Icon className={cn('h-6 w-6', cardStyles.iconColor)} />
          </div>
          <div>
            <h3 className="font-semibold text-lg">{script.title}</h3>
            <p className="text-xs text-muted-foreground">{script.description}</p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <div className="p-3 rounded-lg bg-muted">
            <p className={cn('text-xs font-medium mb-1', cardStyles.accentText)}>Hook</p>
            <p className="text-sm font-mono">{script.template.hook}</p>
          </div>
          <div className="p-3 rounded-lg bg-muted">
            <p className={cn('text-xs font-medium mb-1', cardStyles.accentText)}>Product Demo</p>
            <p className="text-sm font-mono">{script.template.demo}</p>
          </div>
          <div className="p-3 rounded-lg bg-muted">
            <p className={cn('text-xs font-medium mb-1', cardStyles.accentText)}>Call to Action</p>
            <p className="text-sm font-mono">{script.template.cta}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}