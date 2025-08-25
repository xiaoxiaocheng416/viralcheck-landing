'use client';

import { Card } from '@/components/ui/card';
import { Tabs } from '@/components/ui/tabs';
import { useState } from 'react';
import { headerConfig } from './config';
import { StepContent } from './step-content';
import { StepTabs } from './step-tabs';

export function HowItWorksTabs() {
  const [activeTab, setActiveTab] = useState('step1');

  return (
    <section className="py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">{headerConfig.title}</h2>
          <p className="text-xl text-muted-foreground">{headerConfig.subtitle}</p>
        </div>

        <Card className="overflow-hidden min-h-[500px]">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full h-full">
            <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] h-full min-h-[500px]">
              <div className="border-r border-border bg-muted/30 p-6 h-full">
                <StepTabs activeTab={activeTab} />
              </div>
              <div className="p-6 lg:p-8">
                <StepContent />
              </div>
            </div>
          </Tabs>
        </Card>
      </div>
    </section>
  );
}