import { Check } from 'lucide-react';

interface CardFeaturesProps {
  features: string[];
}

export function CardFeatures({ features }: CardFeaturesProps) {
  return (
    <ul className="list-outside space-y-3 text-sm">
      {features.map((feature, index) => (
        <li key={index} className="flex items-center gap-2">
          <Check className="size-3 text-[#5A90DB] flex-shrink-0" />
          <span className="text-muted-foreground">{feature}</span>
        </li>
      ))}
    </ul>
  );
}