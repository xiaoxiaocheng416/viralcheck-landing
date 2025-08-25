'use client';

import { NumberTicker } from '@/components/magicui/number-ticker';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { timelineConfig } from './timeline.config';

interface StatTickerProps {
  type: 'problem' | 'solution';
}

export function StatTicker({ type }: StatTickerProps) {
  const stat = timelineConfig.stats[type];
  const isProblem = type === 'problem';
  const Icon = isProblem ? TrendingDown : TrendingUp;
  const colorClass = isProblem ? 'text-red-500' : 'text-green-600';

  return (
    <div className="rounded-lg bg-muted/50 p-4 text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <Icon className={`h-4 w-4 ${colorClass}`} />
        <span className="text-2xl font-bold">
          <NumberTicker
            value={stat.value}
            startValue={0}
            direction="up"
            delay={0.5}
          />
          <span>{stat.suffix}</span>
        </span>
      </div>
      <p className="text-sm text-muted-foreground">
        {stat.label} <span className="font-medium">{stat.timeframe}</span>
      </p>
    </div>
  );
}