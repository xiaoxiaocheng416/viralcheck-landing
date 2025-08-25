import { Badge } from '@/components/ui/badge';
import { TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { Clock } from 'lucide-react';
import type { StepData } from './config';

interface StepTriggerProps {
  step: StepData;
  isActive: boolean;
}

export function StepTrigger({ step, isActive }: StepTriggerProps) {
  const Icon = step.icon;

  return (
    <TabsTrigger value={step.id} className="w-full flex-1 p-0 data-[state=active]:bg-transparent">
      <div
        className={cn(
          'w-full h-full cursor-pointer transition-all duration-200 p-6 flex flex-col justify-center space-y-4 min-h-[140px]',
          isActive
            ? 'bg-[#5A90DB]/10 border-l-4 border-[#5A90DB]'
            : 'hover:bg-muted/50 border-l-4 border-transparent'
        )}
      >
        <div className="flex items-center justify-between">
          <Badge 
            variant="outline" 
            className={cn(
              "text-sm font-bold px-3 py-1",
              isActive && "border-[#5A90DB] text-[#5A90DB] bg-[#5A90DB]/5"
            )}
          >
            STEP {step.number}
          </Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            {step.time}
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className={cn(
            "p-3 rounded-lg",
            isActive ? "bg-[#5A90DB]/20" : "bg-muted"
          )}>
            <Icon className={cn(
              "h-6 w-6",
              isActive ? "text-[#5A90DB]" : "text-muted-foreground"
            )} />
          </div>
          <div className="flex-1">
            <h3 className={cn(
              "font-semibold text-lg",
              isActive && "text-[#5A90DB]"
            )}>{step.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">
              {step.shortDescription}
            </p>
          </div>
        </div>
      </div>
    </TabsTrigger>
  );
}