import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { cardStyles, resultsData } from '../config';

export function ScoreCard({ className }: { className?: string }) {
  const { overallScore } = resultsData;
  const Icon = overallScore.icon;
  const { analysis } = overallScore;

  return (
    <Card className={cn(cardStyles.hover, 'p-8', className)}>
      {/* Score Header */}
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold mb-4">{overallScore.title}</h3>
        <div className={cn('text-5xl font-bold mb-2', cardStyles.accentText)}>
          {overallScore.score}/{overallScore.maxScore}
        </div>
        <p className="text-muted-foreground">{overallScore.status}</p>
      </div>

      <Separator className="my-6" />

      {/* Core Judgment */}
      <div className="mb-6">
        <h4 className="font-semibold text-sm text-muted-foreground mb-2">CORE JUDGMENT</h4>
        <p className="text-sm leading-relaxed">{analysis.coreJudgment}</p>
      </div>

      {/* Analysis Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Three-Dimensional Analysis */}
        <div>
          <h4 className="font-semibold text-sm text-muted-foreground mb-4">
            THREE-DIMENSIONAL ANALYSIS
          </h4>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>{analysis.dimensions.market.label}</span>
                <span className={cardStyles.accentText}>
                  {analysis.dimensions.market.score}/{analysis.dimensions.market.maxScore}
                </span>
              </div>
              <Progress value={(analysis.dimensions.market.score / analysis.dimensions.market.maxScore) * 100} />
              <p className="text-xs text-muted-foreground mt-1">{analysis.dimensions.market.description}</p>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>{analysis.dimensions.product.label}</span>
                <Badge variant="secondary">{analysis.dimensions.product.grade}</Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-1">{analysis.dimensions.product.description}</p>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>{analysis.dimensions.creator.label}</span>
                <span className={cardStyles.accentText}>
                  {analysis.dimensions.creator.score}/{analysis.dimensions.creator.maxScore}
                </span>
              </div>
              <Progress value={(analysis.dimensions.creator.score / analysis.dimensions.creator.maxScore) * 100} />
              <p className="text-xs text-muted-foreground mt-1">{analysis.dimensions.creator.description}</p>
            </div>
          </div>
        </div>

        {/* Key Insights */}
        <div>
          <h4 className="font-semibold text-sm text-muted-foreground mb-4">KEY INSIGHTS</h4>
          <div className="space-y-4">
            <div className="p-3 rounded-lg bg-muted">
              <div className="flex items-center gap-2 mb-2">
                <analysis.insights.highlight.icon className={cn('h-4 w-4', cardStyles.iconColor)} />
                <span className="font-medium text-sm">{analysis.insights.highlight.title}</span>
              </div>
              <p className="text-sm text-muted-foreground">{analysis.insights.highlight.text}</p>
            </div>
            <div className="p-3 rounded-lg bg-muted">
              <div className="flex items-center gap-2 mb-2">
                <analysis.insights.recommendation.icon className={cn('h-4 w-4', cardStyles.iconColor)} />
                <span className="font-medium text-sm">{analysis.insights.recommendation.title}</span>
              </div>
              <p className="text-sm text-muted-foreground">{analysis.insights.recommendation.text}</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}