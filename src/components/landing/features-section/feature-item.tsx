import { CardContent, CardHeader } from '@/components/ui/card';
import type { LucideIcon } from 'lucide-react';
import { FeatureBadge } from './feature-badge';
import { FeatureDecorator } from './feature-decorator';

interface FeatureItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
  badge: string;
}

export function FeatureItem({
  icon: Icon,
  title,
  description,
  badge,
}: FeatureItemProps) {
  return (
    <div className="group shadow-zinc-950/5 px-4">
      <CardHeader className="pb-3 px-6">
        <FeatureDecorator>
          <Icon className="size-6" aria-hidden />
        </FeatureDecorator>

        <h3 className="mt-6 font-medium text-center">{title}</h3>
      </CardHeader>

      <CardContent className="text-center px-6">
        <div className="mb-3">
          <FeatureBadge text={badge} />
        </div>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </div>
  );
}
