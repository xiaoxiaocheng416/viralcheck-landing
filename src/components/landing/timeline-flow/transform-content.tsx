import { Loader2, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { timelineConfig } from './timeline.config';

export function TransformContent() {
  const { transform } = timelineConfig;

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <Image
        src="/logo4.png"
        alt="Viralcheck"
        width={80}
        height={80}
        className="object-contain rounded-xl"
      />

      <div className="text-center space-y-2">
        <h3 className="text-2xl font-bold text-[#5A90DB]">{transform.title}</h3>
        <p className="text-base text-muted-foreground">{transform.subtitle}</p>
        <p className="text-sm text-muted-foreground italic">{transform.tagline}</p>
      </div>

      <div className="flex items-center gap-3 rounded-lg bg-[#5A90DB]/10 px-6 py-3 text-base font-medium text-[#5A90DB]">
        <Sparkles className="h-5 w-5" />
        {transform.description}
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>

      <div className="space-y-2">
        {transform.features?.map((feature, index) => (
          <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="w-1 h-1 rounded-full bg-[#5A90DB]/60" />
            {feature}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span>One-click</span>
        <span className="text-[#5A90DB]">•</span>
        <span className="font-medium text-[#5A90DB]">30 seconds</span>
      </div>
    </div>
  );
}