import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Brain, CheckCircle, Loader2, Sparkles } from 'lucide-react';
import { stepsConfig } from './config';

export function AnalysisContent() {
  const step = stepsConfig[1]; // Step 2 data

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
        <p className="text-muted-foreground">{step.fullDescription}</p>
      </div>

      {/* Analysis Process Visualization */}
      <Card className="p-6 bg-gradient-to-br from-[#5A90DB]/5 to-[#9BC0E8]/5 border-[#5A90DB]/20">
        <div className="space-y-4">
          <div className="flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 animate-pulse rounded-full bg-[#5A90DB]/20 blur-xl" />
              <div className="relative p-4 rounded-full bg-white dark:bg-gray-900">
                <Brain className="h-12 w-12 text-[#5A90DB] animate-pulse" />
              </div>
            </div>
          </div>

          <div className="text-center space-y-2">
            <h4 className="font-semibold text-lg flex items-center justify-center gap-2">
              <Sparkles className="h-5 w-5 text-[#5A90DB]" />
              AI Analysis in Progress
              <Loader2 className="h-5 w-5 animate-spin text-[#5A90DB]" />
            </h4>
            <p className="text-sm text-muted-foreground">
              Analyzing over 50 key performance indicators...
            </p>
          </div>

          {/* Progress Indicators */}
          <div className="space-y-3">
            {['Hook Effectiveness', 'Visual Quality', 'Audio Analysis', 'Conversion Triggers'].map(
              (metric, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>{metric}</span>
                    <span className="text-[#5A90DB]">Analyzing...</span>
                  </div>
                  <Progress value={(index + 1) * 25} className="h-2" />
                </div>
              )
            )}
          </div>
        </div>
      </Card>

      {/* Features List */}
      <div className="space-y-3">
        <h4 className="font-semibold text-sm text-muted-foreground">WHAT WE ANALYZE</h4>
        <div className="grid gap-2">
          {step.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-[#5A90DB]" />
              <span className="text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-lg bg-[#5A90DB]/10 border border-[#5A90DB]/20">
        <p className="text-sm text-center">
          <span className="font-semibold text-[#5A90DB]">Average time:</span>{' '}
          <span>30 seconds for complete analysis</span>
        </p>
      </div>
    </div>
  );
}