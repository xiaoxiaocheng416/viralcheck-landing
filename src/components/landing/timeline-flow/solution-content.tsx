import { CheckCircle } from 'lucide-react';
import { ListItem } from './list-item';
import { timelineConfig } from './timeline.config';

export function SolutionContent() {
  const { solutions } = timelineConfig;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
          <CheckCircle className="h-5 w-5 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold">Start Doing This</h3>
      </div>
      
      <ul className="space-y-2 mt-6">
        {solutions.map((solution, index) => (
          <ListItem key={index} text={solution} />
        ))}
      </ul>
    </div>
  );
}