interface FeaturesCTAProps {
  count: string;
  metric: string;
  period: string;
}

export function FeaturesCTA({ count, metric, period }: FeaturesCTAProps) {
  return (
    <div className="mt-12 text-center">
      <p className="text-sm text-muted-foreground">
        Join {count} creators who've improved their conversion rates by an
        average of{' '}
        <span className="font-semibold text-black dark:text-white">
          {metric}
        </span>{' '}
        in {period}
      </p>
    </div>
  );
}
