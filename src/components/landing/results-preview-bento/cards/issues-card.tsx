import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { cardStyles, resultsData } from '../config';

export function IssuesCard({ className }: { className?: string }) {
  const { issues } = resultsData;
  const Icon = issues.icon;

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
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-red-500/10">
              <Icon className="h-5 w-5 text-red-500" />
            </div>
            <h3 className="font-semibold text-base">{issues.title}</h3>
          </div>
          <Badge variant="destructive" className="text-xs px-2 py-0.5">
            {issues.problems.length}
          </Badge>
        </div>

        {/* Compact Issues List */}
        <div className="space-y-2">
          {issues.problems.map((problem, i) => (
            <div
              key={i}
              className="flex items-start gap-2 p-2 rounded-md bg-red-500/5 text-xs"
            >
              <span className="text-red-500 font-bold mt-0.5">
                {i + 1}.
              </span>
              <span className="flex-1 leading-relaxed">{problem}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}