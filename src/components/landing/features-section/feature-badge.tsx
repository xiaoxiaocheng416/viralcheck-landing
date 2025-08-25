import { Badge } from '@/components/ui/badge';

interface FeatureBadgeProps {
  text: string;
}

export function FeatureBadge({ text }: FeatureBadgeProps) {
  return (
    <Badge
      variant="secondary"
      className="bg-[#5A90DB]/10 text-[#5A90DB] border-[#5A90DB]/20 hover:bg-[#5A90DB]/15 text-xs font-medium"
    >
      {text}
    </Badge>
  );
}
