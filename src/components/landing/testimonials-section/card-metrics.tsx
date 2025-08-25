interface CardMetricsProps {
  before: string;
  after: string;
  bestVideoViews?: string;
}

export function CardMetrics({ before, after, bestVideoViews }: CardMetricsProps) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-4 pt-3 border-t">
        <div>
          <p className="text-xs text-muted-foreground">Before</p>
          <p className="font-semibold text-sm">{before}/mo</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">After</p>
          <p className="font-semibold text-sm text-[#5A90DB]">{after}/mo</p>
        </div>
      </div>
      {bestVideoViews && (
        <div className="text-xs text-muted-foreground">
          Best video: <span className="font-medium text-foreground">{bestVideoViews} views</span>
        </div>
      )}
    </div>
  );
}