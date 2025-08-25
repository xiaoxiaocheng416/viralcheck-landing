'use client';

import { TabsList } from '@/components/ui/tabs';
import { stepsConfig } from './config';
import { StepTrigger } from './step-trigger';

interface StepTabsProps {
  activeTab: string;
}

export function StepTabs({ activeTab }: StepTabsProps) {
  return (
    <TabsList className="h-full flex flex-col w-full bg-transparent p-0 gap-0">
      {stepsConfig.map((step) => (
        <StepTrigger
          key={step.id}
          step={step}
          isActive={activeTab === step.id}
        />
      ))}
    </TabsList>
  );
}