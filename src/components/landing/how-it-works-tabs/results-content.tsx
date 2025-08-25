import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowRight, CheckCircle, Download, TrendingUp } from 'lucide-react';
import { stepsConfig } from './config';

export function ResultsContent() {
  const step = stepsConfig[2]; // Step 3 data

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
        <p className="text-muted-foreground">{step.fullDescription}</p>
      </div>

      {/* Results Preview */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold">Your Video Performance Score</h4>
          <Badge variant="default" className="bg-[#5A90DB]">
            <TrendingUp className="h-3 w-3 mr-1" />
            High Potential
          </Badge>
        </div>

        {/* Score Card */}
        <div className="text-center py-6 space-y-2">
          <div className="text-5xl font-bold text-[#5A90DB]">87/100</div>
          <p className="text-sm text-muted-foreground">Overall Virality Score</p>
        </div>

        {/* Metrics */}
        <div className="space-y-3">
          {[
            { label: 'Hook Strength', value: 92, color: 'bg-green-500' },
            { label: 'Visual Quality', value: 85, color: 'bg-[#5A90DB]' },
            { label: 'Script Clarity', value: 78, color: 'bg-yellow-500' },
            { label: 'CTA Effectiveness', value: 90, color: 'bg-green-500' },
          ].map((metric, index) => (
            <div key={index} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>{metric.label}</span>
                <span className="font-semibold">{metric.value}%</span>
              </div>
              <Progress value={metric.value} className="h-2" />
            </div>
          ))}
        </div>
      </Card>

      {/* Features List */}
      <div className="space-y-3">
        <h4 className="font-semibold text-sm text-muted-foreground">WHAT YOU GET</h4>
        <div className="grid gap-2">
          {step.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-[#5A90DB]" />
              <span className="text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button size="lg" className="flex-1 bg-[#5A90DB] hover:bg-[#4A80CB]">
          View Full Report
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
        <Button size="lg" variant="outline">
          <Download className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}