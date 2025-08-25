import { X } from 'lucide-react';
import { ListItem } from './list-item';
import { timelineConfig } from './timeline.config';

export function ProblemContent() {
  const { problems } = timelineConfig;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
          <X className="h-5 w-5 text-red-500" />
        </div>
        <h3 className="text-xl font-semibold">Still Doing This?</h3>
      </div>
      
      <ul className="space-y-2 mt-6">
        {problems.map((problem, index) => (
          <ListItem key={index} text={problem} />
        ))}
      </ul>
    </div>
  );
}